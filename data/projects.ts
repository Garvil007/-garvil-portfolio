export type Project = {
  id: string;
  order: string;
  title: string;
  category: string;
  github: string;
  demo?: string;
  overview: string;
  problem: string;
  solution: string;
  stack: string[];
  decisions: string[];
  results: string[];
  // Optional verified before/after table (only set where the source repo documents one).
  table?: { caption: string; headers: string[]; rows: string[][] };
  // Optional workflow diagram steps, left to right — derived from the solution text above.
  diagram?: string[];
};

export const projects: Project[] = [
  {
    id: "modelforge",
    order: "01",
    title: "ModelForge",
    category: "ML Infrastructure",
    github: "https://github.com/Garvil007/Model-Forge",
    overview:
      "A full-stack web platform for compressing and converting ML models — upload a model or a Hugging Face repo id, then run quantization, pruning, knowledge distillation, or low-rank factorization, or convert between formats (ONNX, TFLite, TorchScript, SavedModel, safetensors, GGUF, OpenVINO, TensorRT, Core ML).",
    problem:
      "Teams shipping models need compression and format conversion, but today that means stitching together disconnected scripts and format-specific tools with no shared history, billing, or auditable boundary around who touches the raw model file.",
    solution:
      "React/TypeScript frontend over a FastAPI backend on AWS Lambda, with Python workers performing the actual compression and conversion. Worker processes are the only component that ever touches an uploaded model file, with one shared catalog package as the source of truth for every operation across API and workers. Infrastructure (Lambda, DynamoDB, S3, SQS) is provisioned as code with AWS CDK as a scale-to-zero serverless pipeline, with Stripe billing, API rate limiting, and GitHub OIDC CI/CD.",
    stack: ["React", "TypeScript", "Vite", "FastAPI", "AWS Lambda", "AWS CDK", "DynamoDB", "S3", "SQS", "Python"],
    decisions: [
      "Raw model-file access contained to a single boundary (workers only) for security and auditability.",
      "One shared catalog package defines every operation once, used by both API and workers to prevent drift.",
      "Scale-to-zero serverless architecture to cut idle infrastructure cost.",
    ],
    results: [
      "Live progress tracking, before/after accuracy comparison, and job history across runs.",
      "Stripe billing and API rate limiting built in for production use.",
    ],
    diagram: [
      "React/TS Frontend",
      "FastAPI on AWS Lambda",
      "SQS Queue",
      "Python Worker (compress / convert)",
      "S3 + DynamoDB",
    ],
  },
  {
    id: "hfl-lora",
    order: "02",
    title: "Hierarchical Federated Learning with LoRA (HFL-LoRA)",
    category: "Distributed ML / Research",
    github:
      "https://github.com/Garvil007/Hierarchical-Federated-Learning---Low-Rank-Adaptation-HFL-LoRA-",
    overview:
      "A privacy-preserving framework for training domain-specific LLMs across departments (Finance, HR, Engineering, IT Support) using two-tier hierarchical federated learning and LoRA, fine-tuning a 1.8B-parameter Qwen1.5 model.",
    problem:
      "Each department holds data it can't share, but training isolated models wastes the knowledge transfer available across departments, and standard federated learning sends full model weights every round — expensive at billion-parameter scale.",
    solution:
      "Tier 1 (client-level): clients train LoRA adapters locally; a FLoRA residual-based aggregation combines them within a department, aggregating only the LoRA A-matrices while B-matrices stay local. Tier 2 (department-level): cosine-similarity clustering groups compatible departments with adaptive mixing to avoid negative transfer between dissimilar domains.",
    stack: ["PyTorch", "Transformers", "LoRA", "Qwen1.5-1.8B-Chat", "Streamlit", "Distributed Training"],
    decisions: [
      "Held the baseline fixed across every ablation so each accuracy gain traces to exactly one change.",
      "Selective aggregation (A-matrices only) to cut communication overhead versus sending full adapter weights.",
      "Logged per-round metrics and full configuration for every run to keep results reproducible.",
    ],
    results: [
      "Accuracy improved across all four departments over 10 federation rounds, with the largest gains in the departments that started furthest behind (IT Support, HR).",
      "Inter-department cosine similarity converges toward 0.9+ for Engineering/HR/CS by round 10, while Finance stays isolated (~0.17) — measured evidence of which departments actually share transferable knowledge.",
      "Perplexity reduced across all four departments when moving from base to residual LoRA aggregation.",
    ],
    table: {
      caption: "Per-department accuracy, base model vs. after 10 federation rounds (from the repo's README)",
      headers: ["Department", "Base", "Round 1", "Round 5", "Round 10"],
      rows: [
        ["Finance", "0.94", "0.95", "0.97", "0.98"],
        ["Engineering", "0.40", "0.52", "0.71", "0.85"],
        ["IT Support", "0.12", "0.38", "0.59", "0.76"],
        ["HR", "0.12", "0.45", "0.68", "0.82"],
      ],
    },
    diagram: [
      "Client LoRA Training (per department)",
      "Tier 1: FLoRA Aggregation (A-matrices)",
      "Tier 2: Cosine-Similarity Clustering",
      "Adaptive Mixing",
      "Broadcast Updated Adapters",
    ],
  },
  {
    id: "finops",
    order: "03",
    title: "FinOpsAI",
    category: "Cloud / FinOps",
    github: "https://github.com/Garvil007/Finops",
    overview:
      "Cost attribution for AI workloads: a LiteLLM proxy tags every LLM call, four collectors (LLM spend, compute, vector DB, infra) feed an attribution engine writing to PostgreSQL, surfaced through a FastAPI service, Prometheus, and an eight-panel Grafana dashboard.",
    problem:
      "Enterprises running AI workloads misestimate production cost because they track only the model API invoice, while GPU hours, vector DB, and orchestration costs fragment across separate invoices with no shared identifier tying spend back to a team, project, or agent.",
    solution:
      "A LiteLLM Proxy tags each call and writes to SpendLogs; collectors normalize spend from LLM, compute, vector DB, and infra sources into one unified cost model in Postgres (`finops.cost_record`), with tag-based attribution (team / project / agent / use case) and a virtual-key fallback for anything untagged. A budget evaluator runs every 15 minutes and posts Slack alerts on breach; run-rate forecasting projects a breach date.",
    stack: ["Python 3.12", "FastAPI", "PostgreSQL", "LiteLLM Proxy", "Prometheus", "Grafana", "Docker Compose", "mypy strict", "Ruff"],
    decisions: [
      "Untagged spend is explicitly labeled 'unattributed' rather than silently dropped, so nothing disappears from the ledger.",
      "Money is never represented as a float — largest-remainder rounding avoids cent-level drift in shared-cost allocation.",
      "AWS Cost Explorer and vector DB usage are mocked in the MVP with the real collector contracts documented, so the production integration is a drop-in swap rather than a redesign.",
    ],
    results: [
      "204 automated tests passing, with coverage gated in CI.",
      "CI pipeline runs Postgres-backed tests plus a migration round-trip check; `mypy --strict` and Ruff enforced on every build.",
    ],
    diagram: [
      "LiteLLM Proxy (tags each call)",
      "SpendLogs",
      "Cost Collectors (LLM / compute / vector DB / infra)",
      "Postgres cost_record",
      "Budget Evaluator (every 15 min)",
      "Grafana Dashboard + Slack Alert",
    ],
  },
  {
    id: "marketmind",
    order: "04",
    title: "MarketMind",
    category: "Agentic AI / Multi-Agent Systems",
    github: "https://github.com/Garvil007/MarketMind",
    overview:
      "A multi-agent investment research platform: three custom FastMCP servers (market data, news, portfolio) over Streamable HTTP, orchestrated by a four-agent LangGraph state machine (Quant, Sentiment, Risk, Report Writer), with every claim in the final report traced to its source agent.",
    problem:
      "Giving one agent broad tool access makes failures hard to scope and tool selection less accurate as the toolset grows — and research output that can't be traced back to the agent and data source that produced it isn't defensible to a reader.",
    solution:
      "Each of three FastMCP servers is scoped to exactly one domain — Market Data (yfinance + TA-Lib) on :8001, News (yfinance + VADER) on :8002, Portfolio (SQLite) on :8003 — enforced in code via `agents/factory.py::get_scoped_tools`, so no agent can reach tools outside its domain. LangGraph routes conditionally: Quant runs first, and only drops into Sentiment and Risk if its confidence is below 0.6; otherwise it goes straight to Risk, then the tool-less Report Writer, which tags every generated claim with the agent and source that produced it. An optional flag-gated A2A path lets Quant call Sentiment directly when confidence drops below 0.4.",
    stack: ["Python", "LangGraph", "FastMCP", "Streamable HTTP", "ChatGroq / Llama 3.3", "TA-Lib", "VADER", "Streamlit", "LangSmith"],
    decisions: [
      "One MCP server per domain by design, not convention — least-privilege tool access enforced in code, and each server can scale, deploy, and fail independently.",
      "MCP (agent-to-tools) kept distinct from an optional A2A path (agent-to-agent), gated off by default to keep the default routing simple and auditable.",
      "Report Writer deliberately given no tool access, so its only job is attributing and composing, not fetching new data.",
    ],
    results: [
      "Live Streamlit dashboard showing agent routing and request tracing for every generated report.",
      "Roadmap (v2, not yet built): Kafka price streaming, Prometheus + Grafana observability, Redis-backed checkpoints replacing in-memory state.",
    ],
    diagram: [
      "FastMCP Servers (Market / News / Portfolio)",
      "Quant Agent",
      "Sentiment + Risk Agents (conditional)",
      "Report Writer",
      "Streamlit Dashboard",
    ],
  },
  {
    id: "federated-rl",
    order: "05",
    title: "Federated RL Resource Allocation",
    category: "Federated Learning / Reinforcement Learning",
    github: "https://github.com/Garvil007/federated-rl-resource-alloc",
    overview:
      "Privacy-preserving federated reinforcement learning for edge-computing resource allocation: five heterogeneous edge clients train local PPO policies on Ray RLlib, periodically aggregated into a shared policy without any client sharing raw data.",
    problem:
      "Assigning compute tasks across heterogeneous edge nodes (data centers, mobile edge, IoT, rural edge) to maximize throughput and meet SLA deadlines is hard enough centrally — doing it without centralizing the data each site generates rules out standard RL training.",
    solution:
      "Each of five clients (3 to 10 nodes each, spanning small edge to data center to rural edge) runs local PPO with GAE and a clipped surrogate objective against a Gymnasium-compatible `ResourceAllocationEnv`, in parallel via Ray. A central server aggregates client policies using a selectable strategy — FedAvg, FedProx, FedNova, or Scaffold — each handling client heterogeneity differently (proximal term, local-step normalization, or control-variate drift correction). The shared policy network uses a task-aware attention mechanism over node and pending-task features with residual connections.",
    stack: ["Python", "Ray RLlib", "PyTorch", "PPO", "Gymnasium", "Weights & Biases", "Hydra"],
    decisions: [
      "Four aggregation strategies implemented, not just FedAvg, so client heterogeneity (3 vs 10 vs 2 nodes per client) can be handled by the strategy best suited to it.",
      "Reward combines throughput, SLA compliance, latency, energy use, and a drop penalty rather than optimizing a single proxy metric.",
      "W&B Bayesian sweep integration for hyperparameter search across rounds, strategy, learning rate, and entropy coefficient.",
    ],
    results: [
      "Test suite covering Gymnasium compliance, observation shapes, termination conditions, seed determinism, and FedAvg correctness.",
      "No published benchmark numbers in the repository at this time — architecture and training pipeline are implemented and tested.",
    ],
    diagram: [
      "Edge Clients (local PPO ×5, via Ray)",
      "Central Aggregator (FedAvg / FedProx / FedNova / Scaffold)",
      "Shared Policy Update",
      "Broadcast to Clients",
    ],
  },
  {
    id: "vaultpass",
    order: "06",
    title: "Vault Pass",
    category: "Security / Software Engineering",
    github: "https://github.com/Garvil007/Vault_Pass",
    overview:
      "A post-quantum, zero-knowledge password manager: the server stores only opaque encrypted blobs and never sees plaintext, the master password, or the vault key.",
    problem:
      "Most password managers trust the server with at least some derived secret. A genuinely zero-knowledge design needs post-quantum-safe key exchange, not just AES at rest, since today's ciphertext can be harvested and decrypted once quantum hardware catches up.",
    solution:
      "CRYSTALS-Kyber-1024 (a NIST PQC key-encapsulation mechanism) derives a per-session shared secret used as the AES-256-GCM vault key; Argon2id is the client-side key derivation function. Each stored item is `nonce(12) ‖ ciphertext+tag(16)`, with the KEM ciphertext stored alongside for decapsulation on read rather than re-encryption. ML-DSA-65 (FIPS-204, the successor to Dilithium3) is reserved for signing audit events in a later phase.",
    stack: ["Python 3.10", "liboqs (Kyber, ML-DSA)", "AES-256-GCM", "Argon2id", "PostgreSQL", "FastAPI", "Alembic"],
    decisions: [
      "Phased build: Phase 1 (crypto core) and Phase 2 (DB/migrations, API scaffold) complete; Phase 3 (audit signing, blockchain anchoring, WebAuthn, JWT) not yet started — the project is explicit about what's implemented versus planned rather than overclaiming.",
      "SQLite supported as a deliberate local-dev fallback alongside PostgreSQL for production and integration tests.",
      "CLI documents its own demo-only weakness: `register` writes the Kyber secret key to an unencrypted file for convenience, explicitly flagged as breaking zero-knowledge outside the demo.",
    ],
    results: [
      "20 tests passing: 17 crypto unit tests covering the Kyber/AES/Argon2id pipeline, plus 3 full-stack round-trip integration tests.",
      "REST API layer is an intentional scaffold — auth and vault CRUD routes exist but are documented as stubs pending Phase 3.",
    ],
    diagram: [
      "Client: Argon2id Key Derivation",
      "Kyber-1024 KEM Handshake",
      "AES-256-GCM Encryption",
      "Opaque Blob → Server Storage",
    ],
  },
  {
    id: "llm-inference-opt",
    order: "07",
    title: "LLM Inference Optimization Engine",
    category: "ML Infrastructure / Performance Engineering",
    github: "https://github.com/Garvil007/llm-inference-optimization-engine",
    overview:
      "A measurement-first benchmarking, profiling, and config-selection toolkit for local LLM inference — built and validated on a single 4GB-VRAM laptop GPU, comparing quantization and batching across llama.cpp and a scaffolded vLLM backend, with every comparison checked against its own run-to-run noise before being called an improvement.",
    problem:
      "Inference benchmarks are often run once and reported as fact, so noise gets mistaken for improvement, quality tradeoffs go unmeasured, and GPU memory readings from a CPU-only backend get reported as if they meant something.",
    solution:
      "A measurement pipeline — hardware detection, an OpenAI-compatible HTTP backend abstraction (llama.cpp via llama-cpp-python, vLLM scaffolded), a config-driven baseline runner, and quantization/batching/context-length/concurrency sweep matrices — feeds a rule-based diagnostics engine and a Pareto-frontier config optimizer that only ranks measured candidates. A noise-aware regression checker confirms a result only when it clears both a fixed threshold and twice the baseline's own repeat-to-repeat variability; everything else is marked inconclusive rather than reported as a win. A fault-injection reliability suite, Prometheus/Grafana monitoring, a Streamlit dashboard, and an experiment API with path-traversal-safe config loading round out the pipeline.",
    stack: ["Python 3.11+", "llama-cpp-python", "FastAPI", "Pydantic", "Typer", "structlog", "Prometheus", "Grafana", "Streamlit", "Docker Compose", "pytest", "mypy", "Ruff"],
    decisions: [
      "Every comparison is checked against its own repeat-to-repeat noise before being labeled an improvement — most metrics in the project's own benchmark came back inconclusive, not confirmed.",
      "Diagnosis and optimization kept as separate modules that never read each other's output, so a diagnostic guess never silently becomes a config change.",
      "A real backend concurrency bug (llama.cpp returning empty responses under load) was found and fixed with a per-instance lock, documented alongside the fix rather than hidden.",
      "Known gaps — like a streaming-header timing underestimate in the serving layer — are documented rather than silently patched, to avoid changing historical numbers.",
    ],
    results: [
      "Comparing GGUF Q8_0 vs Q4_K_M quantization on Qwen2.5-0.5B-Instruct (CPU, 3 repeats, 0 failures): only p95 latency held up as a confirmed improvement (9.56s down to 6.30s) — throughput, TTFT, and TPOT moved in the same direction but fell inside the run's own noise band, so the project reports those as inconclusive rather than wins.",
      "470 passing tests (unit and integration), with 3 pre-existing unrelated failures flagged and 2 skipped; CI runs linting, type-checking, and a CLI smoke test on every push.",
      "A 20-example output-quality check across 5 task types found no confirmed regression between the two quantization levels — though the sample size sits below the project's own reliability floor, so that result is also reported as inconclusive rather than a clean pass.",
    ],
    diagram: [
      "Hardware Detection",
      "Backend Abstraction (llama.cpp / vLLM)",
      "Baseline + Sweep Matrices",
      "Diagnostics Engine",
      "Pareto Config Optimizer",
      "Noise-Aware Regression Check",
      "Dashboard + Experiment API",
    ],
  },
];
