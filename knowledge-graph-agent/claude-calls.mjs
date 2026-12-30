// The two Claude API calls the agent makes per run: extract (per article)
// and review (one batched call over a rotating slice of graph nodes).
// All calls go through callStructuredOutput, which expects json_schema-format
// responses and parses the first text block.

import {
  DEFINITION_REVIEW_SCHEMA,
  EXTRACT_SYSTEM_PROMPT,
  NEW_TERM_SCHEMA,
  REVIEW_SYSTEM_PROMPT
} from "./prompts.mjs";

/**
 * Build the byte-stable prefix that goes on every per-article extract call.
 * Marked with cache_control: ephemeral by the caller — Claude serves it
 * from the prompt cache after the first request in a run (≥2048 tokens
 * to actually cache on Sonnet 4.6).
 *
 * The contestedTerms argument is the loaded contested-terms.json data
 * (spec §10 inoculation list). When present, its terms are formatted
 * into the prefix so Claude can write contested-style defs from the
 * first pass — see the "Contested-cluster framing discipline" section
 * of EXTRACT_SYSTEM_PROMPT for how Claude is instructed to use them.
 */
export function buildExtractContext(graphNodes, longlistEntries, clusters, contestedTerms = null) {
  const graphTerms = graphNodes
    .map(node => `${node.id}: ${node.label}${node.fullName ? ` (${node.fullName})` : ""}`)
    .join("\n");
  const longlistTerms = longlistEntries
    .map(entry => `${entry.id}: ${entry.label}${entry.fullName ? ` (${entry.fullName})` : ""} [sources: ${entry.sourceCount}, independent: ${entry.independentSourceCount}]`)
    .join("\n");
  const clusterNames = Object.keys(clusters).join(", ");

  // Contested-terms section (spec §10). Only included when contestedTerms
  // data is provided. Format: per-term block with label, aliases, camps,
  // and contestation. Claude reads this list and applies the contested
  // framing discipline from the system prompt to any candidate matching
  // a label or alias.
  const contestedBlock = (contestedTerms?.terms || []).length > 0
    ? [
        "",
        "Contested terms (spec §10) — when a candidate's label or fullName matches any entry's label or aliases below (case-insensitive substring), write its `def` in the contested style per system-prompt section C:",
        "",
        ...contestedTerms.terms.map(t => formatContestedTerm(t)),
      ].join("\n")
    : "";

  const stablePrefix = [
    `Available clusters: ${clusterNames}`,
    "",
    "Tier 1 graph terms (already canonical — do NOT propose these):",
    graphTerms || "(none)",
    "",
    "Tier 2 longlist (under observation — propose these only if the article materially uses them, so we can record an additional source):",
    longlistTerms || "(none)",
    contestedBlock
  ].join("\n");
  return { stablePrefix };
}

function formatContestedTerm(t) {
  const aliasesLine = (t.aliases || []).length > 0
    ? ` (aliases: ${t.aliases.join(", ")})`
    : "";
  const campsLines = (t.camps || []).map(c => `    - ${c}`).join("\n");
  return [
    `- ${t.label}${aliasesLine}`,
    `  Camps:`,
    campsLines,
    `  Contestation: ${t.contestation || "(unspecified)"}`
  ].join("\n");
}

/**
 * Per-article extraction. Returns { summary, candidates: [...] } where each
 * candidate has the shape declared in NEW_TERM_SCHEMA. The article's
 * per-call content is appended after the cached prefix so cache hits across
 * the per-article loop in a single run.
 */
export async function extractNewTerms(article, extractContext, config, client) {
  const perArticleBlock = [
    `Article title: ${article.title}`,
    `Article URL: ${article.url}`,
    `Article source: ${article.sourceLabel}`,
    "",
    "Article excerpt:",
    article.excerpt,
    "",
    `Return at most ${config.maxTermsPerArticle} candidates. For rels, only use existing node ids from the list above.`
  ].join("\n");

  return callStructuredOutput(client, {
    model: config.model,
    max_tokens: config.maxTokensPerCall,
    system: EXTRACT_SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: [
          { type: "text", text: extractContext.stablePrefix, cache_control: { type: "ephemeral" } },
          { type: "text", text: perArticleBlock }
        ]
      }
    ],
    output_config: { format: { type: "json_schema", schema: NEW_TERM_SCHEMA } }
  });
}

/**
 * One batched call over the rotating slice of graph nodes selected by
 * pickNodesForReview. Reviews each definition against fresh source excerpts,
 * outputting status: keep | refresh | insufficient_evidence per node.
 */
export async function reviewDefinitions(nodesToReview, articles, config, client) {
  const userText = [
    "Definitions under review:",
    JSON.stringify(nodesToReview.map(node => ({ id: node.id, label: node.label, def: node.def })), null, 2),
    "",
    "Fresh source excerpts:",
    JSON.stringify(articles.map(article => ({
      title: article.title,
      url: article.url,
      source: article.sourceLabel,
      excerpt: article.excerpt.slice(0, 2500)
    })), null, 2)
  ].join("\n");

  return callStructuredOutput(client, {
    model: config.model,
    max_tokens: config.maxTokensPerCall,
    system: REVIEW_SYSTEM_PROMPT,
    messages: [{ role: "user", content: userText }],
    output_config: { format: { type: "json_schema", schema: DEFINITION_REVIEW_SCHEMA } }
  });
}

/**
 * Send a json_schema-constrained Messages API request and return the
 * parsed JSON from the first text block. Throws if the response has no
 * text block (which would indicate a refusal or unusual stop_reason).
 *
 * A reply can arrive cut off, which leaves JSON that doesn't parse. That
 * ended the 2026-12-25 run, so ask once more before giving up. The error
 * carries stop_reason, because the original log couldn't say why the reply
 * was cut off ("max_tokens" would mean maxTokensPerCall is too low).
 */
export async function callStructuredOutput(client, params) {
  const attempts = 2;
  for (let attempt = 1; ; attempt++) {
    const response = await client.messages.create(params);
    const textBlock = response.content.find(block => block.type === "text");
    if (!textBlock) {
      throw new Error(`Claude response contained no text block (stop_reason: ${response.stop_reason}).`);
    }
    try {
      return JSON.parse(textBlock.text);
    } catch (err) {
      const why = `Claude reply was not valid JSON (stop_reason: ${response.stop_reason}, ${textBlock.text.length} characters): ${err.message}`;
      if (attempt >= attempts) throw new Error(why, { cause: err });
      console.warn(`${why} Asking once more.`);
    }
  }
}
