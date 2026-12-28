export type ThemeId =
  | 'lime-slate'
  | 'paper-ink'
  | 'glacier-cobalt'
  | 'obsidian-lime'
  | 'midnight-blueprint'
  | 'espresso-amber';

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  mode: 'light' | 'dark';
  swatches: [string, string, string];
  note: string;
}

export const THEMES: ThemeMeta[] = [
  { id: 'lime-slate', name: 'Lime & Slate', mode: 'light', swatches: ['#18191B', '#D2F05D', '#B9ADF0'], note: 'High-contrast bento studio' },
  { id: 'paper-ink', name: 'Paper & Ink', mode: 'light', swatches: ['#1F1C18', '#D96B43', '#8CB296'], note: 'Warm archival reading' },
  { id: 'glacier-cobalt', name: 'Glacier Cobalt', mode: 'light', swatches: ['#111A2C', '#3B82F6', '#34D399'], note: 'Crisp academic lab' },
  { id: 'obsidian-lime', name: 'Obsidian Lime', mode: 'dark', swatches: ['#0F1012', '#D4F25F', '#BCB0F5'], note: 'Night bento studio' },
  { id: 'midnight-blueprint', name: 'Midnight Blueprint', mode: 'dark', swatches: ['#0B1220', '#38BDF8', '#A5B4FC'], note: 'Systems architect dark' },
  { id: 'espresso-amber', name: 'Espresso Amber', mode: 'dark', swatches: ['#141210', '#F0B84D', '#8FC49A'], note: 'Low-glare warm focus' },
];

export type DepthLevel = 'explorer' | 'builder' | 'engineer';

export type SchoolGroup = 'Core Tech' | 'Data & AI' | 'Design & Media' | 'Business & Ops';

export type NodeTier = 'school' | 'pillar' | 'topic' | 'subtopic' | 'endpoint';
export type NodeStatus = 'Planned' | 'Draft' | 'Reviewed';

export type VizId =
  | 'algo-player'
  | 'memory-ds'
  | 'java-oop-compiler'
  | 'git-branching'
  | 'ieee-754'
  | 'heap-btree'
  | 'dsa-patterns'
  | 'data-types'
  | 'sql-pipeline'
  | 'system-evolution'
  | 'kubernetes'
  | 'kubectl-sim'
  | 'system-scaling'
  | 'dbms-acid'
  | 'runtime-compare'
  | 'idor-zerotrust'
  | 'ai-attention'
  | 'web-rendering'
  | 'security-auth'
  | 'unit-economics'
  | 'double-entry'
  | 'program-raid'
  | 'growth-funnel';

export interface CodeSample {
  language: string;
  label: string;
  snippet: string;
}

export interface WalkthroughStep {
  title: string;
  detail: string;
  visualCue?: string;
}

export interface DeepQa {
  question: string;
  answer: string;
}

export interface DeepLesson {
  walkthrough: WalkthroughStep[];
  realWorldCase: {
    system: string;
    howItUsesIt: string;
  };
  misconceptions: string[];
  multiLangCode: CodeSample[];
  qa: DeepQa[];
}

export interface PromptSpec {
  title: string;
  badPrompt: string;
  goodPrompt: string;
  whyItWorks: string[];
}

export interface ResourceLink {
  title: string;
  url: string;
  kind: 'Docs' | 'Spec' | 'Guide' | 'Paper' | 'Tool';
}

export interface ComparisonRow {
  dimension: string;
  left: string;
  right: string;
}

export interface ComparisonSpec {
  leftLabel: string;
  rightLabel: string;
  rows: ComparisonRow[];
}

export interface TradeOffs {
  strengths: string[];
  costs: string[];
  avoidWhen: string[];
}

export interface CourseSlot {
  label: string;
  status: 'planned' | 'demand-triggered' | 'partner-open';
  summary: string;
}

export interface School {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  group: SchoolGroup;
  rootNodeId: string;
  accentHex: string;
  tagline: string;
  heroQuestion: string;
}

export interface AtlasNode {
  id: string;
  schoolId: string;
  parentId: string | null;
  title: string;
  shortTitle?: string;
  tier: NodeTier;
  /** Only the owner may promote a node to 'Reviewed'. Defaults to 'Draft' for AI-generated entries. */
  status?: NodeStatus;
  lastReviewed?: string;
  summary: string;
  whyItExists: string;
  beforeItBroke: string;
  explorerNote: string;
  engineerNote: string;
  complexity?: string;
  estMinutes?: number;
  tags: string[];
  children: string[];
  prerequisites: string[];
  relatedIds: string[];
  vizId?: VizId;
  tradeOffs?: TradeOffs;
  comparison?: ComparisonSpec;
  codeSample?: CodeSample;
  prompt?: PromptSpec;
  resources: ResourceLink[];
  miniProject?: string;
  courseSlot?: CourseSlot;
}

export interface LanguageSpec {
  id: string;
  name: string;
  year: number;
  tier: 1 | 2 | 3;
  category:
    | 'Systems'
    | 'Backend & Cloud'
    | 'Web & Scripting'
    | 'Mobile & Desktop'
    | 'Data & Math'
    | 'Functional & Historic';
  creator: string;
  typing: string;
  execution: string;
  memoryModel: string;
  concurrency: string;
  influencedBy: string[];
  whyItExists: string;
  bestFor: string[];
  avoidFor: string[];
  helloSnippet: string;
  aiPrompt: string;
  nodeId?: string;
}

export interface FrameworkSpec {
  id: string;
  name: string;
  language: string;
  layer: 'Frontend' | 'Full-Stack Web' | 'Backend' | 'Mobile' | 'Desktop' | 'Infra & Ops' | 'Data & AI';
  whyItExists: string;
  idealFor: string;
  tradeOff: string;
  aiPrompt: string;
  officialUrl: string;
  nodeId?: string;
}

export interface DSAPattern {
  id: string;
  name: string;
  trigger: string;
  idea: string;
  timeComplexity: string;
  spaceComplexity: string;
  canonicalProblems: string[];
  templateCode: string;
  templateLang: string;
  pitfall: string;
}

export interface DataTypeSpec {
  id: string;
  name: string;
  kind: 'Primitive' | 'Collection' | 'Specialized';
  bytesOrOverhead: string;
  layout: string;
  lookupTime: string;
  insertTime: string;
  deleteTime: string;
  useWhen: string;
  avoidWhen: string;
  warning?: string;
}

export interface DbmsSpec {
  id: string;
  name: string;
  family: 'Relational' | 'Document' | 'Key-Value' | 'Wide-Column' | 'Graph' | 'Search' | 'Vector';
  examples: string[];
  storageModel: string;
  consistency: string;
  indexing: string;
  bestFor: string;
  avoidWhen: string;
  scaleProfile: string;
}

export interface PromptVariable {
  key: string;
  label: string;
  defaultValue: string;
}

export type PromptCategory =
  | 'Apps & Code'
  | 'UI & Effects'
  | 'System Design'
  | 'DSA & Debug'
  | 'Growth & Sales'
  | 'Reels & Video'
  | 'Ops & Strategy';

export type PreviewKind =
  | 'command-bar'
  | 'pricing-split'
  | 'kpi-strip'
  | 'architecture-flow'
  | 'mobile-card'
  | 'desktop-shell'
  | 'progress-ring'
  | 'raid-mini'
  | 'reel-hook'
  | 'skeleton-state'
  | 'memory-blocks'
  | 'data-table';

export interface PromptRecipe {
  id: string;
  title: string;
  category: PromptCategory;
  targetTool: string;
  summary: string;
  previewKind: PreviewKind;
  variables: PromptVariable[];
  template: string;
  badPrompt: string;
  annotations: { clause: string; reason: string }[];
  relatedNodeId?: string;
}

export interface DemoUser {
  name: string;
  email: string;
  track: string;
  loggedInAt: string;
}

export type RouteView =
  | { view: 'landing' }
  | { view: 'auth'; mode: 'login' | 'signup' }
  | { view: 'home' }
  | { view: 'learn' }
  | { view: 'idea' }
  | { view: 'teams' }
  | { view: 'path'; pathId: string }
  | { view: 'workflows'; wfId: string }
  | { view: 'atlas'; nodeId: string | null }
  | { view: 'labs'; labId: VizId }
  | { view: 'sprint'; tab: 'sprint' | 'dsa-table' | 'quiz' | 'glossary' | 'videos' }
  | { view: 'languages'; tab: 'languages' | 'lineage' | 'frameworks' | 'datatypes' | 'dbms' }
  | { view: 'prompts'; category: PromptCategory | 'All' }
  | { view: 'dispatches' }
  | { view: 'resources' }
  | { view: 'progress' }
  | { view: 'community' };

export interface WaitlistEntry {
  email: string;
  name: string;
  focus: string;
  goal: string;
  createdAt: string;
}

export type IdeaStage = 'Idea' | 'Validated' | 'Pilot / MVP' | 'First Customers' | 'Revenue';

export interface FounderIdea {
  name: string;
  businessType: string;
  oneLiner: string;
  problem: string;
  audience: string;
  mvp: string;
  revenueModel: string;
  stage: IdeaStage;
  startedAt: string;
  startedSummary: string;
  updatedAt: string;
}

export interface StandupEntry {
  id: string;
  date: string;
  didToday: string;
  nextStep: string;
  blocker: string;
  stageAfter: IdeaStage;
  confidence: 1 | 2 | 3 | 4 | 5;
  linkedLessons: string[];
}

export interface IdeaTask {
  id: string;
  title: string;
  status: 'todo' | 'doing' | 'done';
  createdAt: string;
}

export type CompModel =
  | 'Zero Budget / Equity'
  | 'Partner / Rev Share'
  | 'Equity + Payout'
  | 'Paid Payout';

export interface ProjectListing {
  id: string;
  title: string;
  businessType: string;
  stage: IdeaStage;
  budgetLabel: string;
  compModel: CompModel;
  rolesNeeded: string[];
  summary: string;
  phase1Qual: string;
  phase2Test: string;
  phase3Fit: string;
  ownerLabel: string;
  isIllustrative?: boolean;
  createdAt: string;
}

export interface TeamApplication {
  id: string;
  listingId: string;
  listingTitle: string;
  applicantName: string;
  roleApplied: string;
  qualNote: string;
  testResponse: string;
  fitNote: string;
  createdAt: string;
}
