import { ArrowRight, BarChart3, BookOpen, Lock } from 'lucide-react';
import type { DemoUser, FounderIdea, StandupEntry, TeamApplication } from '../types/atlas';
import {
  FOUNDER_LESSONS,
  FOUNDER_PILLARS,
  getLessonsByPillar,
  type FounderPillarId,
} from '../data/founderCurriculum';
import { navigate } from '../lib/router';

interface HomePageProps {
  demoUser: DemoUser | null;
  doneLessons: ReadonlySet<string>;
  skippedPillars: ReadonlySet<string>;
  onToggleSkipPillar: (id: FounderPillarId) => void;
  studySecondsByDay: Record<string, number>;
  lessonDoneDates: Record<string, string>;
  idea: FounderIdea | null;
  standups: StandupEntry[];
  customListingCount: number;
  applications: TeamApplication[];
  onOpenProgressMonitor: () => void;
}

function formatShortTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  if (m >= 60) return `${Math.floor(m / 60)}h ${m % 60}m`;
  if (m > 0) return `${m}m`;
  return `${seconds}s`;
}

/** Room 1: Clean learner-first Overview. Ideas and Teams are strictly optional and private by default. */
export function HomePage({
  demoUser,
  doneLessons,
  skippedPillars,
  onToggleSkipPillar,
  studySecondsByDay,
  lessonDoneDates,
  idea,
  standups,
  customListingCount,
  applications,
  onOpenProgressMonitor,
}: HomePageProps) {
  const activeLessons = FOUNDER_LESSONS.filter((l) => !skippedPillars.has(l.pillarId));
  const activeDone = activeLessons.filter((l) => doneLessons.has(l.id)).length;
  const activePct = activeLessons.length > 0 ? Math.round((activeDone / activeLessons.length) * 100) : 0;
  const nextLesson = activeLessons.find((l) => !doneLessons.has(l.id)) ?? activeLessons[0] ?? FOUNDER_LESSONS[0];

  const today = new Date().toISOString().slice(0, 10);
  const todaySecs = studySecondsByDay[today] ?? 0;

  const activeDaySet = new Set<string>();
  for (const [iso, secs] of Object.entries(studySecondsByDay)) {
    if (secs > 0) activeDaySet.add(iso);
  }
  for (const [id, iso] of Object.entries(lessonDoneDates)) {
    if (doneLessons.has(id)) activeDaySet.add(iso);
  }
  for (const s of standups) activeDaySet.add(s.date);

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <p className="eyebrow">Overview</p>
          <h1 className="display" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            Welcome back{demoUser?.name ? `, ${demoUser.name.split(' ')[0]}` : ''}
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            {demoUser?.track ?? 'Founder Foundation'}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onOpenProgressMonitor}>
            <BarChart3 size={14} /> Progress Monitor
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'learn' })}>
            <BookOpen size={14} /> Start Learning
          </button>
        </div>
      </header>

      {/* Real Learning Metrics */}
      <section className="stat-strip" style={{ marginBottom: 0 }} aria-label="Learning totals">
        <div className="stat-cell">
          <div className="stat-cell-label">Path Progress</div>
          <div className="stat-cell-val tabular">{activePct}%</div>
          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
            {activeDone} / {activeLessons.length} done
          </div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell-label">Time Today</div>
          <div className="stat-cell-val tabular">{formatShortTime(todaySecs)}</div>
          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>Active reading</div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell-label">Active Days</div>
          <div className="stat-cell-val tabular">{activeDaySet.size}</div>
          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>Total days logged</div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell-label">Standups</div>
          <div className="stat-cell-val tabular">{standups.length}</div>
          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>Private to you</div>
        </div>
      </section>

      {/* Primary Action: Continue Learning */}
      <section className="bento-card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ maxWidth: '60ch' }}>
          <span className="tag tag-accent mono">Up next · {nextLesson.minutes} min</span>
          <h2 className="display" style={{ fontSize: '1.3rem', fontWeight: 700, marginTop: '8px' }}>{nextLesson.title}</h2>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.88rem', marginTop: '4px' }}>{nextLesson.summary}</p>
        </div>
        <button type="button" className="btn btn-accent" onClick={() => navigate({ view: 'learn' })}>
          Open Lesson <ArrowRight size={15} />
        </button>
      </section>

      {/* Subject Progress Bars */}
      <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} aria-label="Progress by subject">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          <h2 className="display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>Subjects</h2>
          <button type="button" className="crumb-btn mono" style={{ fontSize: '0.74rem' }} onClick={onOpenProgressMonitor}>
            Open charts &amp; calendar →
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {FOUNDER_PILLARS.map((pillar) => {
            const list = getLessonsByPillar(pillar.id);
            const done = list.filter((l) => doneLessons.has(l.id)).length;
            const skipped = skippedPillars.has(pillar.id);
            const pct = list.length > 0 ? done / list.length : 0;
            return (
              <div key={pillar.id} style={{ display: 'flex', flexDirection: 'column', gap: '5px', opacity: skipped ? 0.65 : 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{pillar.title}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span className="mono tabular" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
                      {skipped ? 'Skipped' : `${done}/${list.length}`}
                    </span>
                    <button type="button" className="chip" aria-pressed={skipped} onClick={() => onToggleSkipPillar(pillar.id)}>
                      {skipped ? 'Resume' : 'Skip'}
                    </button>
                  </div>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ transform: `scaleX(${skipped ? 0 : pct})` }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Optional Private Idea & Optional Teams */}
      <section className="split-2">
        <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <h3 className="display" style={{ fontSize: '1.05rem', fontWeight: 700 }}>My Idea &amp; Standup</h3>
            <span className="tag mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Lock size={11} /> Private
            </span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
            {idea?.name
              ? `${idea.name} (${idea.stage}). Only visible to you.`
              : 'Optional. Just here to learn? Skip this completely. Only you see anything you write here.'}
          </p>
          <button type="button" className="btn btn-secondary btn-sm" style={{ width: 'fit-content', marginTop: 'auto' }} onClick={() => navigate({ view: 'idea' })}>
            {idea?.name ? 'Open Private Standup' : 'Add Private Idea'} <ArrowRight size={13} />
          </button>
        </article>

        <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <h3 className="display" style={{ fontSize: '1.05rem', fontWeight: 700 }}>Teams &amp; Projects</h3>
            <span className="tag mono">Optional</span>
          </div>
          <p style={{ fontSize: '0.85rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
            Browse open roles or publish a project when you want a partner. {customListingCount > 0 || applications.length > 0
              ? `Saved: ${customListingCount} listing(s), ${applications.length} application(s).`
              : 'Nothing is published automatically.'}
          </p>
          <button type="button" className="btn btn-secondary btn-sm" style={{ width: 'fit-content', marginTop: 'auto' }} onClick={() => navigate({ view: 'teams' })}>
            Open Teams &amp; Projects <ArrowRight size={13} />
          </button>
        </article>
      </section>
    </main>
  );
}
