import type {
  DemoUser,
  DepthLevel,
  FounderIdea,
  IdeaTask,
  ProjectListing,
  StandupEntry,
  TeamApplication,
  ThemeId,
  WaitlistEntry,
} from '../types/atlas';

const KEYS = {
  completed: 'fd_atlas_completed_v1',
  sprint: 'fd_sprint_days_v1',
  compliance: 'fd_ig_checks_v1',
  theme: 'fd_atlas_theme_v2',
  depth: 'fd_atlas_depth_v1',
  waitlist: 'fd_atlas_waitlist_v1',
  demoUser: 'fd_demo_user_v1',
  skippedPillars: 'fd_skipped_pillars_v1',
  founderLessons: 'fd_founder_lessons_v1',
  founderIdea: 'fd_founder_idea_v1',
  standups: 'fd_standups_v1',
  ideaTasks: 'fd_idea_tasks_v1',
  projectListings: 'fd_project_listings_v1',
  teamApplications: 'fd_team_applications_v1',
  studySeconds: 'fd_study_seconds_v1',
  lessonDoneDates: 'fd_lesson_done_dates_v1',
} as const;

const VALID_THEMES: ReadonlySet<ThemeId> = new Set([
  'lime-slate',
  'paper-ink',
  'glacier-cobalt',
  'obsidian-lime',
  'midnight-blueprint',
  'espresso-amber',
]);

export interface StorageResult<T> {
  value: T;
  corrupted: boolean;
}

function readJson<T>(key: string, fallback: T): StorageResult<T> {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return { value: fallback, corrupted: false };
    return { value: JSON.parse(raw) as T, corrupted: false };
  } catch {
    return { value: fallback, corrupted: true };
  }
}

function writeJson<T>(key: string, value: T): boolean {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function readStringArray(key: string): StorageResult<string[]> {
  const res = readJson<unknown>(key, []);
  if (!Array.isArray(res.value)) return { value: [], corrupted: true };
  return { value: res.value.filter((v): v is string => typeof v === 'string'), corrupted: res.corrupted };
}

export const loadCompleted = () => readStringArray(KEYS.completed);
export const saveCompleted = (ids: string[]) => writeJson(KEYS.completed, Array.from(new Set(ids)));

export const loadSprintDays = () => readStringArray(KEYS.sprint);
export const saveSprintDays = (ids: string[]) => writeJson(KEYS.sprint, Array.from(new Set(ids)));

export const loadComplianceChecks = () => readStringArray(KEYS.compliance);
export const saveComplianceChecks = (ids: string[]) => writeJson(KEYS.compliance, Array.from(new Set(ids)));

export function loadTheme(): ThemeId {
  try {
    const saved = window.localStorage.getItem(KEYS.theme) as ThemeId | null;
    if (saved && VALID_THEMES.has(saved)) return saved;
    return 'lime-slate';
  } catch {
    return 'lime-slate';
  }
}

export function saveTheme(theme: ThemeId): void {
  try {
    window.localStorage.setItem(KEYS.theme, theme);
  } catch {
    // Non-fatal
  }
}

export function loadDepth(): DepthLevel {
  try {
    const saved = window.localStorage.getItem(KEYS.depth);
    if (saved === 'explorer' || saved === 'builder' || saved === 'engineer') return saved;
    return 'builder';
  } catch {
    return 'builder';
  }
}

export function saveDepth(depth: DepthLevel): void {
  try {
    window.localStorage.setItem(KEYS.depth, depth);
  } catch {
    // Non-fatal
  }
}

export function loadWaitlist(): StorageResult<WaitlistEntry[]> {
  const res = readJson<unknown>(KEYS.waitlist, []);
  if (!Array.isArray(res.value)) return { value: [], corrupted: true };
  return { value: res.value as WaitlistEntry[], corrupted: res.corrupted };
}

export function appendWaitlist(entry: WaitlistEntry): { ok: boolean; entries: WaitlistEntry[] } {
  const existing = loadWaitlist().value;
  const deduped = existing.filter((item) => item.email.toLowerCase() !== entry.email.toLowerCase());
  const next = [entry, ...deduped];
  return { ok: writeJson(KEYS.waitlist, next), entries: next };
}

export function loadDemoUser(): DemoUser | null {
  const res = readJson<DemoUser | null>(KEYS.demoUser, null);
  if (!res.value || typeof res.value.email !== 'string') return null;
  return res.value;
}

export function saveDemoUser(user: DemoUser | null): boolean {
  try {
    if (!user) {
      window.localStorage.removeItem(KEYS.demoUser);
      return true;
    }
    return writeJson(KEYS.demoUser, user);
  } catch {
    return false;
  }
}

export const loadSkippedPillars = () => readStringArray(KEYS.skippedPillars);
export const saveSkippedPillars = (ids: string[]) => writeJson(KEYS.skippedPillars, Array.from(new Set(ids)));

export const loadFounderLessonsDone = () => readStringArray(KEYS.founderLessons);
export const saveFounderLessonsDone = (ids: string[]) => writeJson(KEYS.founderLessons, Array.from(new Set(ids)));

export function loadFounderIdea(): FounderIdea | null {
  const res = readJson<FounderIdea | null>(KEYS.founderIdea, null);
  if (!res.value || typeof res.value.name !== 'string') return null;
  return res.value;
}
export const saveFounderIdea = (idea: FounderIdea) => writeJson(KEYS.founderIdea, idea);

export function loadStandups(): StandupEntry[] {
  const res = readJson<unknown>(KEYS.standups, []);
  return Array.isArray(res.value) ? (res.value as StandupEntry[]) : [];
}
export const saveStandups = (entries: StandupEntry[]) => writeJson(KEYS.standups, entries);

export function loadIdeaTasks(): IdeaTask[] {
  const res = readJson<unknown>(KEYS.ideaTasks, []);
  return Array.isArray(res.value) ? (res.value as IdeaTask[]) : [];
}
export const saveIdeaTasks = (tasks: IdeaTask[]) => writeJson(KEYS.ideaTasks, tasks);

export function loadCustomListings(): ProjectListing[] {
  const res = readJson<unknown>(KEYS.projectListings, []);
  return Array.isArray(res.value) ? (res.value as ProjectListing[]) : [];
}
export const saveCustomListings = (items: ProjectListing[]) => writeJson(KEYS.projectListings, items);

export function loadTeamApplications(): TeamApplication[] {
  const res = readJson<unknown>(KEYS.teamApplications, []);
  return Array.isArray(res.value) ? (res.value as TeamApplication[]) : [];
}
export const saveTeamApplications = (apps: TeamApplication[]) => writeJson(KEYS.teamApplications, apps);

export function loadStudySeconds(): Record<string, number> {
  const res = readJson<unknown>(KEYS.studySeconds, {});
  if (!res.value || typeof res.value !== 'object' || Array.isArray(res.value)) return {};
  const out: Record<string, number> = {};
  for (const [k, v] of Object.entries(res.value as Record<string, unknown>)) {
    if (typeof v === 'number' && Number.isFinite(v) && v >= 0) out[k] = Math.floor(v);
  }
  return out;
}
export const saveStudySeconds = (map: Record<string, number>) => writeJson(KEYS.studySeconds, map);

export function loadLessonDoneDates(): Record<string, string> {
  const res = readJson<unknown>(KEYS.lessonDoneDates, {});
  if (!res.value || typeof res.value !== 'object' || Array.isArray(res.value)) return {};
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(res.value as Record<string, unknown>)) {
    if (typeof v === 'string') out[k] = v;
  }
  return out;
}
export const saveLessonDoneDates = (map: Record<string, string>) => writeJson(KEYS.lessonDoneDates, map);
