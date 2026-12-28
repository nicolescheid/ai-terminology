// The two faults that ended Lexi's runs on 2026-12-25 and 2026-12-28.
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { callStructuredOutput } from "../knowledge-graph-agent/claude-calls.mjs";

const script = fileURLToPath(new URL("../.github/scripts/push-with-retry.sh", import.meta.url));

function stubClient(...replies) {
  const client = { calls: 0, messages: { create: async () => replies[client.calls++] } };
  return client;
}
const reply = (text, stop_reason = "end_turn") => ({ stop_reason, content: [{ type: "text", text }] });

test("a cut-off reply is asked for once more", async () => {
  const client = stubClient(reply('{"reviews": ["unfin', "max_tokens"), reply('{"reviews": []}'));
  assert.deepEqual(await callStructuredOutput(client, {}), { reviews: [] });
  assert.equal(client.calls, 2);
});

test("a second cut-off reply fails and says why", async () => {
  const client = stubClient(reply('{"a": "', "max_tokens"), reply('{"a": "', "max_tokens"));
  await assert.rejects(callStructuredOutput(client, {}), /stop_reason: max_tokens/);
  assert.equal(client.calls, 2);
});

test("a good reply is asked for only once", async () => {
  const client = stubClient(reply("{}"));
  await callStructuredOutput(client, {});
  assert.equal(client.calls, 1);
});

// A remote with one commit, a clone holding unpushed work, and a hook on the
// remote that refuses the first `refusals` pushes the way GitHub does when
// main moves mid-push.
function repoWithRefusals(t, refusals) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "push-retry-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const git = (cwd, ...args) => execFileSync("git", ["-c", "user.name=t", "-c", "user.email=t@t", ...args], { cwd, encoding: "utf8", stdio: "pipe" });
  const remote = path.join(dir, "remote.git");
  const work = path.join(dir, "work");
  git(dir, "init", "-q", "--bare", "-b", "main", remote);
  git(dir, "clone", "-q", remote, work);
  git(work, "checkout", "-q", "-B", "main");
  git(work, "config", "user.name", "t");
  git(work, "config", "user.email", "t@t");
  fs.writeFileSync(path.join(work, "a.txt"), "a\n");
  git(work, "add", "-A");
  git(work, "commit", "-qm", "first");
  git(work, "push", "-q", "-u", "origin", "main");
  fs.writeFileSync(path.join(work, "run.txt"), "Lexi's work\n");
  git(work, "add", "-A");
  git(work, "commit", "-qm", "Lexi run");
  const count = path.join(dir, "count");
  fs.writeFileSync(count, "0");
  fs.writeFileSync(path.join(remote, "hooks", "update"),
    `#!/bin/sh\nn=$(cat '${count}'); echo $((n + 1)) > '${count}'\n[ "$n" -ge ${refusals} ] || { echo "cannot lock ref"; exit 1; }\n`, { mode: 0o755 });
  const run = () => spawnSync("bash", [script], { cwd: work, encoding: "utf8", env: { ...process.env, PUSH_RETRY_DELAY: "0" } });
  return { run, log: () => git(remote, "log", "--format=%s", "main"), tries: () => Number(fs.readFileSync(count, "utf8")) };
}

test("a refused push is tried again", (t) => {
  const r = repoWithRefusals(t, 2);
  assert.equal(r.run().status, 0);
  assert.equal(r.tries(), 3);
  assert.match(r.log(), /Lexi run/);
});

test("a push that keeps being refused still fails the job", (t) => {
  const r = repoWithRefusals(t, 99);
  assert.equal(r.run().status, 1);
  assert.equal(r.tries(), 5);
});
