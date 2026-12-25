// ─────────────────────────────────────────────────────────────
//  Everything on the home page and in the sidebar.
//
//  Links inside text use [text](url): internal pages start with
//  "/", e.g. [LRQR](/projects/lrqr); external ones with https://.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Yasar Mulani',
  // emojis: '🧠⚛️💻📚', // shown at the top left of every page, like the reference site
  title: 'LLM & Quantum Computing Researcher',
  location: 'Pune, India',
  affiliation: 'Independent Researcher',
  photo: '/images/profile.jpg', // add a portrait photo at public/images/profile.jpg (4:5 works best)
  photoSide: 'right', // 'right' or 'left' — which side of your name the photo sits on
  email: 'mulaniyhofficial@gmail.com',
  links: {
    scholar: 'https://scholar.google.com/citations?user=oVQp4tQAAAAJ',
    github: 'https://github.com/yasarmulani',
    linkedin: 'https://linkedin.com/in/yasar-mulani',
    cv: '/cv.pdf', // add your CV at public/cv.pdf (or use a Drive link)
  },


  bio: [
    'I study the internal mechanisms of reasoning in transformer architectures, focusing on how intermediate representations propagate across layers, how memory is maintained, and why models fail to compose facts they individually store. My work pairs mechanistic diagnosis with lightweight architectural interventions. Most recently: [AMRPA](/projects/amrpa), a cross-layer memory mechanism for multi-hop QA, and [LRQR](/projects/lrqr), which preserves bridge entities for multi-hop retrieval in decoder-only models.',
    'I also work on quantum optimization, including [finite-depth accessibility in constrained QAOA](/publications/finite-depth-accessibility-qaoa) and [QUBO formulations for supply-chain allocation](/publications/quantum-similarity-qubo-supply-chain). Before this, I was a Research Software Engineer at Qkrishi Quantum, where the quantum-optimized portfolio and fraud-detection systems I built went into production at National Bank. I received my B.Tech in Computer Engineering from Rajarambapu Institute of Technology in 2024.',
  ],

  // Shown after the bio, starting with a bold label. Set to '' to hide it.
  // Tip: add the term, e.g. "...programs starting Fall 2027."


  interests: [
    'transformer internals',
    'cross-layer memory',
    'multi-hop reasoning',
    'LLM evaluation',
    'constrained QAOA',
    'quantum optimization',
  ],
};

// Newest first. `link` is optional.
export const news = [
  { date: 'Nov 2026', text: 'Started ModelIntel, an open-source diagnostics SDK for ML systems.', link: '/projects/modelintel' },
  { date: 'Sep 2026', text: 'New preprint on finite-depth accessibility in constrained QAOA.', link: '/publications/finite-depth-accessibility-qaoa' },
  { date: 'Aug 2026', text: 'Began LRQR, on multi-hop composition in decoder-only transformers.', link: '/projects/lrqr' },
  { date: 'Oct 2025', text: 'Preprint on quantum similarity-driven QUBO for supply chains.', link: '/publications/quantum-similarity-qubo-supply-chain' },
];

export const education = [
  {
    degree: 'Bachelor of Technology in Computer Engineering',
    place: 'Rajarambapu Institute of Technology',
    location: 'Rajaramnagar, Sangli, India',
    period: '2020 – 2024',
  },
];

// Shown on the Experience page, newest first.
// One entry per organization; several roles at the same place are listed under it.
export const experience = [
  {
    org: 'TGP Bioplastics Pvt. Ltd.',
    location: 'Remote',
    period: 'Jun 2024 – Present',
    roles: [
      {
        role: 'Technical Advisor – Software Engineering',
        type: 'Part-time',
        period: 'Jun 2025 – Present',
        points: [
          'Advise the company on TGP Nucleus, its production and inventory ERP, while continuing to build and ship features hands-on.',
          'Cut dashboard load times by up to 95% (8.3 s to 0.4 s in benchmarks) by parallelizing PostgreSQL reads, batching queries, adding background workers in FastAPI and restructuring React routing.',
          'Secured TGP Nucleus for 30–50 daily users: role-based access control across 61 previously unprotected write endpoints, rate limiting, security headers and role-based masking of customer data.',
          'Delivered features end to end across React, FastAPI and PostgreSQL, including an order-exception workflow with automated deadlines and machine monitoring with idle auto-shutdown.',
        ],
      },
      {
        role: 'Software Engineer',
        type: 'Full-time',
        period: 'Jun 2024 – Jun 2025',
        points: [
          'Architected and built TGP Nucleus, an end-to-end production and inventory ERP (React, FastAPI, PostgreSQL), used daily by 30–50 employees and saving 3–4 hours of manual effort per shift.',
          'Designed a 64-table PostgreSQL schema and 200+ REST endpoints covering raw-material inward, mixing, film production, cutting and sealing, inventory and dispatch, with stock reconciliation at a 0% error margin.',
          'Built mass-balance tracking and approval workflows that reduced raw-material wastage by 30%, resolved 70%+ of material discrepancies and made every batch traceable to its order, machine and operator.',
        ],
      },
    ],
  },
  {
    org: 'Qkrishi Quantum',
    location: 'New Delhi, India',
    period: 'Jun 2025 – Oct 2026',
    roles: [
      {
        role: 'Research Software Engineer',
        type: 'Full-time',
        period: 'Jun 2025 – Oct 2026',
        points: [
          'Designed and deployed a quantum-optimized portfolio construction system in production at Axis Bank, achieving 54.1% returns versus 36.4% for the bank’s existing algorithm.',
          'Built a quantum-enhanced fraud detection system deployed in production at Axis Bank, reaching 100% recall.',
          'Led the AI engineering vertical: built a multi-agent RAG pipeline for portfolio rebalancing (web intelligence, news classification, decision support) integrated with the QUBO optimizer.',
          'Led the architecture of Quark-QOS, a hardware-agnostic quantum runtime: unified intermediate representation, runtime scheduler and backend abstraction layer.',
          'Architected a 15+ module enterprise project-management platform (React, FastAPI, PostgreSQL, Docker) with employee management, project tracking, inventory and role-based access, in production at a 20-person organization scaling to 50+.',
        ],
      },
    ],
  },
];

export const talks = [
  {
    title: 'Quantum Similarity–Guided Supply Chain Optimization using Ising Machines',
    detail: 'Invited talk with Mr. L. Venkata Subramaniam on QUBO-based supply chain optimization and quantum annealing.',
    link: 'https://www.youtube.com/live/kALx-YyFjyk?si=CmVZvvsbY9S94ps5',
    linkLabel: 'Watch the talk',
  },

];

export const awards = [
  { title: 'Runner-Up (2nd Place), GIQ Q-volution Hackathon', year: '2026', detail: 'Team Quantum Pulse: hardware-aware QAOA for energy grid optimization.' },
  { title: 'Top 3 Finalist Team, Global Quantum + AI Challenge (Volkswagen Group track)', year: '2026', detail: 'The Quantum Insider, Team Quantum Pulse.' },
];