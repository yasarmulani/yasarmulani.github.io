// ─────────────────────────────────────────────────────────────
//  Publications & preprints. Each one gets a page at
//  /publications/<slug> with its abstract and paper buttons.
//
//  The abstracts below are short summaries written for this site.
//  You can paste the official arXiv abstract in their place.
// ─────────────────────────────────────────────────────────────

export const ME = 'Yasar Mulani';

export const publications = [
  {
    slug: 'finite-depth-accessibility-qaoa',
    short: 'Finite-Depth Accessibility in Constrained QAOA', // browser-tab title
    title: 'Beyond Feasibility: Finite-Depth Accessibility in Constrained QAOA',
    authors: ['Rushikesh Ubale', 'Gregory T. Byrd', 'Yasar Mulani', 'Sangram Deshpande'],
    venue: 'arXiv preprint arXiv:2610.00736',
    tag: "arXiv'26",
    year: 2026,
    date: 'September 2026',
    image: '/images/publications/finite-depth-accessibility-qaoa.png',
    links: {
      paper: 'https://arxiv.org/abs/2610.00736',
      pdf: 'https://arxiv.org/pdf/2610.00736',
      code: '',
    },
    abstract: [
      'Constraint-preserving mixers keep QAOA inside the feasible subspace, but feasibility and global mixer connectivity do not determine which feasible solutions a particular shallow circuit can actually reach. We study the circuit as it is executed — from a given feasible initial state, at finite depth, under a finite schedule of mixer interactions — and define its finite-depth accessible set R_p(M, x₀), proving that the computational-basis support of the ideal QAOA circuit lies within it.',
      'This gives a parameter-independent objective ceiling f_R* and a normalized reachable-quality measure Q_R, which separates how much feasible volume is accessible from how good the objective is inside it. Using resource-matched block-local XY mixer schedules on constrained portfolio optimization and synthetic block-constrained quadratic problems, we find that across 207 favorable-tail CVaR-QAOA configurations Q_R is the structural diagnostic most associated with realized shallow-QAOA performance (Pearson 0.70, Spearman 0.81), robust to initialization, portfolio size and objective family. A compilation study shows phase-separator routing dominates two-qubit cost for dense portfolio Hamiltonians, while mixer schedules of similar cost can differ sharply in accessible quality.',
    ],
    bibtex: `@article{ubale2026beyond,
  title   = {Beyond Feasibility: Finite-Depth Accessibility in Constrained QAOA},
  author  = {Ubale, Rushikesh and Byrd, Gregory T. and Mulani, Yasar and Deshpande, Sangram},
  journal = {arXiv preprint arXiv:2610.00736},
  year    = {2026}
}`,
  },
  {
    slug: 'quantum-similarity-qubo-supply-chain',
    short: 'Quantum Similarity-Driven QUBO for Supply Chains', // browser-tab title
    title:
      'Quantum Similarity-Driven QUBO Framework for Multi-Period Supply Chain Allocation using Time-Multiplexed Coherent Ising Machines and Simulated Quantum Annealing',
    authors: [
      'Rushikesh Ubale',
      'Yasar Mulani',
      'Abhay Suresh',
      'Gregory Byrd',
      'Sangram Deshpande',
      'B. R. Nikilesh',
      'Sanya Nanda',
    ],
    venue: 'arXiv preprint arXiv:2510.21544',
    tag: "arXiv'25",
    year: 2025,
    date: 'October 2025',
    image: '/images/publications/quantum-similarity-qubo-supply-chain.png',
    links: {
      paper: 'https://arxiv.org/abs/2510.21544',
      pdf: 'https://arxiv.org/pdf/2510.21544',
      code: '',
      video: 'https://www.youtube.com/live/kALx-YyFjyk?si=CmVZvvsbY9S94ps5',
    },
    abstract: [
      'Multi-period SKU allocation is an NP-hard combinatorial problem that has to balance profitability, feasibility and diversity, and earlier QUBO studies often simplify it or drop real operational constraints. We propose a hybrid QUBO framework with three parts: a quantum-derived similarity kernel built from a variational RX embedding that penalizes redundant SKU choices, exact per-period capacity enforcement through slack-bit encoding, and execution on a time-multiplexed Coherent Ising Machine (CIM), benchmarked against simulated quantum annealing and classical optimizers.',
      'The resulting model has about 4,100 variables and more than a million quadratic terms, combining profit, risk and capacity in a single formulation. On 500 SKUs over eight periods, the CIM selects 288 distinct SKUs (about 60% of the catalog), allocates 226,813 units and yields $12.75M profit with zero capacity violations, showing that hybrid quantum-classical QUBO methods can deliver feasible, profitable allocations at industrial scale.',
    ],
    bibtex: `@article{ubale2025quantum,
  title   = {Quantum Similarity-Driven QUBO Framework for Multi-Period Supply Chain Allocation using Time-Multiplexed Coherent Ising Machines and Simulated Quantum Annealing},
  author  = {Ubale, Rushikesh and Mulani, Yasar and Suresh, Abhay and Byrd, Gregory and Deshpande, Sangram and Nikilesh, B. R. and Nanda, Sanya},
  journal = {arXiv preprint arXiv:2510.21544},
  year    = {2025}
}`,
  },
];

export const getPublication = (slug) => publications.find((p) => p.slug === slug);
