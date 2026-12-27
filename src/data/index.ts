import type { AtlasNode, School, VizId } from '../types/atlas.ts';
import { SCHOOLS, SCHOOL_MAP } from './schools.ts';
import { TECH_FOUNDATIONS_NODES } from './nodes/techFoundations.ts';
import { WEB_MOBILE_DESKTOP_NODES } from './nodes/webMobileDesktop.ts';
import { SYSDESIGN_SEC_NODES } from './nodes/sysDesignDevOpsSec.ts';
import { DATA_AI_NODES } from './nodes/dataAndAi.ts';
import { DESIGN_FOUNDER_NODES } from './nodes/designAndFounder.ts';
import { BATCH_ENRICHMENT_NODES } from './nodes/batchEnrichments.ts';
import {
  DATA_TYPES,
  DBMS_FAMILIES,
  DSA_PATTERNS,
  FRAMEWORKS,
  LANGUAGES,
} from './languagesAndStacks.ts';
import { PROMPT_RECIPES, PROMPT_CATEGORIES } from './prompts.ts';
import { ALL_WORKFLOWS } from './workflows.ts';
import { TOOL_COMPARISONS } from './comparisons.ts';

export const ALL_NODES: AtlasNode[] = [
  ...TECH_FOUNDATIONS_NODES,
  ...WEB_MOBILE_DESKTOP_NODES,
  ...SYSDESIGN_SEC_NODES,
  ...DATA_AI_NODES,
  ...DESIGN_FOUNDER_NODES,
  ...BATCH_ENRICHMENT_NODES,
];

export const NODE_MAP: ReadonlyMap<string, AtlasNode> = new Map(ALL_NODES.map((n) => [n.id, n]));

export interface LabMeta {
  id: VizId;
  title: string;
  shortTitle: string;
  group: 'Tech' | 'Data & AI' | 'Business & Ops';
  summary: string;
}

export const LAB_CATALOG: LabMeta[] = [
  { id: 'algo-player', title: 'Step-by-Step Algorithm Player (Binary Search, Sort, BFS)', shortTitle: 'Algorithm Player', group: 'Tech', summary: 'Play/pause/scrub animations with live synchronized pseudocode line highlighting.' },
  { id: 'memory-ds', title: 'RAM Memory: Array vs. Linked List vs. Stack/Queue/Hash', shortTitle: 'Memory & DS', group: 'Tech', summary: 'Live address grid showing contiguous math, pointer hops, cache locality, LIFO/FIFO, and hashing.' },
  { id: 'java-oop-compiler', title: 'Java OOP Blueprint (Restaurant) & Compiler Pipeline', shortTitle: 'Java OOP & AST', group: 'Tech', summary: 'Class → Heap instances + Lexer → Parser → AST → IR/Bytecode → CPU instructions.' },
  { id: 'git-branching', title: 'Git Commit DAG & Branch/Merge Visualizer', shortTitle: 'Git DAG Lab', group: 'Tech', summary: 'Commit, branch, and merge inside a live immutable snapshot graph.' },
  { id: 'ieee-754', title: 'IEEE-754 Bit Explorer & Integer Ranges', shortTitle: 'IEEE-754 Bits', group: 'Tech', summary: 'Click individual Sign/Exponent/Mantissa bits and compare int8..int64 ranges.' },
  { id: 'heap-btree', title: 'Binary Heap (Array-Backed Tree) & B+ Tree Index', shortTitle: 'Heap & B+ Tree', group: 'Tech', summary: 'Watch sift-up/sift-down sync tree & flat array, plus why DBs pick B+ Trees over table scans.' },
  { id: 'dsa-patterns', title: 'All 16 DSA Patterns + Live Sliding Window Stepper', shortTitle: '16 DSA Patterns', group: 'Tech', summary: 'Pattern triggers, templates, pitfalls, and interactive window execution on real arrays.' },
  { id: 'data-types', title: 'Data Types & Scenario Picker (incl. Float Money Trap)', shortTitle: 'Data Types', group: 'Tech', summary: 'Byte sizes, Big-O table, scenario recommender, and live IEEE-754 rounding proof.' },
  { id: 'sql-pipeline', title: 'SQL Query Execution Pipeline & Join Planner', shortTitle: 'SQL Pipeline', group: 'Tech', summary: 'Parser → Rewriter → Planner → Executor → Buffer Pool & Hash/Nested/Merge joins.' },
  { id: 'system-evolution', title: 'Progressive Architecture (1 Server → Global K8s Scale)', shortTitle: 'Scale Evolution', group: 'Tech', summary: 'ByteByteGo-style 6-stage evolution revealing the bottleneck that forces each layer.' },
  { id: 'runtime-compare', title: 'Java vs. C++ vs. Rust vs. Go vs. Python/JS Runtimes', shortTitle: 'Runtimes', group: 'Tech', summary: 'Side-by-side compiler, memory reclamation, concurrency, and latency/footprint charts.' },
  { id: 'web-rendering', title: 'Web Rendering Waterfall (CSR / SSR / SSG / ISR)', shortTitle: 'Web Rendering', group: 'Tech', summary: 'Visual TTFB, FCP, hydration, and SEO comparison across React, Next.js, Vue, and Laravel.' },
  { id: 'kubernetes', title: 'Kubernetes Cluster & Self-Healing Simulator', shortTitle: 'Kubernetes', group: 'Tech', summary: 'Scale replicas, trigger traffic spikes (HPA), and kill worker nodes to watch Pod failover.' },
  { id: 'kubectl-sim', title: 'Simulated kubectl Terminal (K8wiz Style)', shortTitle: 'kubectl Terminal', group: 'Tech', summary: 'Run get pods, describe, logs, and scale commands in a simulated cluster.' },
  { id: 'system-scaling', title: 'System Design Scaling, Latency Pie & CAP Theorem', shortTitle: 'System Scaling', group: 'Tech', summary: 'Toggle CDN, cache, replicas, queues, and read replicas under 100→100k QPS load.' },
  { id: 'dbms-acid', title: 'DBMS Selector, Execution Plan & ACID Isolation', shortTitle: 'DBMS & ACID', group: 'Tech', summary: 'Compare all 7 DB families, query I/O cost, and transaction isolation anomalies.' },
  { id: 'security-auth', title: 'OWASP Attack/Defense (SQLi, XSS) & TLS 1.3 Handshake', shortTitle: 'Security & TLS', group: 'Tech', summary: 'Toggle vulnerable vs. defended queries and step through encrypted key exchange.' },
  { id: 'idor-zerotrust', title: 'IDOR Ownership Sandbox & Zero Trust Blast Radius', shortTitle: 'IDOR & Zero Trust', group: 'Tech', summary: 'OWASP Top 10:2025 object ownership check + perimeter vs. Zero Trust simulator.' },
  { id: 'ai-attention', title: 'AI → ML → DL → NLP Hierarchy, Attention & RAG Cost Pie', shortTitle: 'AI & Attention', group: 'Data & AI', summary: 'Click sentence tokens to light up self-attention weights and inspect RAG latency/cost.' },
  { id: 'unit-economics', title: 'Startup Unit Economics, Runway & Cap-Table Dilution Pie', shortTitle: 'Unit Econ & Cap', group: 'Business & Ops', summary: 'Model LTV:CAC, payback, gross margin, burn, and Seed→Series A equity dilution.' },
  { id: 'double-entry', title: 'Double-Entry Ledger & 3-Statement Simulator', shortTitle: 'Double-Entry', group: 'Business & Ops', summary: 'Record sales, payroll, assets, and loans keeping Assets = Liabilities + Equity.' },
  { id: 'program-raid', title: 'Program Management: Critical Path DAG & RAID Log', shortTitle: 'Program RAID', group: 'Business & Ops', summary: 'Delay any upstream dependency and watch launch date slip across the critical path.' },
  { id: 'growth-funnel', title: 'Growth Funnel & 30-Second Reel Retention Curve', shortTitle: 'Funnel & Reels', group: 'Business & Ops', summary: 'Adjust hook strength and conversion steps to model compounding revenue & watch time.' },
];

export function getNodeById(id: string | null): AtlasNode | undefined {
  if (!id) return undefined;
  return NODE_MAP.get(id);
}

export function getSchoolById(id: string): School | undefined {
  return SCHOOL_MAP.get(id);
}

export function getBreadcrumbs(nodeId: string): AtlasNode[] {
  const trail: AtlasNode[] = [];
  const seen = new Set<string>();
  let curr = NODE_MAP.get(nodeId);
  while (curr && !seen.has(curr.id)) {
    seen.add(curr.id);
    trail.unshift(curr);
    curr = curr.parentId ? NODE_MAP.get(curr.parentId) : undefined;
  }
  return trail;
}

export function getSubtreeNodeIds(rootId: string): string[] {
  const out: string[] = [];
  const seen = new Set<string>();
  const stack = [rootId];
  while (stack.length > 0) {
    const id = stack.pop()!;
    if (seen.has(id)) continue;
    seen.add(id);
    const node = NODE_MAP.get(id);
    if (!node) continue;
    out.push(id);
    for (let i = node.children.length - 1; i >= 0; i--) {
      stack.push(node.children[i]);
    }
  }
  return out;
}

export function getSchoolStats(schoolId: string, completedSet: ReadonlySet<string>): { total: number; done: number } {
  const nodes = ALL_NODES.filter((n) => n.schoolId === schoolId);
  const done = nodes.filter((n) => completedSet.has(n.id)).length;
  return { total: nodes.length, done };
}

export interface OrderedNodeItem {
  node: AtlasNode;
  depth: number;
}

/** Pre-order DFS traversal of a school's full curriculum tree so every chapter is clickable & ordered. */
export function getOrderedSchoolNodes(schoolId: string): OrderedNodeItem[] {
  const school = SCHOOL_MAP.get(schoolId);
  if (!school) return [];
  const out: OrderedNodeItem[] = [];
  const seen = new Set<string>();
  const visit = (id: string, depth: number) => {
    if (seen.has(id)) return;
    const node = NODE_MAP.get(id);
    if (!node || node.schoolId !== schoolId) return;
    seen.add(id);
    out.push({ node, depth });
    for (const childId of node.children) {
      visit(childId, depth + 1);
    }
  };
  visit(school.rootNodeId, 0);
  // Safety net: append any school node not reachable via children pointers
  for (const node of ALL_NODES) {
    if (node.schoolId === schoolId && !seen.has(node.id)) {
      seen.add(node.id);
      out.push({ node, depth: 1 });
    }
  }
  return out;
}

/** All 129 nodes across all 14 schools in sequential reading order for Prev/Next navigation. */
export function getAllOrderedNodes(): AtlasNode[] {
  return SCHOOLS.flatMap((s) => getOrderedSchoolNodes(s.id).map((item) => item.node));
}

export interface SearchHit {
  id: string;
  title: string;
  kind: 'Workflow' | 'Comparison' | 'Node' | 'Lab' | 'Language' | 'Framework' | 'DSA Pattern' | 'Prompt';
  subtitle: string;
  target:
    | { view: 'workflows'; wfId: string }
    | { view: 'atlas'; nodeId: string }
    | { view: 'labs'; labId: VizId }
    | { view: 'languages'; tab: 'languages' | 'frameworks' }
    | { view: 'prompts'; category: 'All' };
}

export function searchAtlas(query: string, limit = 16): SearchHit[] {
  const q = query.trim().toLowerCase();
  const hits: SearchHit[] = [];

  for (const cmp of TOOL_COMPARISONS) {
    const hay = `${cmp.shortTitle} ${cmp.question} ${cmp.headline} ${cmp.optionAName} ${cmp.optionBName} ${cmp.category}`.toLowerCase();
    if (q && hay.includes(q)) {
      hits.push({
        id: `cmp:${cmp.id}`,
        title: cmp.shortTitle,
        kind: 'Comparison',
        subtitle: cmp.question,
        target: cmp.id === 'ga4-vs-amplitude' ? { view: 'atlas', nodeId: 'mkt-analytics-stack' } : { view: 'workflows', wfId: 'system-api' },
      });
    }
  }

  for (const wf of ALL_WORKFLOWS) {
    const hay = `${wf.title} ${wf.shortTitle} ${wf.category} ${wf.description}`.toLowerCase();
    if (!q || hay.includes(q)) {
      hits.push({
        id: `wf:${wf.id}`,
        title: wf.shortTitle,
        kind: 'Workflow',
        subtitle: `${wf.category} · ${wf.scenarios.length} scenario${wf.scenarios.length === 1 ? '' : 's'}`,
        target: { view: 'workflows', wfId: wf.id },
      });
    }
  }

  for (const node of ALL_NODES) {
    const school = SCHOOL_MAP.get(node.schoolId);
    const hay = `${node.title} ${node.summary} ${node.tags.join(' ')} ${school?.shortTitle ?? ''}`.toLowerCase();
    if (!q || hay.includes(q)) {
      hits.push({
        id: `node:${node.id}`,
        title: node.title,
        kind: 'Node',
        subtitle: `${school?.shortTitle ?? 'Atlas'} · ${node.tier}`,
        target: { view: 'atlas', nodeId: node.id },
      });
    }
  }

  for (const lab of LAB_CATALOG) {
    const hay = `${lab.title} ${lab.summary} ${lab.group}`.toLowerCase();
    if (!q || hay.includes(q)) {
      hits.push({
        id: `lab:${lab.id}`,
        title: lab.shortTitle,
        kind: 'Lab',
        subtitle: lab.summary,
        target: { view: 'labs', labId: lab.id },
      });
    }
  }

  for (const lang of LANGUAGES) {
    const hay = `${lang.name} ${lang.category} ${lang.whyItExists} ${lang.bestFor.join(' ')}`.toLowerCase();
    if (q && hay.includes(q)) {
      hits.push({
        id: `lang:${lang.id}`,
        title: lang.name,
        kind: 'Language',
        subtitle: `${lang.category} · ${lang.execution}`,
        target: lang.nodeId
          ? { view: 'atlas', nodeId: lang.nodeId }
          : { view: 'languages', tab: 'languages' },
      });
    }
  }

  for (const fw of FRAMEWORKS) {
    const hay = `${fw.name} ${fw.language} ${fw.layer} ${fw.whyItExists}`.toLowerCase();
    if (q && hay.includes(q)) {
      hits.push({
        id: `fw:${fw.id}`,
        title: fw.name,
        kind: 'Framework',
        subtitle: `${fw.layer} · ${fw.language}`,
        target: fw.nodeId
          ? { view: 'atlas', nodeId: fw.nodeId }
          : { view: 'languages', tab: 'frameworks' },
      });
    }
  }

  for (const pat of DSA_PATTERNS) {
    const hay = `${pat.name} ${pat.trigger} ${pat.canonicalProblems.join(' ')}`.toLowerCase();
    if (q && hay.includes(q)) {
      hits.push({
        id: `pat:${pat.id}`,
        title: pat.name,
        kind: 'DSA Pattern',
        subtitle: `${pat.timeComplexity} · ${pat.trigger.slice(0, 60)}`,
        target: { view: 'labs', labId: 'dsa-patterns' },
      });
    }
  }

  for (const p of PROMPT_RECIPES) {
    const hay = `${p.title} ${p.category} ${p.summary}`.toLowerCase();
    if (q && hay.includes(q)) {
      hits.push({
        id: `prompt:${p.id}`,
        title: p.title,
        kind: 'Prompt',
        subtitle: `${p.category} · ${p.targetTool}`,
        target: { view: 'prompts', category: 'All' },
      });
    }
  }

  if (!q) {
    return [
      ...hits.filter((h) => h.kind === 'Workflow').slice(0, 4),
      ...hits.filter((h) => h.kind === 'Lab').slice(0, 4),
      ...hits.filter((h) => h.kind === 'Node' && NODE_MAP.get(h.id.slice(5))?.tier === 'school').slice(0, 5),
    ];
  }

  return hits.slice(0, limit);
}

export const ATLAS_COUNTS = {
  schools: SCHOOLS.length,
  nodes: ALL_NODES.length,
  labs: LAB_CATALOG.length,
  languages: LANGUAGES.length,
  frameworks: FRAMEWORKS.length,
  dsaPatterns: DSA_PATTERNS.length,
  dataTypes: DATA_TYPES.length,
  dbmsFamilies: DBMS_FAMILIES.length,
  prompts: PROMPT_RECIPES.length,
  workflows: ALL_WORKFLOWS.length,
};

export {
  SCHOOLS,
  LANGUAGES,
  FRAMEWORKS,
  DSA_PATTERNS,
  DATA_TYPES,
  DBMS_FAMILIES,
  PROMPT_RECIPES,
  PROMPT_CATEGORIES,
};
