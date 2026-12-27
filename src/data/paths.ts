import type { NodeStatus } from '../types/atlas.ts';

export interface LearningPath {
  id: string;
  title: string;
  shortTitle: string;
  goalLabel: 'Get a developer job' | 'Build a product' | 'Grow a business' | 'Specialist track';
  domain: 'Technology' | 'Business' | 'Cross-Domain';
  status: NodeStatus;
  summary: string;
  whyOrder: string;
  /** Strictly real Atlas node IDs in exact recommended reading order. */
  nodeIds: string[];
  extraLinks?: { label: string; target: { view: 'languages'; tab: 'languages' } | { view: 'workflows'; wfId: string } | { view: 'sprint'; tab: 'sprint' } | { view: 'labs'; labId: 'dsa-patterns' | 'system-evolution' | 'kubernetes' | 'ai-attention' | 'growth-funnel' } }[];
}

export const LEARNING_PATHS: LearningPath[] = [
  {
    id: 'java-dsa-job',
    title: 'Java, CS Internals & DSA (SDE-1 Path)',
    shortTitle: 'Java + DSA',
    goalLabel: 'Get a developer job',
    domain: 'Technology',
    status: 'Draft',
    summary: 'Memory layout, Java fundamentals & OOP, core data structures, and the 16 problem-solving patterns.',
    whyOrder: 'Understanding Stack vs. Heap and CPU cache locality first makes arrays, linked lists, HashMaps, and trees feel obvious instead of memorized.',
    nodeIds: [
      'cs-hardware-os',
      'cs-stack-vs-heap',
      'cs-cache-locality',
      'cs-datatypes-pillar',
      'cs-primitives-vs-money',
      'cs-ieee754-bits',
      'lang-java',
      'cs-java-oop-blueprint',
      'dsa-pillar',
      'dsa-array',
      'dsa-linked-list',
      'dsa-stack',
      'dsa-queue',
      'dsa-hashmap',
      'dsa-heap',
      'dsa-btree',
      'dsa-trie',
      'dsa-graphs',
      'dsa-union-find',
      'dsa-patterns-topic',
    ],
    extraLinks: [
      { label: 'Java Interactive Book (11 Ch)', target: { view: 'languages', tab: 'languages' } },
      { label: '30-Day SDE-1 Sprint', target: { view: 'sprint', tab: 'sprint' } },
      { label: '16 DSA Patterns Lab', target: { view: 'labs', labId: 'dsa-patterns' } },
    ],
  },
  {
    id: 'build-product',
    title: 'Full-Stack Web, DBs & System Design',
    shortTitle: 'Build a Product',
    goalLabel: 'Build a product',
    domain: 'Technology',
    status: 'Draft',
    summary: 'Git, networking, web & backend patterns, SQL/ACID, caching, queues, Docker, Kubernetes, and core security.',
    whyOrder: 'Ship locally with clean Git and SQL first; layer caching, queues, containers, and Zero Trust only as real traffic and risk demand them.',
    nodeIds: [
      'cs-git-github',
      'sys-networking',
      'school-apps-dbms',
      'sys-proxy-lb-gateway',
      'sys-caching',
      'sys-queues',
      'sys-rate-limiting',
      'sys-idempotency',
      'sys-scaling',
      'sys-cap-consensus',
      'sys-docker',
      'sys-kubernetes',
      'school-security',
    ],
    extraLinks: [
      { label: 'Scale Evolution Lab', target: { view: 'labs', labId: 'system-evolution' } },
      { label: 'All 22 Visual Workflows', target: { view: 'workflows', wfId: 'system-api' } },
      { label: 'Kubernetes Lab', target: { view: 'labs', labId: 'kubernetes' } },
    ],
  },
  {
    id: 'grow-business',
    title: 'Content, Distribution, Analytics & Revenue',
    shortTitle: 'Grow a Business',
    goalLabel: 'Grow a business',
    domain: 'Business',
    status: 'Draft',
    summary: 'Positioning, organic content & Reels, SEO/GEO, GA4 vs. Amplitude analytics, founder-led sales, unit economics, and launch ops.',
    whyOrder: 'Clarify who hurts (positioning) before making videos or ads, measure acquisition vs. retention cleanly, then systematize sales and cash runway.',
    nodeIds: [
      'school-design',
      'school-marketing',
      'mkt-positioning',
      'mkt-seo',
      'mkt-analytics-stack',
      'mkt-paid-ads',
      'mkt-lifecycle',
      'school-content',
      'school-sales',
      'school-strategy',
      'school-finance-legal',
      'school-program-mgmt',
    ],
    extraLinks: [
      { label: 'Growth Funnel Lab', target: { view: 'labs', labId: 'growth-funnel' } },
    ],
  },
  {
    id: 'data-ai-track',
    title: 'Data, Machine Learning, NLP & RAG Systems',
    shortTitle: 'Data & AI',
    goalLabel: 'Specialist track',
    domain: 'Technology',
    status: 'Draft',
    summary: 'Statistics fundamentals through neural nets, Transformers, retrieval-augmented generation (RAG), and evaluation discipline.',
    whyOrder: 'Ground AI engineering in data quality and evals before chaining prompts or deploying agents.',
    nodeIds: ['school-data-ai'],
    extraLinks: [
      { label: 'AI Attention & RAG Lab', target: { view: 'labs', labId: 'ai-attention' } },
    ],
  },
  {
    id: 'security-track',
    title: 'Cybersecurity & OWASP Top 10:2025',
    shortTitle: 'Security',
    goalLabel: 'Specialist track',
    domain: 'Technology',
    status: 'Draft',
    summary: 'Authentication vs. authorization, IDOR, SQLi/XSS defenses, TLS 1.3, and Zero Trust blast-radius design.',
    whyOrder: 'Start with identity and ownership checks—the highest-impact vulnerability class in real web apps.',
    nodeIds: ['school-security'],
  },
];

export const PATH_MAP: ReadonlyMap<string, LearningPath> = new Map(LEARNING_PATHS.map((p) => [p.id, p]));
