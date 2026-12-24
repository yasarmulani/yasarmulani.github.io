// ─────────────────────────────────────────────────────────────
//  Projects. All appear on the Projects page: status 'ongoing'
//  first (marked In progress), then 'completed'. Every project gets its own
//  page at /projects/<slug> with the same layout.
//
//  Diagram: drop an image at public/images/projects/<slug>.png
//  (or change `image`). Until it exists, a placeholder is shown.
//
//  links.paper / links.code: leave '' and the button is shown greyed out.
// ─────────────────────────────────────────────────────────────

export const projects = [
  // ───────────── Ongoing ─────────────
  {
    slug: 'amrpa',
    label: 'AMRPA',
    status: 'ongoing',
    title: 'AMRPA: Adaptive Multi-Layer Recursive Preconditioned Attention',
    short: 'A cross-layer memory mechanism for transformers that substantially improves multi-hop question answering.',
    period: 'Oct 2025 – Present',
    image: '/images/projects/amrpa.png',
    imageCaption: 'AMRPA architecture overview.',
    links: {
      paper: 'https://drive.google.com/file/d/1wWwtv9PYBLVVSLfOJu7EJS_f6-f0HeCw/view?usp=sharing',
      code: '',
    },
    overview:
      'Transformers often compute useful intermediate information in early layers but fail to carry it forward to the layers that need it for multi-step reasoning. AMRPA introduces a cross-layer memory mechanism that recursively preconditions attention using information from earlier layers, with adaptive gates that control how much past-layer memory each layer reuses.',
    contributions: [
      'Designed AMRPA, a novel cross-layer memory mechanism for transformer attention.',
      'Improved F1 by up to 19.7 points and EM by up to 18.1 points on MuSiQue (27.82 → 47.56 F1, 19.01 → 37.07 EM).',
      'Showed consistent gains across HotpotQA (+6.9 F1) and 2WikiMultihop (+9.7 F1).',
      'Found a strong association between gate variance and reasoning performance (ρ = 0.794, p < 0.01), linking dynamic memory gating to downstream reasoning.',
    ],
  },
  {
    slug: 'lrqr',
    label: 'LRQR',
    status: 'ongoing',
    title: 'LRQR: Bridge-Conditioned Typed Query Rewriting for Decoder-Only Transformers',
    short: 'Diagnosing and fixing multi-hop composition failure by inducing typed relational graphs from decoder states.',
    period: 'Aug 2026 – Present',
    collaborators: 'Independent research with Rushikesh Ubale and Tanmay Gangurde',
    image: '/images/projects/lrqr.png',
    imageCaption: 'LRQR: graph induction, bridge-conditioned retrieval and residual reinjection.',
    links: {
      paper: 'https://drive.google.com/file/d/1woULGXdb4gNllNxSqiNbynmdtRM-v5l0/view?usp=sharing',
      code: '',
    },
    overview:
      'Decoder-only transformers can learn single-hop fact retrieval, rule retrieval and continuation almost perfectly (0.97–1.00 accuracy), yet stay near chance (0.066–0.081) on two-hop composition. Probing shows the bridge entity does appear in intermediate computation but is not preserved for the next retrieval step. Latent Relational Query Rewriting (LRQR) is an architectural extension that addresses this failure directly.',
    contributions: [
      'Diagnosed the multi-hop composition failure with probing: the bridge representation becomes available but is not preserved for subsequent retrieval.',
      'Developed LRQR, which induces typed relational graphs and entity-specific continuation rules from decoder states, runs multi-hop pointer retrieval conditioned on the reached entity, and reinjects the result into the residual stream.',
      'With gold structural supervision: 0.999 ± 0.001 on held-out two-hop pairs, 0.999 ± 0.002 on zero-shot three-hop, 0.998 ± 0.003 on zero-shot four-hop, and 0.991 ± 0.010 on three-hop over larger graphs (six runs).',
      'Built decoder-derived supervision from verified single-hop predictions of a frozen decoder, with confidence thresholds and inverse-relation round-trip checks. It matched gold supervision on the strongest backbone (5/5 runs; 0.998–1.000), reached 0.954–0.992 on a weaker backbone (4/6 runs) and 0.962–0.980 on a 12-layer decoder (2/2 runs).',
    ],
    next: [
      'Extend per-entity continuation rules to question-conditioned relation selection, where the reached entity and remaining query jointly decide the next retrieval.',
      'Embedding-feedback comparisons and broader synthetic generalization.',
      'Evaluation on natural-language multi-hop QA.',
    ],
  },
  {
    slug: 'modelintel',
    label: 'ModelIntel',
    status: 'ongoing',
    title: 'ModelIntel: Unified Diagnostics and Observability for ML Systems',
    short: 'An open-source SDK and CLI for understanding, evaluating and debugging ML models across their lifecycle.',
    period: 'Nov 2026 – Present',
    collaborators: 'Open-source SDK and CLI',
    image: '/images/projects/modelintel.png',
    imageCaption: 'ModelIntel shared instrumentation architecture.',
    links: { paper: '', code: 'https://github.com/yasarmulani/modelintel' },
    overview:
      'ModelIntel is a unified, extensible diagnostics platform that helps developers understand, evaluate and debug ML models from development through deployment. The first implementation targets PyTorch.',
    contributions: [
      'Designing a shared instrumentation architecture spanning nine diagnostic modules, including memory prediction, roofline analysis, numerical parity, drift detection, checkpoint comparison, quantization sensitivity and model health.',
      'Developing calibrated numerical noise envelopes and layer-level first-divergence localization to separate expected numerical variation from real implementation regressions.',
      'Producing structured reports for developer workflows and CI.',
    ],
  },
  {
    slug: 'agent-runtime-security',
    label: 'Policy Gateway',
    status: 'ongoing',
    title: 'Agent Runtime Security: Policy Gateway for Tool-Using Agents',
    short: 'A model-agnostic gateway that enforces capability-based permissions on LLM tool calls before they run.',
    period: '2026 – Present',
    collaborators: 'Independent engineering project',
    image: '/images/projects/agent-runtime-security.png',
    imageCaption: 'Policy gateway between the agent and its tools.',
    links: { paper: '', code: 'https://github.com/yasarmulani/agent-runtime-security' },
    overview:
      'Tool-using LLM agents can be steered into unsafe actions by prompt injection or simple mistakes. This project builds a model-agnostic gateway that intercepts every tool call and checks it against capability-based permissions and execution policies before the tool is invoked.',
    contributions: [
      'Designing capability-based permissions and execution policies enforced at the tool-call boundary.',
      'Developing approval controls, execution budgets, audit logs and deterministic replay.',
      'Building adversarial tests for prompt injection, unauthorized tool access and data-exfiltration attempts.',
    ],
  },

  // ───────────── Completed ─────────────
  {
    slug: 'self-aware-rag',
    label: 'Self-Aware RAG',
    status: 'completed',
    title: 'Self-Aware RAG with Confidence-Aware Answer Routing',
    short: 'A 5-agent RAG pipeline that knows when not to answer, cutting hallucinations on out-of-domain queries.',
    period: '2025',
    image: '/images/projects/self-aware-rag.png',
    imageCaption: 'Retrieval, generation, confidence, verification and controller agents.',
    links: { paper: '', code: 'https://github.com/yasarmulani/self-aware-rag' },
    overview:
      'Standard RAG systems answer every question, even when the retrieved context cannot support an answer. This project builds a RAG pipeline that estimates its own confidence, verifies answers, and abstains when it should — trading some coverage for reliability in safety-critical settings.',
    contributions: [
      'Built a 5-agent pipeline (retrieval, generation, confidence estimation, verification, controller) over a FAISS index of 50 arXiv papers (1,500+ chunks).',
      'Correctly abstained on 80% of out-of-domain queries vs. 0% for baseline RAG.',
      'Designed a confidence-and-verification policy with 0.738 average confidence on answered queries and a 100% answer rate on contradictory-context queries with zero false abstentions.',
      'Evaluated 50 queries across 4 difficulty tiers, identifying a deliberate 20% conservative-abstention trade-off on answerable queries.',
    ],
  },
  {
    slug: 'llm-failure-eval',
    label: 'Failure Eval',
    status: 'completed',
    title: 'Failure-Oriented Evaluation Suite for LLM Reasoning',
    short: 'Stress-testing small open LLMs under contradictory contexts across six reasoning categories.',
    period: '2025',
    image: '/images/projects/llm-failure-eval.png',
    imageCaption: 'Consistency scores across models and reasoning categories.',
    links: { paper: '', code: 'https://github.com/yasarmulani/llm-failure-eval' },
    overview:
      'Accuracy benchmarks hide how models fail. This suite focuses on failure modes: 30 cases across multi-hop, temporal, numerical, scientific, logical and historical reasoning, each designed to stress models with contradictory context.',
    contributions: [
      'Built a 30-case failure-evaluation framework across 6 reasoning categories.',
      'Evaluated Llama 3.2 1B, Phi-3 Mini 3.8B, Gemma 2B and Qwen 2.5 1.5B.',
      'Found the smallest model (Llama 3.2) had the highest consistency score (0.894), significantly above Phi-3 Mini (p < 0.001, Cohen’s d = 0.94).',
      'Quantified model-specific failure patterns — e.g. Phi-3 Mini hedged in 33% of contradictory-context cases vs. 0–17% for the others.',
    ],
  },];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
