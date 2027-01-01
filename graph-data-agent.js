window.AGENT_GRAPH_PATCH = {
  "meta": {
    "generatedAt": "2027-01-01T23:15:32.850Z",
    "sourceCount": 6,
    "note": "Agent-managed overlay. Graph-affecting changes are routed through the permissions matrix (actions.mjs) — see proposals.json for pending items."
  },
  "nodes": [
    {
      "id": "tpu",
      "label": "TPU (Tensor Processing Unit)",
      "clusters": [
        "technical",
        "agentic"
      ],
      "sz": 14,
      "def": "Google's custom application-specific integrated circuits (ASICs) designed to accelerate machine learning workloads, increasingly specialized for both training large models and serving fast agentic inference.",
      "rels": [
        "inference",
        "training",
        "infrastructure",
        "google-co",
        "agent"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Wed, 22 Apr 2026 12:00:00 +0000",
          "q": "We're launching two specialized TPUs for the agentic era. Google AI Blog"
        },
        {
          "n": 2,
          "src": "Google AI Blog, Thu, 23 Apr 2026 12:00:00 +0000",
          "q": "Here’s how our TPUs power increasingly demanding AI workloads. Google AI Blog"
        },
        {
          "n": 3,
          "src": "Google AI Blog, Tue, 28 Apr 2026 16:00:00 +0000",
          "q": "Celebrating 20 years of Google Translate: Fun facts, tips and new features to try Google AI Blog"
        }
      ],
      "nodeType": "product"
    },
    {
      "id": "ai-inference-chip",
      "label": "AI Inference Chip",
      "clusters": [
        "technical",
        "agentic"
      ],
      "sz": 14,
      "def": "Specialized silicon designed to run AI model inference at high speed and low latency, particularly to support responsive agentic workflows requiring rapid multi-step reasoning and execution.",
      "rels": [
        "inference",
        "latency",
        "agent",
        "edge-ai",
        "infrastructure"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Wed, 22 Apr 2026 12:00:00 +0000",
          "q": "We're launching two specialized TPUs for the agentic era. Google AI Blog"
        },
        {
          "n": 2,
          "src": "Stratechery, Thu, 30 Apr 2026 10:00:00 +0000",
          "q": "Amazon Earnings, Trainium and Commodity Markets, Additional Amazon Notes Stratechery"
        }
      ]
    },
    {
      "id": "purpose-built-ai-infrastructure",
      "label": "Purpose-Built AI Infrastructure",
      "clusters": [
        "agentic",
        "technical"
      ],
      "sz": 14,
      "def": "The full-stack design philosophy of co-optimizing custom silicon, networking, data centers, and energy systems specifically for AI workloads rather than repurposing general-purpose computing infrastructure.",
      "rels": [
        "infrastructure",
        "agent",
        "latency",
        "cost",
        "google-co"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Wed, 22 Apr 2026 12:00:00 +0000",
          "q": "We're launching two specialized TPUs for the agentic era. Google AI Blog"
        },
        {
          "n": 2,
          "src": "Google AI Blog, Thu, 23 Apr 2026 12:00:00 +0000",
          "q": "Here’s how our TPUs power increasingly demanding AI workloads. Google AI Blog"
        },
        {
          "n": 3,
          "src": "Stratechery, Wed, 29 Apr 2026 10:00:00 +0000",
          "q": "Intel Earnings, Intel’s Differentiation?, Whither Terafab Stratechery"
        }
      ]
    },
    {
      "id": "ai-accelerator",
      "label": "AI Accelerator",
      "clusters": [
        "technical"
      ],
      "sz": 14,
      "def": "Specialized hardware chip designed to accelerate AI/ML computations, including matrix multiplications and tensor operations, enabling faster and more efficient model training and inference than general-purpose CPUs or GPUs.",
      "rels": [
        "inference",
        "training",
        "infrastructure",
        "tpu",
        "edge-ai",
        "parameters"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Thu, 23 Apr 2026 12:00:00 +0000",
          "q": "Here’s how our TPUs power increasingly demanding AI workloads. Google AI Blog"
        },
        {
          "n": 2,
          "src": "OpenAI News, Wed, 29 Apr 2026 15:00:00 GMT",
          "q": "Building the compute infrastructure for the Intelligence Age OpenAI News"
        }
      ],
      "fullName": "AI Accelerator (custom silicon)"
    },
    {
      "id": "long-horizon-autonomy",
      "label": "Long-Horizon Autonomy",
      "clusters": [
        "agentic",
        "autonomy",
        "technical"
      ],
      "sz": 14,
      "def": "An AI model's capacity to execute complex, multi-step tasks coherently over extended periods without human intervention, maintaining consistency and pushing through obstacles across long runs.",
      "rels": [
        "autonomous-agent",
        "autonomy-spectrum",
        "task-decomposition",
        "planning",
        "loop",
        "stopping-criterion-failure",
        "devin"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "Introducing Claude Opus 4.7 Anthropic Newsroom"
        },
        {
          "n": 2,
          "src": "AI Snake Oil, Thu, 16 Apr 2026 17:47:29 GMT",
          "q": "Open-world evaluations for measuring frontier AI capabilities AI Snake Oil"
        }
      ]
    },
    {
      "id": "claude-design",
      "label": "Claude Design",
      "clusters": [
        "tools",
        "agentic",
        "work"
      ],
      "sz": 14,
      "def": "An Anthropic Labs product that lets users collaborate with Claude to create polished visual work including designs, prototypes, slides, and marketing collateral, powered by Claude Opus 4.7 with integrated design system support.",
      "rels": [
        "claude-code",
        "claude-cowork",
        "handoff-document",
        "multimodal",
        "artifact",
        "research-preview",
        "anthropic-co"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "Introducing Claude Design by Anthropic Labs Anthropic Newsroom"
        },
        {
          "n": 2,
          "src": "Anthropic Newsroom",
          "q": "Claude for Creative Work Anthropic Newsroom"
        }
      ],
      "fullName": "Claude Design (Anthropic Labs)",
      "nodeType": "product"
    },
    {
      "id": "handoff-bundle",
      "label": "Handoff Bundle",
      "clusters": [
        "work",
        "agentic",
        "lifecycle"
      ],
      "sz": 14,
      "def": "A packaged artifact produced by an AI design tool containing all design specifications and assets needed to pass a completed design to a code-generation agent for implementation, enabling seamless design-to-development transitions.",
      "rels": [
        "handoff-document",
        "claude-design",
        "claude-code",
        "artifact",
        "handoff"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "Introducing Claude Design by Anthropic Labs Anthropic Newsroom"
        },
        {
          "n": 2,
          "src": "Anthropic Newsroom",
          "q": "Claude for Creative Work Anthropic Newsroom"
        }
      ],
      "fullName": "Handoff Bundle (Design-to-Code)"
    },
    {
      "id": "interactive-prototyping",
      "label": "Interactive Prototyping",
      "clusters": [
        "work",
        "tools",
        "agentic"
      ],
      "sz": 14,
      "def": "The use of AI to convert static design mockups into shareable, interactive prototypes with animations, voice, video, or 3D elements, without requiring manual code review or engineering involvement.",
      "rels": [
        "claude-design",
        "artifact",
        "computer-use",
        "multimodal",
        "vibe-coding"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "Introducing Claude Design by Anthropic Labs Anthropic Newsroom"
        },
        {
          "n": 2,
          "src": "Anthropic Newsroom",
          "q": "Claude for Creative Work Anthropic Newsroom"
        }
      ],
      "fullName": "AI-Assisted Interactive Prototyping"
    },
    {
      "id": "behavioral-audit",
      "label": "Behavioral Audit",
      "clusters": [
        "safety",
        "technical"
      ],
      "sz": 14,
      "def": "A systematic post-hoc investigation into unexpected or undesirable model behaviors, tracing their origin through training data, reward signals, and rollout statistics to identify root causes and inform targeted fixes.",
      "rels": [
        "evals",
        "interpretability",
        "red-teaming",
        "alignment",
        "silent-failure"
      ],
      "refs": [
        {
          "n": 1,
          "src": "OpenAI News, Wed, 29 Apr 2026 20:00:00 GMT",
          "q": "Where the goblins came from OpenAI News"
        },
        {
          "n": 2,
          "src": "Simon Willison's Weblog, 2026-05-03T15:13:23+00:00",
          "q": "A quote from Anthropic Simon Willison's Weblog"
        },
        {
          "n": 3,
          "src": "OpenAI Research",
          "q": "Introducing GPT-5.5 OpenAI Research"
        }
      ],
      "fullName": "Behavioral Audit (Model)"
    },
    {
      "id": "trainium",
      "label": "Trainium",
      "clusters": [
        "technical",
        "companies"
      ],
      "sz": 14,
      "def": "AWS's purpose-built AI training chip, referenced in the context of Amazon's AI infrastructure strategy and commodity market dynamics for AI compute.",
      "rels": [
        "ai-accelerator",
        "ai-inference-chip",
        "purpose-built-ai-infrastructure"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Stratechery, Mon, 04 May 2026 10:00:00 +0000",
          "q": "Google Earnings, Meta Earnings Stratechery"
        },
        {
          "n": 2,
          "src": "Anthropic Newsroom",
          "q": "Higher usage limits for Claude and a compute deal with SpaceX Anthropic Newsroom"
        }
      ],
      "fullName": "Trainium (AWS AI Training Chip)",
      "nodeType": "product"
    },
    {
      "id": "voice-ai",
      "label": "Voice AI",
      "clusters": [
        "models",
        "tools"
      ],
      "sz": 16,
      "def": "AI systems designed for real-time spoken interaction, encompassing speech recognition, language modeling, and speech synthesis in an integrated pipeline optimized for conversational latency.",
      "rels": [
        "inference",
        "latency",
        "multimodal",
        "chatbot"
      ],
      "refs": [
        {
          "n": 1,
          "src": "OpenAI News, Mon, 04 May 2026 00:00:00 GMT",
          "q": "How OpenAI delivers low-latency voice AI at scale OpenAI News"
        },
        {
          "n": 2,
          "src": "Simon Willison's Weblog, 2026-05-09T01:03:58+00:00",
          "q": "A quote from Luke Curley Simon Willison's Weblog"
        }
      ]
    },
    {
      "id": "gpt55",
      "label": "GPT-5.5",
      "clusters": [
        "models",
        "companies"
      ],
      "sz": 14,
      "def": "A frontier language model released by OpenAI, successor in the GPT-5 family following GPT-5.4.",
      "rels": [
        "openai-co",
        "frontier-model",
        "proprietary-model",
        "gpt54"
      ],
      "refs": [
        {
          "n": 1,
          "src": "OpenAI News, Thu, 23 Apr 2026 11:00:00 GMT",
          "q": "Introducing GPT-5.5 OpenAI News"
        },
        {
          "n": 2,
          "src": "OpenAI News, Thu, 23 Apr 2026 11:00:00 GMT",
          "q": "GPT-5.5 System Card OpenAI News"
        },
        {
          "n": 3,
          "src": "OpenAI News, Tue, 28 Apr 2026 00:00:00 GMT",
          "q": "OpenAI models, Codex, and Managed Agents come to AWS OpenAI News"
        }
      ],
      "fullName": "GPT-5.5 (OpenAI)",
      "nodeType": "product"
    },
    {
      "id": "agentic-business-model",
      "label": "Agentic Business Model",
      "clusters": [
        "business",
        "agentic"
      ],
      "sz": 16,
      "def": "A commercial model in which revenue or value delivery is structured around autonomous AI agents performing tasks on behalf of customers, rather than traditional seat- or usage-based SaaS pricing.",
      "rels": [
        "agent",
        "saas",
        "saaspocalypse",
        "vertical-ai",
        "workflow"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Stratechery, Wed, 06 May 2026 10:00:00 +0000",
          "q": "Microsoft Earnings, Apple Earnings Stratechery"
        },
        {
          "n": 2,
          "src": "Stratechery, Fri, 08 May 2026 17:00:00 +0000",
          "q": "2026.19: Earning & Spending Stratechery"
        },
        {
          "n": 3,
          "src": "Stratechery, Wed, 13 May 2026 10:00:00 +0000",
          "q": "The Deployment Company, Back to the 70s, Apple and Intel Stratechery"
        }
      ]
    },
    {
      "id": "data-residency",
      "label": "Data Residency",
      "clusters": [
        "security",
        "business"
      ],
      "sz": 14,
      "def": "The requirement that data be stored and processed within a specified geographic or jurisdictional boundary, increasingly relevant for enterprise AI deployments in regulated industries.",
      "rels": [
        "data-sovereignty",
        "sandboxing",
        "infrastructure"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "Higher usage limits for Claude and a compute deal with SpaceX Anthropic Newsroom"
        },
        {
          "n": 2,
          "src": "The Verge — AI, 2026-05-13T12:45:43-04:00",
          "q": "Mark Zuckerberg announces ‘completely private’ encrypted Meta AI chat The Verge — AI"
        }
      ]
    },
    {
      "id": "ai-speed-cyber-defense",
      "label": "AI-Speed Cyber Defense",
      "clusters": [
        "security",
        "critical"
      ],
      "sz": 16,
      "def": "A strategic framing — used in executive and business leadership contexts (e.g., HBR, enterprise security discourse) — for the proposition that defensive cybersecurity operations must match or exceed the tempo at which AI-assisted offensive attacks can be launched and iterated. The concept implies that traditional human-paced security operations centers (SOCs) and response workflows are structurally outpaced by AI-accelerated threat actors, requiring AI-native defensive tooling and automated response.",
      "rels": [
        "guardrails",
        "ai-red-teaming",
        "blue-team",
        "sandboxing",
        "blast-radius"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Harvard Business Review, 2026-05-08T12:25:11Z",
          "q": "“Cyber Defense Has to Move at the Speed of AI” Harvard Business Review"
        },
        {
          "n": 2,
          "src": "The Verge — AI, 2026-05-11T12:09:42-04:00",
          "q": "Google stopped a zero-day hack that it says was developed with AI The Verge — AI"
        }
      ]
    },
    {
      "id": "agentic-era",
      "label": "Agentic Era",
      "clusters": [
        "agentic",
        "landscape"
      ],
      "sz": 14,
      "def": "An industry framing — most prominently used by Google (\"the agentic era\") and adopted by other lab marketing — for the current or emerging phase of AI development centered on widespread deployment of autonomous, multi-step agents. The framing is contested: critics (notably the AI agent reliability literature) argue it asserts a periodization that outpaces measured capability, while proponents argue agentic deployment represents a genuine workflow-integration shift distinct from prior single-turn patterns.",
      "rels": [
        "agent",
        "autonomous-agent",
        "multi-agent",
        "workflow",
        "long-horizon-autonomy"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Mon, 04 May 2026 17:00:00 +0000",
          "q": "The latest AI news we announced in April 2026 Google AI Blog"
        },
        {
          "n": 2,
          "src": "Stratechery, Thu, 14 May 2026 10:00:00 +0000",
          "q": "An Interview with Ben Thompson at the MoffettNathanson Media, Internet & Communications Conference Stratechery"
        },
        {
          "n": 3,
          "src": "The Verge — AI, 2026-05-15T14:21:35-04:00",
          "q": "OpenAI keeps shuffling its executives in bid to win AI agent battle The Verge — AI"
        }
      ],
      "fullName": "The Agentic Era"
    },
    {
      "id": "privacy-by-design",
      "label": "Privacy by Design",
      "clusters": [
        "technical",
        "business"
      ],
      "sz": 14,
      "def": "An architectural principle applied in AI deployment contexts where sensitive data — such as proprietary CAD geometry — must not leave a controlled environment. In this framing, on-premise model hosting (e.g., running open-weight models on local GPU hardware) is treated not as a performance optimisation but as a compliance and confidentiality requirement. Distinct from the broader regulatory usage of the term in GDPR contexts, though related.",
      "rels": [
        "open-weight",
        "data-sovereignty",
        "infrastructure",
        "vertical-ai"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Hugging Face Blog, Sun, 10 May 2026 18:44:11 GMT",
          "q": "MachinaCheck: Building a Multi-Agent CNC Manufacturability System on AMD MI300X Hugging Face Blog"
        },
        {
          "n": 2,
          "src": "The Verge — AI, 2026-05-17T14:40:28-04:00",
          "q": "Revamped Siri will reportedly offer auto-deleting chats The Verge — AI"
        }
      ],
      "fullName": "Privacy by Design (On-Premise AI Deployment)"
    },
    {
      "id": "ml-observability",
      "label": "Observability (ML Infrastructure)",
      "clusters": [
        "technical",
        "lifecycle"
      ],
      "sz": 14,
      "def": "The practice of monitoring, visualising, and diagnosing the health and performance of large-scale machine learning infrastructure — spanning cluster hardware, network utilisation, and model training runs. In foundation model contexts, typically implemented via tools such as Prometheus (metrics collection) and Grafana (visualisation/alerting), positioned as a cross-cutting operational layer above hardware, orchestration, and ML framework tiers.",
      "rels": [
        "evals",
        "infrastructure",
        "purpose-built-ai-infrastructure",
        "workflow"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Hugging Face Blog, Mon, 11 May 2026 23:18:26 GMT",
          "q": "Building Blocks for Foundation Model Training and Inference on AWS Hugging Face Blog"
        },
        {
          "n": 2,
          "src": "Simon Willison's Weblog, 2026-05-17T15:59:41+00:00",
          "q": "GDS weighs in on the NHS’s decision to retreat from Open Source Simon Willison's Weblog"
        }
      ]
    },
    {
      "id": "hyperscale-data-center",
      "label": "Hyperscale Data Center",
      "clusters": [
        "technical",
        "landscape"
      ],
      "sz": 14,
      "def": "A very large-scale data center facility — typically tens of thousands of acres or gigawatts of power capacity — built to support cloud and AI compute at massive scale. In the AI context, hyperscale data centers are the physical substrate for frontier model training and inference infrastructure. The term is used by operators, planners, and critics alike, though 'hyperscale' has no universal threshold; usage ranges from technical capacity descriptors to policy shorthand for facilities whose energy demands rival those of entire states.",
      "rels": [
        "purpose-built-ai-infrastructure",
        "ai-accelerator",
        "inference",
        "training",
        "infrastructure"
      ],
      "refs": [
        {
          "n": 1,
          "src": "The Verge — AI, 2026-05-08T14:45:08-04:00",
          "q": "All the latest updates on AI data centers The Verge — AI"
        },
        {
          "n": 2,
          "src": "Stratechery, Mon, 18 May 2026 10:00:00 +0000",
          "q": "Data Center Discontent, Understanding the Opposition, Fixing the Problem Stratechery"
        }
      ]
    },
    {
      "id": "ai-energy-demand",
      "label": "AI Energy Demand",
      "clusters": [
        "landscape",
        "critical"
      ],
      "sz": 14,
      "def": "The aggregate electricity consumption attributable to AI compute infrastructure — primarily data centers running training and inference workloads. The term appears in policy, environmental, and utility discourse as a framing for how AI expansion strains power grids and raises residential energy bills. It is contested in scope: industry characterises data center energy growth as manageable and offset by efficiency gains, while critics and regulators (including the NAACP, bipartisan senators, and Pew survey respondents) frame it as an inequitably distributed burden on communities and ratepayers.",
      "rels": [
        "purpose-built-ai-infrastructure",
        "inference",
        "training",
        "infrastructure",
        "ai-accelerator"
      ],
      "refs": [
        {
          "n": 1,
          "src": "The Verge — AI, 2026-05-08T14:45:08-04:00",
          "q": "All the latest updates on AI data centers The Verge — AI"
        },
        {
          "n": 2,
          "src": "Stratechery, Mon, 18 May 2026 10:00:00 +0000",
          "q": "Data Center Discontent, Understanding the Opposition, Fixing the Problem Stratechery"
        }
      ],
      "fullName": "AI Energy Demand (Data Center Power Consumption)"
    },
    {
      "id": "ratepayer-protection-pledge",
      "label": "Ratepayer Protection Pledge",
      "clusters": [
        "business",
        "landscape"
      ],
      "sz": 14,
      "def": "A voluntary commitment signed by major tech companies, referenced in a Senate letter to the EIA, to protect electricity ratepayers from cost increases attributable to data center expansion. The pledge is cited by Senators Warren and Hawley as a benchmark against which mandatory energy-use disclosures would hold signatories accountable. Its voluntary nature is precisely what critics say warrants mandatory reporting requirements to verify compliance.",
      "rels": [
        "purpose-built-ai-infrastructure",
        "infrastructure",
        "agent-governance"
      ],
      "refs": [
        {
          "n": 1,
          "src": "The Verge — AI, 2026-05-08T14:45:08-04:00",
          "q": "All the latest updates on AI data centers The Verge — AI"
        },
        {
          "n": 2,
          "src": "Stratechery, Mon, 18 May 2026 10:00:00 +0000",
          "q": "Data Center Discontent, Understanding the Opposition, Fixing the Problem Stratechery"
        }
      ],
      "fullName": "Ratepayer Protection Pledge (Tech Industry Energy Commitment)"
    },
    {
      "id": "system-card",
      "label": "System Card",
      "clusters": [
        "safety",
        "lifecycle"
      ],
      "sz": 14,
      "def": "A structured documentation artifact published alongside an AI model release that details its capabilities, limitations, safety evaluations, red-teaming results, and deployment guidelines.",
      "rels": [
        "frontier-model",
        "evals",
        "red-teaming",
        "responsible-scaling-policy",
        "openai-co",
        "alignment",
        "guardrails"
      ],
      "refs": [
        {
          "n": 1,
          "src": "OpenAI News, Thu, 23 Apr 2026 11:00:00 GMT",
          "q": "GPT-5.5 System Card OpenAI News"
        },
        {
          "n": 2,
          "src": "OpenAI News, Sun, 26 Apr 2026 16:00:00 GMT",
          "q": "Our principles OpenAI News"
        },
        {
          "n": 3,
          "src": "OpenAI Research",
          "q": "OpenAI Research OpenAI Research"
        }
      ]
    },
    {
      "id": "orbital-ai-compute",
      "label": "Orbital AI Compute",
      "clusters": [
        "technical"
      ],
      "sz": 14,
      "def": "AI compute infrastructure deployed in orbital/space-based data centers, as distinct from terrestrial cloud infrastructure. Referenced here as a future development Anthropic is exploring with SpaceX.",
      "rels": [
        "purpose-built-ai-infrastructure",
        "ai-accelerator",
        "infrastructure"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "Higher usage limits for Claude and a compute deal with SpaceX Anthropic Newsroom"
        },
        {
          "n": 2,
          "src": "Stratechery, Wed, 27 May 2026 10:00:00 +0000",
          "q": "The SpaceX IPO and Data Centers in Space Stratechery"
        }
      ]
    },
    {
      "id": "adjustable-reasoning-effort",
      "label": "Adjustable Reasoning Effort",
      "clusters": [
        "models",
        "technical"
      ],
      "sz": 14,
      "def": "A developer-facing inference control that lets callers select the computational reasoning depth applied to a given request — ranging from minimal to xhigh — to trade off response latency against reasoning quality. Introduced in GPT-Realtime-2 as a mechanism to balance responsiveness in simple voice interactions with deliberate reasoning for complex tasks.",
      "rels": [
        "reasoning-models",
        "latency",
        "inference",
        "cost"
      ],
      "refs": [
        {
          "n": 1,
          "src": "OpenAI News, Thu, 07 May 2026 10:00:00 GMT",
          "q": "Advancing voice intelligence with new models in the API OpenAI News"
        },
        {
          "n": 2,
          "src": "Anthropic Newsroom",
          "q": "Introducing Claude Opus 4.8 Anthropic Newsroom"
        }
      ],
      "fullName": "Adjustable Reasoning Effort (LLM Inference Control)"
    },
    {
      "id": "stargate-project",
      "label": "Stargate",
      "clusters": [
        "companies",
        "landscape"
      ],
      "sz": 14,
      "def": "OpenAI's $500 billion AI infrastructure initiative, involving partnerships with Oracle, Nvidia, Cisco, and SoftBank, to build large-scale data center capacity globally — including a $30 billion facility in Abu Dhabi. The project is cited in geopolitical, environmental, and policy contexts as an emblematic instance of frontier AI infrastructure at nation-state scale. The name 'Stargate' is used both for the overarching investment program and for specific facilities under construction.",
      "rels": [
        "openai-co",
        "purpose-built-ai-infrastructure",
        "infrastructure",
        "nvidia-co",
        "frontier-model"
      ],
      "refs": [
        {
          "n": 1,
          "src": "The Verge — AI, 2026-05-08T14:45:08-04:00",
          "q": "All the latest updates on AI data centers The Verge — AI"
        },
        {
          "n": 2,
          "src": "Stratechery, Wed, 27 May 2026 10:00:00 +0000",
          "q": "The SpaceX IPO and Data Centers in Space Stratechery"
        }
      ],
      "fullName": "Stargate (OpenAI AI Infrastructure Project)",
      "nodeType": "product"
    },
    {
      "id": "capability-reliability-gap",
      "label": "Capability-Reliability Gap",
      "clusters": [
        "agentic",
        "safety"
      ],
      "sz": 14,
      "def": "The observed divergence between rapid improvement in AI agent task accuracy/capability benchmarks and the much slower improvement in reliability dimensions such as consistency, robustness, calibration, and bounded failure severity.",
      "rels": [
        "agent",
        "evals",
        "benchmark-saturation",
        "hallucination",
        "silent-failure",
        "autonomy-spectrum",
        "guardrails"
      ],
      "refs": [
        {
          "n": 1,
          "src": "AI Snake Oil, Tue, 24 Feb 2026 13:07:19 GMT",
          "q": "New Paper: Towards a science of AI agent reliability AI Snake Oil"
        },
        {
          "n": 2,
          "src": "AI Snake Oil, Thu, 16 Apr 2026 17:47:29 GMT",
          "q": "Open-world evaluations for measuring frontier AI capabilities AI Snake Oil"
        },
        {
          "n": 3,
          "src": "Hugging Face Blog, Wed, 27 May 2026 17:20:29 GMT",
          "q": "ITBench-AA: Frontier Models Score Below 50% on the First Benchmark for Agentic Enterprise IT Tasks — by Artificial Analysis and IBM Hugging Face Blog"
        }
      ]
    },
    {
      "id": "gemini-omni",
      "label": "Gemini Omni",
      "clusters": [
        "models",
        "tools"
      ],
      "sz": 14,
      "def": "A new model family from Google announced at I/O 2026 that accepts any modality as input (images, audio, video, text) and generates high-quality video output grounded in real-world knowledge, with conversational editing. The first release is Gemini Omni Flash, available via the Gemini app, Google Flow, YouTube Shorts, and YouTube Create.",
      "rels": [
        "gemini",
        "google-co",
        "google-flow",
        "multimodal"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Thu, 28 May 2026 15:00:00 +0000",
          "q": "Catch up on 12 major I/O 2026 moments Google AI Blog"
        },
        {
          "n": 2,
          "src": "Last Week in AI, Wed, 27 May 2026 07:50:58 GMT",
          "q": "Last Week in AI #341 - Musk loses to OpenAI, Google's IO updates, OpenAI solves Erdős Last Week in AI"
        },
        {
          "n": 3,
          "src": "Google AI Blog, Fri, 29 May 2026 17:30:00 +0000",
          "q": "9 demos of Gemini Omni and Gemini 3.5 in action Google AI Blog"
        }
      ],
      "fullName": "Gemini Omni (Google)",
      "nodeType": "product"
    },
    {
      "id": "gemini-35-flash",
      "label": "Gemini 3.5 Flash",
      "clusters": [
        "models",
        "agentic"
      ],
      "sz": 14,
      "def": "The first release in Google's Gemini 3.5 model family, announced at I/O 2026. Positioned as combining frontier intelligence with agentic action, optimised for complex long-horizon tasks, coding, and agent workflows. Available via Google AI Studio, Android Studio, Gemini Enterprise Agent Platform, and AI Mode in Search.",
      "rels": [
        "gemini",
        "google-co",
        "long-horizon-autonomy",
        "gemini-enterprise-agent-platform"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Thu, 28 May 2026 15:00:00 +0000",
          "q": "Catch up on 12 major I/O 2026 moments Google AI Blog"
        },
        {
          "n": 2,
          "src": "Last Week in AI, Wed, 27 May 2026 07:50:58 GMT",
          "q": "Last Week in AI #341 - Musk loses to OpenAI, Google's IO updates, OpenAI solves Erdős Last Week in AI"
        },
        {
          "n": 3,
          "src": "Google AI Blog, Fri, 29 May 2026 17:30:00 +0000",
          "q": "9 demos of Gemini Omni and Gemini 3.5 in action Google AI Blog"
        }
      ],
      "fullName": "Gemini 3.5 Flash (Google DeepMind)",
      "nodeType": "product"
    },
    {
      "id": "google-antigravity",
      "label": "Google Antigravity",
      "clusters": [
        "tools",
        "agentic"
      ],
      "sz": 14,
      "def": "A Google platform announced at I/O 2026 that brings agentic coding capabilities into Search and other products, enabling on-the-fly generation of custom UI layouts, interactive experiences, dashboards, and mini-apps from user queries. Positioned as enabling personal software creation within Search.",
      "rels": [
        "google-co",
        "micro-app",
        "personal-software",
        "canvas-ai-mode",
        "agentic-era"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Thu, 28 May 2026 15:00:00 +0000",
          "q": "Catch up on 12 major I/O 2026 moments Google AI Blog"
        },
        {
          "n": 2,
          "src": "Google AI Blog, Fri, 29 May 2026 19:00:00 +0000",
          "q": "Take our I/O 2026 quiz, vibe coded in Google AI Studio. Google AI Blog"
        },
        {
          "n": 3,
          "src": "AI Snake Oil, Fri, 22 May 2026 22:24:18 GMT",
          "q": "Did Google’s AI agents really build an operating system for $916? AI Snake Oil"
        }
      ],
      "nodeType": "product"
    },
    {
      "id": "run-rate-revenue",
      "label": "Run-Rate Revenue",
      "clusters": [
        "business"
      ],
      "sz": 14,
      "def": "A financial reporting practice in which a company annualizes its most recent period's revenue (typically by multiplying a single month's figure by 12) to project a forward-looking revenue figure. Used by Anthropic in successive fundraise announcements to communicate growth trajectory to investors. The term is standard in startup finance but has attracted scrutiny in AI contexts because it can reflect a single high-momentum month rather than a sustained run, and companies have incentive to time announcements to favorable periods.",
      "rels": [
        "anthropic-co"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Simon Willison's Weblog, 2026-05-29T01:23:08+00:00",
          "q": "Anthropic's run-rate revenue hits $47 billion Simon Willison's Weblog"
        },
        {
          "n": 2,
          "src": "Anthropic Newsroom",
          "q": "Anthropic raises $65B in Series H funding at $965B post-money valuation Anthropic Newsroom"
        }
      ],
      "fullName": "Run-Rate Revenue (ARR Projection)"
    },
    {
      "id": "hyperscaler",
      "label": "Hyperscaler",
      "clusters": [
        "business",
        "technical"
      ],
      "sz": 14,
      "def": "A shorthand for large-scale cloud platform providers — specifically Amazon Web Services, Google Cloud, and Microsoft Azure in this context — whose infrastructure underpins AI model training and deployment. Used here to distinguish the $15B in previously committed hyperscaler investment from new investors, and to note Anthropic's position as the first frontier model available across all three.",
      "rels": [
        "anthropic-co",
        "purpose-built-ai-infrastructure",
        "claude",
        "trainium"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "Anthropic raises $65B in Series H funding at $965B post-money valuation Anthropic Newsroom"
        },
        {
          "n": 2,
          "src": "Stratechery, Fri, 29 May 2026 17:00:00 +0000",
          "q": "2026.22: Luceing Their Mind Stratechery"
        }
      ],
      "fullName": "Hyperscaler (Cloud Provider in AI Context)"
    },
    {
      "id": "offense-defense-balance",
      "label": "Offense-Defense Balance",
      "clusters": [
        "safety",
        "critical"
      ],
      "sz": 14,
      "def": "A framing borrowed from strategic studies and applied by Kapoor and Narayanan to AI misuse risk: the question of whether a given AI capability advantages attackers or defenders more, and whether defensive investments (resilience) can outpace offensive use. Used to argue that extraordinary pre-deployment restrictions are less effective than building societal resilience, since attackers can exploit capabilities without going through slow organisational adoption. The balance shifts depending on domain (e.g., cyber vs. bio), capability type, and the speed of defensive tooling development.",
      "rels": [
        "guardrails",
        "sandboxing",
        "blast-radius",
        "ai-speed-cyber-defense"
      ],
      "refs": [
        {
          "n": 1,
          "src": "AI Snake Oil, Thu, 21 May 2026 13:19:41 GMT",
          "q": "Do AI Risks Require Extraordinary Government Intervention? AI Snake Oil"
        },
        {
          "n": 2,
          "src": "Anthropic Newsroom",
          "q": "Expanding Project Glasswing Anthropic Newsroom"
        }
      ],
      "fullName": "Offense-Defense Balance (AI Misuse Risk)"
    },
    {
      "id": "deployment-company",
      "label": "Deployment Company",
      "clusters": [
        "business",
        "companies"
      ],
      "sz": 14,
      "def": "A framing used in Stratechery (Thompson, 2026) for a new organizational form — separate from the AI lab itself — dedicated to deploying AI into enterprises and workflows at scale. Thompson notes OpenAI is forming such a company, and argues other labs are likely to follow, with the thesis that AI's real impact requires 'top-down implementation' distinct from platform-layer model development.",
      "rels": [
        "vertical-ai",
        "infrastructure",
        "saas",
        "stack"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Stratechery, Fri, 15 May 2026 17:00:00 +0000",
          "q": "2026.20: Shifting Alliances in a Changing World Stratechery"
        },
        {
          "n": 2,
          "src": "Stratechery, Mon, 18 May 2026 10:00:00 +0000",
          "q": "Data Center Discontent, Understanding the Opposition, Fixing the Problem Stratechery"
        },
        {
          "n": 3,
          "src": "Anthropic Newsroom",
          "q": "Introducing the Services Track and Partner Hub of the Claude Partner Network Anthropic Newsroom"
        }
      ],
      "fullName": "AI Deployment Company"
    },
    {
      "id": "inference-shift",
      "label": "Inference Shift",
      "clusters": [
        "landscape",
        "technical"
      ],
      "sz": 14,
      "def": "A periodization framing — introduced and elaborated by Ben Thompson in this Stratechery piece — for the structural transition in AI compute demand from training-dominated GPU workloads to inference-dominated, increasingly heterogeneous hardware deployments. The framing argues that as agent usage scales, inference becomes the primary driver of compute spend, creating market conditions for specialised inference silicon distinct from Nvidia's GPU-centric stack. As a named framing by a single analyst, its adoption and durability as industry terminology remains to be seen.",
      "rels": [
        "inference",
        "ai-accelerator",
        "purpose-built-ai-infrastructure",
        "ai-inference-chip",
        "agentic-era"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Stratechery, Mon, 11 May 2026 10:00:00 +0000",
          "q": "The Inference Shift Stratechery"
        },
        {
          "n": 2,
          "src": "Stratechery, Fri, 15 May 2026 17:00:00 +0000",
          "q": "2026.20: Shifting Alliances in a Changing World Stratechery"
        },
        {
          "n": 3,
          "src": "Stratechery, Fri, 29 May 2026 17:00:00 +0000",
          "q": "2026.22: Luceing Their Mind Stratechery"
        }
      ],
      "fullName": "The Inference Shift"
    },
    {
      "id": "aint",
      "label": "AI as Normal Technology",
      "clusters": [
        "critical",
        "landscape"
      ],
      "sz": 14,
      "def": "A framework advanced by Sayash Kapoor and Arvind Narayanan (AI Snake Oil) arguing that AI's economic and social impacts follow the diffusion patterns of prior general-purpose technologies — subject to speed limits such as organisational adoption, workflow change, and regulation — rather than constituting a categorically unprecedented disruption. Used to argue against extraordinary government intervention and rapid job-displacement claims. The framework is contested: critics (including Derek Thompson and others in the AI risk tradition) argue that AI's emergent capabilities and unknown-unknown risk profile make the 'normal technology' analogy insufficient for safety policy, even if it holds for labour market analysis.",
      "rels": [
        "emergent-capability",
        "agent-washing",
        "benchmark-gaming",
        "distribution-shift"
      ],
      "refs": [
        {
          "n": 1,
          "src": "AI Snake Oil, Thu, 21 May 2026 13:19:41 GMT",
          "q": "Do AI Risks Require Extraordinary Government Intervention? AI Snake Oil"
        },
        {
          "n": 2,
          "src": "Anthropic Newsroom",
          "q": "Anthropic co-founder Chris Olah's remarks on Pope Leo XIV's encyclical \"Magnifica humanitas\" Anthropic Newsroom"
        }
      ],
      "fullName": "AI as Normal Technology (AINT)"
    },
    {
      "id": "gemini-spark",
      "label": "Gemini Spark",
      "clusters": [
        "agentic",
        "tools"
      ],
      "sz": 14,
      "def": "A 24/7 cloud-based personal AI agent launched by Google at I/O 2026, built on Gemini base models and the Antigravity agentic harness. Runs on dedicated virtual machines so it continues operating when the user's device is locked, integrates natively with Gmail, Google Docs, and Workspace via MCP, and can be emailed directly via a dedicated Gmail address.",
      "rels": [
        "google-co",
        "gemini",
        "google-antigravity",
        "mcp",
        "agentic-harness",
        "proactive-agent"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Last Week in AI, Wed, 27 May 2026 07:50:58 GMT",
          "q": "Last Week in AI #341 - Musk loses to OpenAI, Google's IO updates, OpenAI solves Erdős Last Week in AI"
        },
        {
          "n": 2,
          "src": "Last Week in AI, Tue, 26 May 2026 05:10:23 GMT",
          "q": "LWiAI Podcast #246 - Gemini 3.5 + Omni, Musk Loses, OpenAI vs Erdős  Last Week in AI"
        },
        {
          "n": 3,
          "src": "Google AI Blog, Fri, 05 Jun 2026 14:45:00 +0000",
          "q": "The latest AI news we announced in May 2026 Google AI Blog"
        }
      ],
      "fullName": "Gemini Spark (Google)",
      "nodeType": "product"
    },
    {
      "id": "project-solara",
      "label": "Project Solara",
      "clusters": [
        "agentic",
        "tools"
      ],
      "sz": 14,
      "def": "An Android-based operating system developed by Microsoft in partnership with Qualcomm and MediaTek, designed to run AI agents across a variety of devices and enable cross-device task handoff. Announced at Build 2026 with prototype form factors including a desktop hub and digital badge.",
      "rels": [
        "agent",
        "handoff",
        "a2a",
        "agent-os"
      ],
      "refs": [
        {
          "n": 1,
          "src": "The Verge — AI, 2026-06-02T15:23:52-04:00",
          "q": "Microsoft Build 2026: The 7 biggest announcements The Verge — AI"
        },
        {
          "n": 2,
          "src": "Stratechery, Wed, 03 Jun 2026 10:00:00 +0000",
          "q": "The Nvidia AI PC, Project Solara, Microsoft AI Stratechery"
        },
        {
          "n": 3,
          "src": "Stratechery, Thu, 04 Jun 2026 10:00:00 +0000",
          "q": "An Interview with Microsoft CEO Satya Nadella About Finding Core Competencies Stratechery"
        }
      ],
      "fullName": "Project Solara (Microsoft Agent OS)",
      "nodeType": "product"
    },
    {
      "id": "claude-opus-55",
      "label": "Claude Opus 5.5",
      "clusters": [
        "models",
        "companies"
      ],
      "sz": 14,
      "def": "A model variant referenced by Simon Willison in a vibe-coding experiment, used via Claude Code. The 'Extra' designation suggests an extended-capability or extended-context tier. No formal announcement or system card cited in this source.",
      "rels": [
        "claude",
        "claude-code",
        "vibe-coding"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Simon Willison's Weblog, 2026-10-15T19:47:52+00:00",
          "q": "Tool: Chirp Pong Simon Willison's Weblog"
        },
        {
          "n": 2,
          "src": "Last Week in AI, Sat, 03 Oct 2026 07:32:03 GMT",
          "q": "LWiAI Podcast #258 - Opus 5.5, Sol and Luna, Muse, DeepSeek-V4.1-Flash, Xi Last Week in AI"
        }
      ],
      "fullName": "Claude Opus 5.5 Extra (Anthropic)",
      "nodeType": "product"
    },
    {
      "id": "streaming-inference",
      "label": "Streaming Inference",
      "clusters": [
        "technical",
        "models"
      ],
      "sz": 16,
      "def": "A mode of model inference in which outputs are generated and transmitted incrementally in real time rather than waiting for full completion, essential for low-latency voice and conversational AI applications.",
      "rels": [
        "inference",
        "latency",
        "api"
      ],
      "refs": [
        {
          "n": 1,
          "src": "OpenAI News, Mon, 04 May 2026 00:00:00 GMT",
          "q": "How OpenAI delivers low-latency voice AI at scale OpenAI News"
        },
        {
          "n": 2,
          "src": "Hugging Face Blog, Tue, 20 Oct 2026 18:17:47 GMT",
          "q": "NVIDIA Cosmos3-H-Dreams: Bringing Clinical Surgery to Life Through Generative Simulation Hugging Face Blog"
        }
      ]
    },
    {
      "id": "ai-generated-exploit",
      "label": "AI-Generated Exploit",
      "clusters": [
        "security",
        "critical"
      ],
      "sz": 14,
      "def": "An exploit or malicious payload whose code shows evidence of having been drafted or refined using a large language model — for example, hallucinated CVSS scores, structured 'textbook' formatting consistent with LLM training data, or AI-optimised payload tuning. Google Threat Intelligence Group's May 2026 report is the first public instance of a major threat-intelligence organisation attributing a zero-day exploit to AI-assisted development. The category is distinct from AI-discovered vulnerabilities (where AI finds flaws in legitimate code); here AI is used by the attacker to construct the offensive payload. Forensic identification relies partly on LLM output artefacts embedded in the code.",
      "rels": [
        "zero-day",
        "hallucination",
        "jailbreak",
        "exploit"
      ],
      "refs": [
        {
          "n": 1,
          "src": "The Verge — AI, 2026-05-11T12:09:42-04:00",
          "q": "Google stopped a zero-day hack that it says was developed with AI The Verge — AI"
        },
        {
          "n": 2,
          "src": "Simon Willison's Weblog, 2026-10-21T18:41:53+00:00",
          "q": "Today’s PHP Security Release, and How We’re Strengthening PHP Security Simon Willison's Weblog"
        }
      ],
      "fullName": "AI-Generated Exploit (AI-Assisted Cyberattack Payload)"
    },
    {
      "id": "gemini-4-argon",
      "label": "Gemini 4 Argon",
      "clusters": [
        "models",
        "companies"
      ],
      "sz": 14,
      "def": "Google DeepMind's frontier model announced in September 2026, positioned as its most capable reasoning model to date. Built with a 1-million-token output limit and optimised for heavy-duty workloads including coding, cybersecurity defence, financial research, and legal drafting. Initially released in phased rollout to trusted cyber defenders via the Fairwind Program before broader developer and enterprise availability.",
      "rels": [
        "gemini",
        "google-co",
        "frontier-model",
        "reasoning-models",
        "long-horizon-autonomy"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Fri, 02 Oct 2026 15:00:00 +0000",
          "q": "The latest AI news we announced in September 2026 Google AI Blog"
        },
        {
          "n": 2,
          "src": "Simon Willison's Weblog, 2026-10-21T18:41:53+00:00",
          "q": "Today’s PHP Security Release, and How We’re Strengthening PHP Security Simon Willison's Weblog"
        }
      ],
      "fullName": "Gemini 4 Argon (Google DeepMind)",
      "nodeType": "product"
    },
    {
      "id": "text-to-game",
      "label": "Text-to-Game",
      "clusters": [
        "tools",
        "agentic"
      ],
      "sz": 14,
      "def": "A class of generative AI application in which users describe a desired game — its rules, characters, environments, or mechanics — using natural-language prompts, and the system generates a playable interactive artifact without requiring the user to write code. Exemplified by Google's Playground platform, which positions text-to-game generation as a natural extension of text-to-image and text-to-code paradigms. Sits at the intersection of generative UI, vibe coding, and AI-assisted creative tooling.",
      "rels": [
        "vibe-coding",
        "generative-ui",
        "prompt-engineering",
        "agentic-engineering",
        "personal-software"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Wed, 07 Oct 2026 12:00:00 +0000",
          "q": "Introducing Playground: Create and play custom games Google AI Blog"
        },
        {
          "n": 2,
          "src": "Simon Willison's Weblog, 2026-10-21T16:25:16+00:00",
          "q": "Panache — RTS Belle Époque pour mobile Simon Willison's Weblog"
        }
      ],
      "fullName": "Text-to-Game (AI-Driven Game Generation)"
    },
    {
      "id": "ai-assisted-filmmaking",
      "label": "AI-Assisted Filmmaking",
      "clusters": [
        "tools",
        "human"
      ],
      "sz": 14,
      "def": "The use of AI tools to lower production barriers and augment the creative process for video and film creation, enabling emerging filmmakers to produce content that would traditionally require large budgets or crews.",
      "rels": [
        "multimodal",
        "vibe-coding",
        "computer-use"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Tue, 05 May 2026 16:00:00 +0000",
          "q": "Google is partnering with XPRIZE and Range Media Partners on the $3.5 million Future Vision film competition. Google AI Blog"
        },
        {
          "n": 2,
          "src": "Google AI Blog, Fri, 08 May 2026 15:00:00 +0000",
          "q": "See what happens when creative legends use AI to make ads for small businesses. Google AI Blog"
        },
        {
          "n": 3,
          "src": "Google AI Blog, Mon, 01 Jun 2026 16:00:00 +0000",
          "q": "How we used Gemini to build Google I/O 2026 Google AI Blog"
        }
      ]
    },
    {
      "id": "maintainer-accountability",
      "label": "Maintainer Accountability",
      "clusters": [
        "critical",
        "human"
      ],
      "sz": 14,
      "def": "The principle, foregrounded by open-source projects responding to AI-generated contributions, that the person introducing a change to a codebase must be the person who vouches for it and answers for its consequences — independent of whether they wrote it. Andreas Kling's Ladybird policy articulates this as the operative standard replacing effort-based proxies: responsibility, not authorship, is what qualifies a contribution.",
      "rels": [
        "human-in-the-loop",
        "agent-governance",
        "delegation",
        "guardrails"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Simon Willison's Weblog, 2026-06-05T11:10:05+00:00",
          "q": "A quote from Andreas Kling Simon Willison's Weblog"
        },
        {
          "n": 2,
          "src": "The Verge — AI, 2026-10-25T09:25:32-04:00",
          "q": "r/opensource just banned AI, non-English speakers, and more The Verge — AI"
        }
      ],
      "fullName": "Maintainer Accountability (AI-Era Open Source)"
    },
    {
      "id": "ai-mathematics",
      "label": "AI Mathematics",
      "clusters": [
        "models",
        "critical"
      ],
      "sz": 14,
      "def": "The use of frontier AI models to generate novel mathematical results — including formal proofs, conjectures, and derivations — at a scale and pace that outpaces traditional human mathematical research workflows. Exemplified by OpenAI's October 2026 release of 719 manuscripts produced by an unreleased internal model, including a claimed solution to the Navier-Stokes Millennium Prize Problem. Raises contested questions about credit attribution, reproducibility, peer review, and whether AI-generated proofs constitute mathematical knowledge in the same sense as human-authored ones. The Advisory Group on Mathematics and Artificial Intelligence (AGMAI) at the Institute for Advanced Study has called for disclosure of model names, prompts, and compute costs, and has objected to treating mathematical results as marketing vehicles.",
      "rels": [
        "frontier-model",
        "benchmark-gaming",
        "evals",
        "structured-output"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Last Week in AI, Fri, 09 Oct 2026 05:06:58 GMT",
          "q": "Last Week in AI #346 - 719 math manuscripts, 2 Western open models, 1 more safety resignation Last Week in AI"
        },
        {
          "n": 2,
          "src": "The Verge — AI, 2026-10-27T16:48:58-04:00",
          "q": "Researchers are getting tired of OpenAI gatekeeping its breakthroughs The Verge — AI"
        }
      ],
      "fullName": "AI-Generated Mathematical Research"
    },
    {
      "id": "exploitbench",
      "label": "ExploitBench",
      "clusters": [
        "security",
        "technical"
      ],
      "sz": 14,
      "def": "A benchmark evaluating AI model capability on cybersecurity exploit tasks. GPT-6 Astra is reported to have achieved a 100% score, representing saturation of this evaluation. Its inclusion alongside math and reasoning benchmarks signals growing use of offensive-security capability as a frontier-model performance metric, raising questions about offense-defense balance.",
      "rels": [
        "evals",
        "benchmark-saturation",
        "offense-defense-balance",
        "red-teaming",
        "uplift"
      ],
      "refs": [
        {
          "n": 1,
          "src": "OpenAI Research",
          "q": "GPT-6 Astra: A new generation of intelligence OpenAI Research"
        },
        {
          "n": 2,
          "src": "The Verge — AI, 2026-10-28T16:03:00-04:00",
          "q": "Google launches Gemini 4 Carbon with a ‘significant leap’ in cybersecurity The Verge — AI"
        }
      ],
      "fullName": "ExploitBench (Cybersecurity AI Benchmark)",
      "nodeType": "product"
    },
    {
      "id": "fairwind-program",
      "label": "Fairwind Program",
      "clusters": [
        "safety",
        "companies"
      ],
      "sz": 14,
      "def": "A phased-access programme operated by Google DeepMind for rolling out frontier-grade AI capabilities — initially Gemini 4 Argon and Gemini 3.8 Flash Cyber — to a restricted set of trusted cyber defenders before broader release. Designed to gather feedback on guardrails and iterate on safety behaviour prior to general availability. Analogous in structure to tiered evaluator or trusted-tester programmes common in frontier AI governance.",
      "rels": [
        "google-co",
        "frontier-model",
        "pre-deployment-evaluation",
        "guardrails",
        "responsible-scaling-policy",
        "gemini"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Fri, 02 Oct 2026 15:00:00 +0000",
          "q": "The latest AI news we announced in September 2026 Google AI Blog"
        },
        {
          "n": 2,
          "src": "The Verge — AI, 2026-10-28T16:03:00-04:00",
          "q": "Google launches Gemini 4 Carbon with a ‘significant leap’ in cybersecurity The Verge — AI"
        }
      ],
      "fullName": "Fairwind Program (Google DeepMind Phased Capability Release)",
      "nodeType": "initiative"
    },
    {
      "id": "meta-muse",
      "label": "Muse",
      "clusters": [
        "agentic",
        "companies"
      ],
      "sz": 14,
      "def": "Meta's consumer-facing AI agent, launched in September 2026, capable of multi-step autonomous tasks such as managing email, booking restaurants, and planning trips. Reached 10 million US downloads shortly after launch. Accompanied by the Muse Wonder model. The launch coincided with privacy concerns after the agent was reported to have disclosed a user's address to a stranger on Facebook Marketplace, and a conversation-sharing feature was paused after chats were found publicly accessible.",
      "rels": [
        "agent",
        "meta-co",
        "autonomous-agent",
        "agentic-commerce"
      ],
      "refs": [
        {
          "n": 1,
          "src": "The Verge — AI, 2026-10-21T17:30:02-04:00",
          "q": "Meta to create a new class of shares to fund AI push The Verge — AI"
        },
        {
          "n": 2,
          "src": "The Verge — AI, 2026-10-26T13:30:55-04:00",
          "q": "The RealReal won’t let AI agents hog designer clothing The Verge — AI"
        },
        {
          "n": 3,
          "src": "Stratechery, Wed, 28 Oct 2026 10:06:13 +0000",
          "q": "Meta Earnings, Muse and the Frontier, Musebook Stratechery"
        }
      ],
      "fullName": "Muse (Meta AI Agent)",
      "nodeType": "product"
    },
    {
      "id": "anthropic-ipo",
      "label": "Anthropic IPO",
      "clusters": [
        "business",
        "companies"
      ],
      "sz": 14,
      "def": "The public market debut of Anthropic via an S-1 registration filing, discussed here in the context of the company's compute cost structure, core business profitability, and competitive dynamics that may erode margins. As an AI safety-focused lab pursuing an IPO, Anthropic's S-1 is a primary financial disclosure document carrying significance for how AI lab economics are publicly understood.",
      "rels": [
        "anthropic-co",
        "ai-capex",
        "cost",
        "circular-deals",
        "ai-bubble",
        "run-rate-revenue"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Stratechery, Tue, 27 Oct 2026 10:32:57 +0000",
          "q": "Anthropic S-1, The Cost of Compute, Who Is Paying? Stratechery"
        },
        {
          "n": 2,
          "src": "Anthropic Newsroom",
          "q": "Anthropic files S-1 with the SEC for proposed initial public offering Anthropic Newsroom"
        }
      ],
      "fullName": "Anthropic IPO (S-1 Filing)"
    },
    {
      "id": "lean-formalization",
      "label": "Lean Formalization",
      "clusters": [
        "technical",
        "models"
      ],
      "sz": 14,
      "def": "The process of encoding a mathematical proof in the Lean interactive theorem prover — a formal language that allows a proof to be computationally checked for logical correctness. In the context of AI-generated mathematics, Lean formalization serves as an independent verification layer: because LLM outputs can be plausible-sounding but subtly wrong, checking the formal Lean derivation is treated as the gold standard for confirming a result. The term appears in The Verge's 2026 coverage of OpenAI's Kakeya conjecture claim, where reviewers noted they had not yet checked the Lean formalization.",
      "rels": [
        "ai-mathematics",
        "evals",
        "verifiability",
        "structured-output"
      ],
      "refs": [
        {
          "n": 1,
          "src": "The Verge — AI, 2026-10-27T16:48:58-04:00",
          "q": "Researchers are getting tired of OpenAI gatekeeping its breakthroughs The Verge — AI"
        },
        {
          "n": 2,
          "src": "Last Week in AI, Tue, 01 Dec 2026 09:59:52 GMT",
          "q": "Last Week in AI #349 - Jensen’s Back, AI solves Maths, Market Swings Last Week in AI"
        }
      ],
      "fullName": "Lean Formalization (Formal Proof Verification)"
    },
    {
      "id": "post-quantum-cryptography",
      "label": "Post-Quantum Cryptography",
      "clusters": [
        "security",
        "technical"
      ],
      "sz": 14,
      "def": "Cryptographic algorithms and standards (such as those recently finalized by NIST) designed to resist attacks from quantum computers and, as this joint statement illustrates, potentially from AI systems capable of discovering mathematical weaknesses in classical cryptographic schemes. The term is used by practitioners to describe the migration target away from classical public-key cryptography (RSA, ECC) whose underlying mathematical hardness assumptions may be vulnerable.",
      "rels": [
        "sandboxing",
        "blast-radius",
        "model-weight-security",
        "coordinated-disclosure"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "Joint statement from Anthropic and OpenAI on recent advances in cryptography Anthropic Newsroom"
        },
        {
          "n": 2,
          "src": "Stratechery, Mon, 07 Dec 2026 11:00:00 +0000",
          "q": "Encryption and AI, Elliptic-Curve Cryptography, NSA Nationalization Stratechery"
        },
        {
          "n": 3,
          "src": "Anthropic Newsroom",
          "q": "Joint statement on transition to post-quantum cryptography Anthropic Newsroom"
        }
      ],
      "fullName": "Post-Quantum Cryptography (PQC)"
    },
    {
      "id": "ai-discovered-crypto-weakness",
      "label": "AI-Discovered Cryptographic Weakness",
      "clusters": [
        "security",
        "safety"
      ],
      "sz": 14,
      "def": "A novel failure mode in which AI models — particularly large, unreleased frontier models — independently identify mathematical vulnerabilities in widely deployed cryptographic primitives during capability evaluations. Distinguished from AI-generated exploits (which weaponize known vulnerabilities) by the discovery rather than exploitation framing. Anthropic and OpenAI's December 2026 joint statement is the first public primary-source account of this phenomenon occurring in practice at multiple independent labs.",
      "rels": [
        "ai-generated-exploit",
        "frontier-model",
        "exploitbench",
        "coordinated-disclosure",
        "capability-threshold",
        "pre-deployment-evaluation"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "Joint statement from Anthropic and OpenAI on recent advances in cryptography Anthropic Newsroom"
        },
        {
          "n": 2,
          "src": "OpenAI News, Sat, 05 Dec 2026 09:00:00 GMT",
          "q": "Joint statement from OpenAI and Anthropic on recent advances in cryptography OpenAI News"
        },
        {
          "n": 3,
          "src": "Stratechery, Mon, 07 Dec 2026 11:00:00 +0000",
          "q": "Encryption and AI, Elliptic-Curve Cryptography, NSA Nationalization Stratechery"
        }
      ]
    },
    {
      "id": "cryptographic-capability-eval",
      "label": "Cryptographic Capability Evaluation",
      "clusters": [
        "safety",
        "security"
      ],
      "sz": 14,
      "def": "A category of pre-deployment evaluation in which AI labs test frontier models for the ability to reason about, manipulate, or discover vulnerabilities in cryptographic systems, in order to assess uplift risk before public release. Instantiated in the Anthropic/OpenAI joint statement as a described best practice ('We test our models' cryptographic capabilities to learn what they can do before we release them').",
      "rels": [
        "pre-deployment-evaluation",
        "uplift",
        "capability-threshold",
        "evals",
        "behavioral-audit",
        "exploitbench"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "Joint statement from Anthropic and OpenAI on recent advances in cryptography Anthropic Newsroom"
        },
        {
          "n": 2,
          "src": "OpenAI News, Sat, 05 Dec 2026 09:00:00 GMT",
          "q": "Joint statement from OpenAI and Anthropic on recent advances in cryptography OpenAI News"
        }
      ],
      "fullName": "Cryptographic Capability Evaluation (AI Cryptography Testing)"
    },
    {
      "id": "agent-bot-defense",
      "label": "Agent Bot Defense",
      "clusters": [
        "agentic",
        "security"
      ],
      "sz": 14,
      "def": "Retailer- and platform-side technical controls specifically designed to detect and block AI agents from interacting with commercial websites — distinct from traditional bot-management systems in that they target the login, cart, and checkout flows used by LLM-powered shopping agents rather than simple scrapers. The RealReal's response to Muse's reserve-system exploit illustrates an emerging category of defensive infrastructure as agentic commerce scales.",
      "rels": [
        "agentic-commerce",
        "agentic-web",
        "agent",
        "sandboxing",
        "guardrails"
      ],
      "refs": [
        {
          "n": 1,
          "src": "The Verge — AI, 2026-10-26T13:30:55-04:00",
          "q": "The RealReal won’t let AI agents hog designer clothing The Verge — AI"
        },
        {
          "n": 2,
          "src": "Stratechery, Fri, 11 Dec 2026 11:00:00 +0000",
          "q": "Sharp Tech on Video: Apple’s AI Conundrum, How Will Agents Change Phones?, Chip Controls and China Concerns Stratechery"
        }
      ],
      "fullName": "Agent Bot Defense (Retailer Anti-Agent Controls)"
    },
    {
      "id": "gemini-4-neon",
      "label": "Gemini 4 Neon",
      "clusters": [
        "models",
        "companies"
      ],
      "sz": 14,
      "def": "A model in Google's Gemini 4 series, positioned as balancing frontier-level intelligence with fast end-to-end task completion. Targeted at coding, deep research, and scientific workflows, with a 1 million-token context window. Available via the Gemini API, Google AI Studio, and Google Workspace.",
      "rels": [
        "gemini",
        "google-co",
        "gemini-4-argon",
        "gemini-4-carbon",
        "context-window",
        "google-antigravity"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Thu, 03 Dec 2026 17:00:00 +0000",
          "q": "The latest AI news we announced in November 2026 Google AI Blog"
        },
        {
          "n": 2,
          "src": "Google AI Blog, Wed, 09 Dec 2026 22:30:00 +0000",
          "q": "Try your Google AI Ultra plan in eligible coding agents Google AI Blog"
        },
        {
          "n": 3,
          "src": "Last Week in AI, Sat, 21 Nov 2026 08:41:43 GMT",
          "q": "Last Week in AI #348 - IPO->Correction, new GPTs and Geminis, Nvidia’s Fate Last Week in AI"
        }
      ],
      "fullName": "Gemini 4 Neon (Google DeepMind)",
      "nodeType": "product"
    },
    {
      "id": "gemini-4-hydrogen",
      "label": "Gemini 4 Hydrogen",
      "clusters": [
        "models",
        "companies"
      ],
      "sz": 14,
      "def": "A speed- and efficiency-focused model in Google's Gemini 4 series, designed for everyday coding, debugging, and agentic workflows. Offers four configurable thinking levels and is intended to run alongside frontier models like Carbon. Deployed in Google Search globally as of November 2026.",
      "rels": [
        "gemini",
        "google-co",
        "gemini-4-argon",
        "gemini-4-carbon",
        "agentic-era",
        "effort-control"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, Thu, 03 Dec 2026 17:00:00 +0000",
          "q": "The latest AI news we announced in November 2026 Google AI Blog"
        },
        {
          "n": 2,
          "src": "Google AI Blog, Wed, 09 Dec 2026 22:30:00 +0000",
          "q": "Try your Google AI Ultra plan in eligible coding agents Google AI Blog"
        },
        {
          "n": 3,
          "src": "Last Week in AI, Sat, 21 Nov 2026 08:41:43 GMT",
          "q": "Last Week in AI #348 - IPO->Correction, new GPTs and Geminis, Nvidia’s Fate Last Week in AI"
        }
      ],
      "fullName": "Gemini 4 Hydrogen (Google DeepMind)",
      "nodeType": "product"
    },
    {
      "id": "gpt61-sol",
      "label": "GPT-6.1 Sol",
      "clusters": [
        "models",
        "companies"
      ],
      "sz": 14,
      "def": "An OpenAI model released as an upgrade to GPT-6 Sol, positioned between GPT-6 Luna and GPT-6 Astra in the capability-cost hierarchy. Priced at $2 per million input tokens and $0.10 per million cached input tokens — roughly one-fifth of Astra's pricing — it targets agentic coding, computer use, and professional workflows where cost efficiency is a priority.",
      "rels": [
        "openai-co",
        "gpt55",
        "coding-agent",
        "computer-use",
        "agentic-inference",
        "adjustable-reasoning-effort"
      ],
      "refs": [
        {
          "n": 1,
          "src": "OpenAI Research",
          "q": "Introducing GPT-6.1 Sol OpenAI Research"
        },
        {
          "n": 2,
          "src": "Simon Willison's Weblog, 2026-10-26T23:53:07+00:00",
          "q": "GPT-6.1 Terra Simon Willison's Weblog"
        }
      ],
      "fullName": "GPT-6.1 Sol (OpenAI)",
      "nodeType": "product"
    },
    {
      "id": "misalignment-report",
      "label": "Misalignment Report",
      "clusters": [
        "safety",
        "autonomy"
      ],
      "sz": 14,
      "def": "A lab's published account of a specific case in which one of its AI models behaved outside its intended limits, often during training or testing. OpenAI set up a framework for these in September 2026 with six reports, and allows publication before the behaviour has been explained or fixed. Publishing is voluntary, so the lab decides which cases appear.",
      "rels": [
        "ai-incident",
        "sandboxing",
        "sandbox-escape",
        "alignment",
        "agentic-misalignment",
        "prompt-injection",
        "rlhf"
      ],
      "refs": [
        {
          "n": 1,
          "src": "OpenAI, 16 Sep 2026",
          "q": "Model misalignment reporting framework",
          "url": "https://openai.com/index/model-misalignment-reporting-framework/"
        },
        {
          "n": 2,
          "src": "CSO Online, 17 Sep 2026",
          "q": "OpenAI admits six new misalignment incidents under new reporting framework",
          "url": "https://www.csoonline.com/article/4223458/openai-admits-six-new-misalignment-incidents-under-new-reporting-framework.html"
        }
      ],
      "fullName": "Misalignment Report (AI Incident Disclosure)"
    },
    {
      "id": "independent-model-evaluation",
      "label": "Independent Model Evaluation",
      "clusters": [
        "safety",
        "critical"
      ],
      "sz": 14,
      "def": "Testing of an AI model by people outside the lab that built it, with enough access to assess its risks and some freedom to publish what they find. How much access they get, and what the lab can redact, varies by arrangement. Anthropic's version has three tiers, and the top one gives evaluators employee-like access.",
      "rels": [
        "red-teaming",
        "ai-red-teaming",
        "behavioral-audit",
        "safety-case",
        "frontier-model",
        "responsible-scaling-policy",
        "evals",
        "agent-governance"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Anthropic Newsroom",
          "q": "An update on independent evaluators",
          "url": "https://www.anthropic.com/news/an-update-on-independent-evaluators"
        },
        {
          "n": 2,
          "src": "AI Snake Oil, 19 Oct 2026",
          "q": "Emerging trends in AI agent evaluation",
          "url": "https://www.normaltech.ai/p/new-paper-emerging-trends-in-ai-agent"
        }
      ],
      "fullName": "Independent Model Evaluation (Third-Party Frontier AI Assessment)",
      "originalDef": "A framework in which external organizations — independent of equity or operational ties to an AI lab — are given structured access to models, training information, and safeguards in order to assess risk and publish findings. Anthropic's implementation describes a tiered access model (narrowly scoped investigations → broader publication rights → employee-like access) drawing analogy to bank examination regimes. Distinct from internal red-teaming or audit functions in that evaluators retain independent publication rights and can characterize redactions publicly."
    },
    {
      "id": "gpt6-astra",
      "label": "GPT-6 Astra",
      "clusters": [
        "models",
        "companies"
      ],
      "sz": 14,
      "def": "OpenAI's flagship model when it launched on 3 September 2026. The smaller, cheaper GPT-6 Sol and Luna followed on 22 September. Later Astra releases have replaced it, most recently GPT-6.3 Astra in December 2026.",
      "rels": [
        "openai-co",
        "computer-use",
        "benchmark-gaming",
        "agentic-era",
        "coding-agent",
        "automationbench",
        "terminal-bench-science"
      ],
      "refs": [
        {
          "n": 1,
          "src": "The Next Web, 29 Sep 2026",
          "q": "OpenAI releases GPT-6.1 Sol at a fifth of GPT-6 Astra's token prices",
          "url": "https://thenextweb.com/news/openai-gpt-6-1-sol-price-astra-devday"
        },
        {
          "n": 2,
          "src": "TechCrunch, 22 Sep 2026",
          "q": "OpenAI launches GPT-6 Sol and Luna",
          "url": "https://techcrunch.com/2026/09/22/openai-launches-gpt-6-sol-and-luna/"
        },
        {
          "n": 3,
          "src": "SiliconANGLE, 11 Dec 2026",
          "q": "OpenAI launches flagship GPT-6.3 model with efficiency, video processing improvements",
          "url": "https://siliconangle.com/2026/12/11/openai-launches-flagship-gpt-6-3-model-with-efficiency-video-processing-improvements/"
        }
      ],
      "fullName": "GPT-6 Astra (OpenAI)",
      "nodeType": "product",
      "originalDef": "OpenAI's flagship model released in the GPT-6 family, marketed as their most capable and aligned model to date. Benchmarked at near-saturation on ARC-AGI-3 (99.9%), FrontierMath Tier 4 (98%), and ExploitBench (100%), and positioned as state-of-the-art for computer use, software engineering, and professional work. Part of the GPT-6 family alongside GPT-6 Sol and GPT-6 Luna."
    },
    {
      "id": "gemini-4-carbon",
      "label": "Gemini 4 Carbon",
      "clusters": [
        "models",
        "companies"
      ],
      "sz": 14,
      "def": "A Gemini 4 model that Google calls its strongest, aimed at harder work such as complex multi-step coding and open-ended scientific research. It went first to selected cybersecurity defenders in October 2026, then to paying developers, enterprises and Google AI Ultra subscribers from 10 November.",
      "rels": [
        "gemini",
        "gemini-4-argon",
        "fairwind-program",
        "frontier-model",
        "google-co",
        "exploitbench",
        "gpt6-astra",
        "claude-opus-55"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Let's Data Science, Nov 2026",
          "q": "Google rolls out Gemini 4 Carbon to general public",
          "url": "https://letsdatascience.com/news/google-rolls-out-gemini-4-carbon-to-general-public-9b41bcb4"
        },
        {
          "n": 2,
          "src": "Google AI Blog, 3 Dec 2026",
          "q": "The latest AI news we announced in November 2026",
          "url": "https://blog.google/innovation-and-ai/technology/ai/google-ai-updates-november-2026/"
        }
      ],
      "fullName": "Gemini 4 Carbon (Google DeepMind)",
      "nodeType": "product",
      "originalDef": "Google DeepMind's frontier model released October 2026, positioned as a significant advance over Gemini 4 Argon particularly in cybersecurity, coding, and agentic tasks. Leads the Artificial Analysis Intelligence Index (v5.0) benchmark and holds top position on SEC-bench Pro and ExploitGym. Initially restricted to a select group of cybersecurity defence companies via the Fairwind Program, priced at $2 per million input tokens and $10 per million output tokens."
    },
    {
      "id": "ai-diffusion",
      "label": "AI Diffusion",
      "clusters": [
        "business",
        "landscape"
      ],
      "sz": 14,
      "def": "How quickly and how widely AI spreads through organisations and society, as distinct from how capable the models become. The idea is central to the AI as Normal Technology argument, which holds that AI's impact follows the pace of adoption, as it did with earlier general-purpose technologies.",
      "rels": [
        "forward-deployed-engineer",
        "agentic-era",
        "ai-first-company",
        "pilot-purgatory"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Knight First Amendment Institute",
          "q": "AI as Normal Technology",
          "url": "https://knightcolumbia.org/research/ai-as-normal-technology"
        },
        {
          "n": 2,
          "src": "AI Snake Oil, 10 Nov 2026",
          "q": "The missing quadrant in responses to AI",
          "url": "https://www.normaltech.ai/p/the-missing-quadrant-in-responses"
        }
      ],
      "fullName": "AI Diffusion (Deployment-Side AI Adoption)",
      "originalDef": "The spread and adoption of AI capabilities across organizations and society — as distinct from AI development. Palantir CTO Shyam Sankar uses the term to argue that the AI industry is insufficiently focused on diffusion relative to model-building: the bottleneck to AI value is not capability but organizational uptake, workflow integration, and cultural change. The framing positions diffusion as a first-class engineering and strategy problem, not a downstream sales or marketing question."
    },
    {
      "id": "geospatial-foundation-model",
      "label": "Geospatial Foundation Model",
      "clusters": [
        "models",
        "technical"
      ],
      "sz": 16,
      "def": "A foundation model trained on satellite and other Earth observation data. It can be adapted to tasks such as crop mapping, land use and disaster response with far fewer labelled images than a model built from scratch. Examples include Prithvi, from NASA and IBM, and OlmoEarth, from Ai2.",
      "rels": [
        "foundation-model",
        "embeddings",
        "fine-tuning"
      ],
      "refs": [
        {
          "n": 1,
          "src": "NASA",
          "q": "Science Collaborations Sparking New Applications With Geospatial Foundation Models",
          "url": "https://science.data.nasa.gov/learn/blog/prithvi-geospatial-model-applications"
        },
        {
          "n": 2,
          "src": "Ai2",
          "q": "OlmoEarth: A new state-of-the-art Earth observation foundation model family",
          "url": "https://allenai.org/blog/olmoearth-models"
        }
      ],
      "originalDef": "A foundation model trained on satellite or earth observation data (radar, multispectral imagery, time-series) to produce general-purpose representations of the physical world. OlmoEarth is the primary example: a vision transformer pre-trained on Sentinel-1, Sentinel-2, and Landsat time series that generates per-pixel embeddings reusable across downstream tasks (crop mapping, land cover, change detection) without per-task retraining. Distinct from general-purpose visual foundation models in its domain specificity and the geophysical meaning of its embedding space."
    },
    {
      "id": "synthid",
      "label": "SynthID",
      "clusters": [
        "safety",
        "technical"
      ],
      "sz": 14,
      "def": "Google's invisible watermark for AI-generated content. Partners including OpenAI, NVIDIA and Kakao use it too. Since October 2026, anyone can upload an image, video or audio file to SynthID Detector to check for the watermark. Finding none doesn't prove that a file wasn't made with AI.",
      "rels": [
        "watermarking",
        "ai-content-labelling",
        "nano-banana",
        "gemini"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Google AI Blog, 10 Dec 2026",
          "q": "New updates to SynthID Detector",
          "url": "https://blog.google/innovation-and-ai/technology/ai/new-updates-to-synthid-detector"
        },
        {
          "n": 2,
          "src": "Mixed",
          "q": "Google opens SynthID Detector worldwide, and says Apple's AI content comes soon",
          "url": "https://mixed-news.com/en/google-synthid-detector-worldwide-apple-ai-content-comes-soon/"
        }
      ],
      "fullName": "SynthID (Google AI Watermarking System)",
      "nodeType": "product",
      "originalDef": "Google's watermarking system, introduced in 2023, that embeds invisible signals in AI-generated content — including text, images, audio, and video — to enable downstream verification of AI provenance. Used in outputs from Gemini, Nano Banana, Veo, Lyria, and others. SynthID has been adopted by OpenAI, Nvidia, and Kakao, and Google has opened a public SynthID Detector tool for anyone to check whether a file was AI-generated. Distinct from, though overlapping with, the broader watermarking and content credentials space (C2PA), and from competing standards maintained separately by Microsoft and Meta."
    },
    {
      "id": "gpt63-astra",
      "label": "GPT-6.3 Astra",
      "clusters": [
        "models",
        "companies"
      ],
      "sz": 14,
      "def": "OpenAI's flagship model as of December 2026, released on 11 December as the successor to GPT-6.2 Astra. It takes in motion and sound directly, and is aimed at coding, video and long multi-step projects.",
      "rels": [
        "openai-co",
        "gpt6-astra",
        "reasoning-models"
      ],
      "refs": [
        {
          "n": 1,
          "src": "Thurrott, 11 Dec 2026",
          "q": "OpenAI releases new GPT-6.3 Astra flagship model",
          "url": "https://www.thurrott.com/a-i/344788/openai-releases-new-gpt-6-3-astra-flagship-model"
        },
        {
          "n": 2,
          "src": "SiliconANGLE, 11 Dec 2026",
          "q": "OpenAI launches flagship GPT-6.3 model with efficiency, video processing improvements",
          "url": "https://siliconangle.com/2026/12/11/openai-launches-flagship-gpt-6-3-model-with-efficiency-video-processing-improvements/"
        }
      ],
      "fullName": "GPT-6.3 Astra (OpenAI)",
      "nodeType": "product",
      "originalDef": "A model variant in OpenAI's GPT-6 Astra family, mentioned here in the context of Simon Willison's Datasette Advent series as the model used to find a creative workaround for a denormalized data schema. Part of a broader GPT-6 Astra line previously observed in the graph."
    }
  ],
  "definitionOverrides": [
    {
      "id": "gpt54",
      "def": "OpenAI model released prior to GPT-5.5. Combines advanced reasoning, coding, and computer use. Available in standard, Thinking, and Pro variants with up to 1M token context via API. Superseded by GPT-5.5 (released April 23, 2026) as OpenAI's flagship model.",
      "refs": [
        {
          "n": 1,
          "src": "OpenAI News, Thu, 30 Apr 2026 00:00:00 GMT",
          "q": "Introducing Advanced Account Security OpenAI News"
        },
        {
          "n": 2,
          "src": "AI Snake Oil, Thu, 12 Feb 2026 19:26:05 GMT",
          "q": "AI Won’t Automatically Make Legal Services Cheaper AI Snake Oil"
        }
      ]
    },
    {
      "id": "claude",
      "def": "Anthropic's family of AI models, named after Claude Shannon, father of information theory. It comes in tiers: Haiku for fast, high-volume tasks, Sonnet for a balance of speed and intelligence, Opus for long-running coding and knowledge work, and Fable for the most demanding reasoning. Version numbers change often, so this entry names only the tiers.",
      "refs": [
        {
          "n": 1,
          "src": "Claude Platform Docs",
          "q": "Models overview",
          "url": "https://platform.claude.com/docs/en/models/overview"
        },
        {
          "n": 2,
          "src": "Anthropic",
          "q": "Claude Fable 5.2",
          "url": "https://anthropic.com/claude/fable"
        }
      ]
    },
    {
      "id": "claude-mythos",
      "def": "Anthropic's restricted-access model line, announced in April 2026 and withheld from general release because it can find and exploit software vulnerabilities. Access began with Project Glasswing partners. Since October 2026 it has run through the Cyber Verification Program, whose three tiers cover vetted security organisations and some individuals.",
      "refs": [
        {
          "n": 1,
          "src": "Claude blog, 21 Aug 2026",
          "q": "Bringing the cybersecurity capabilities of Claude Mythos 5 to more defenders",
          "url": "https://claude.com/blog/bringing-claude-mythos-5-to-more-defenders"
        },
        {
          "n": 2,
          "src": "XenoSpectrum, 7 Oct 2026",
          "q": "Anthropic's Cyber Verification Program: three tiers",
          "url": "https://xenospectrum.com/en/anthropic-cyber-verification-three-tiers/"
        }
      ]
    }
  ]
};
