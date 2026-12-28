import type { PromptCategory, RouteView, VizId } from '../types/atlas';

const VALID_VIZ_IDS: ReadonlySet<VizId> = new Set([
  'algo-player',
  'memory-ds',
  'java-oop-compiler',
  'git-branching',
  'ieee-754',
  'heap-btree',
  'dsa-patterns',
  'data-types',
  'sql-pipeline',
  'system-evolution',
  'kubernetes',
  'kubectl-sim',
  'system-scaling',
  'dbms-acid',
  'runtime-compare',
  'idor-zerotrust',
  'ai-attention',
  'web-rendering',
  'security-auth',
  'unit-economics',
  'double-entry',
  'program-raid',
  'growth-funnel',
]);

const VALID_LANG_TABS = new Set(['languages', 'lineage', 'frameworks', 'datatypes', 'dbms'] as const);
const VALID_SPRINT_TABS = new Set(['sprint', 'dsa-table', 'quiz', 'glossary', 'videos'] as const);

const VALID_PROMPT_CATS: ReadonlySet<string> = new Set([
  'All',
  'Apps & Code',
  'UI & Effects',
  'System Design',
  'DSA & Debug',
  'Growth & Sales',
  'Reels & Video',
  'Ops & Strategy',
]);

export function parseHash(rawHash: string): RouteView {
  const clean = rawHash.replace(/^#\/?/, '').trim();
  if (!clean) return { view: 'landing' };

  const [section, paramRaw] = clean.split('/');
  const param = paramRaw ? decodeURIComponent(paramRaw) : '';

  switch (section) {
    case 'landing':
      return { view: 'landing' };
    case 'auth':
      return { view: 'auth', mode: param === 'signup' ? 'signup' : 'login' };
    case 'overview':
    case 'home':
      return { view: 'home' };
    case 'learn':
      return { view: 'learn' };
    case 'idea':
      return { view: 'idea' };
    case 'teams':
      return { view: 'teams' };
    case 'path':
      return { view: 'path', pathId: param || 'java-dsa-job' };
    case 'workflows':
      return { view: 'workflows', wfId: param || 'system-api' };
    case 'atlas':
      return { view: 'atlas', nodeId: param || null };
    case 'labs':
      return {
        view: 'labs',
        labId: VALID_VIZ_IDS.has(param as VizId) ? (param as VizId) : 'algo-player',
      };
    case 'sprint': {
      const tab = VALID_SPRINT_TABS.has(param as never)
        ? (param as 'sprint' | 'dsa-table' | 'quiz' | 'glossary' | 'videos')
        : 'sprint';
      return { view: 'sprint', tab };
    }
    case 'languages': {
      const tab = VALID_LANG_TABS.has(param as never)
        ? (param as 'languages' | 'lineage' | 'frameworks' | 'datatypes' | 'dbms')
        : 'languages';
      return { view: 'languages', tab };
    }
    case 'prompts': {
      const category = VALID_PROMPT_CATS.has(param) ? (param as PromptCategory | 'All') : 'All';
      return { view: 'prompts', category };
    }
    case 'dispatches':
      return { view: 'dispatches' };
    case 'resources':
      return { view: 'resources' };
    case 'progress':
      return { view: 'progress' };
    case 'community':
      return { view: 'community' };
    default:
      return { view: 'landing' };
  }
}

export function buildHash(route: RouteView): string {
  switch (route.view) {
    case 'landing':
      return '#/';
    case 'auth':
      return `#/auth/${route.mode}`;
    case 'home':
      return '#/overview';
    case 'learn':
      return '#/learn';
    case 'idea':
      return '#/idea';
    case 'teams':
      return '#/teams';
    case 'path':
      return `#/path/${encodeURIComponent(route.pathId)}`;
    case 'workflows':
      return `#/workflows/${encodeURIComponent(route.wfId)}`;
    case 'atlas':
      return route.nodeId ? `#/atlas/${encodeURIComponent(route.nodeId)}` : '#/atlas';
    case 'labs':
      return `#/labs/${route.labId}`;
    case 'sprint':
      return `#/sprint/${route.tab}`;
    case 'languages':
      return `#/languages/${route.tab}`;
    case 'prompts':
      return route.category === 'All'
        ? '#/prompts'
        : `#/prompts/${encodeURIComponent(route.category)}`;
    case 'dispatches':
      return '#/dispatches';
    case 'resources':
      return '#/resources';
    case 'progress':
      return '#/progress';
    case 'community':
      return '#/community';
  }
}

export function navigate(route: RouteView): void {
  const next = buildHash(route);
  if (window.location.hash !== next) {
    window.location.hash = next;
  } else {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}
