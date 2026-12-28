import { CheckCircle2, ArrowRight } from 'lucide-react';
import type { StandupEntry } from '../../types/atlas';
import {
  FOUNDER_LESSONS,
  FOUNDER_PILLARS,
  getLessonsByPillar,
  type FounderPillarId,
} from '../../data/founderCurriculum';

interface LearningMonitorProps {
  doneLessons: ReadonlySet<string>;
  skippedPillars: ReadonlySet<string>;
  studySecondsByDay: Record<string, number>;
  lessonDoneDates: Record<string, string>;
  standups: StandupEntry[];
  onOpenLesson: (pillarId: FounderPillarId, lessonId: string) => void;
}

function formatDuration(totalSeconds: number): string {
  const secs = Math.max(0, Math.floor(totalSeconds));
  const hrs = Math.floor(secs / 3600);
  const mins = Math.floor((secs % 3600) / 60);
  const rem = secs % 60;
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${rem}s`;
  return `${rem}s`;
}

function toIsoDay(d: Date): string {
  return d.toISOString().slice(0, 10);
}

/** Real visual learning monitor: zero invented metrics, zero fake streaks. */
export function LearningMonitor({
  doneLessons,
  skippedPillars,
  studySecondsByDay,
  lessonDoneDates,
  standups,
  onOpenLesson,
}: LearningMonitorProps) {
  const today = toIsoDay(new Date());
  const todaySeconds = studySecondsByDay[today] ?? 0;
  const totalSeconds = Object.values(studySecondsByDay).reduce((sum, s) => sum + s, 0);

  // Build 84-day (12-week) calendar strictly from real saved activity
  const lessonsPerDay: Record<string, number> = {};
  for (const [id, day] of Object.entries(lessonDoneDates)) {
    if (doneLessons.has(id)) lessonsPerDay[day] = (lessonsPerDay[day] ?? 0) + 1;
  }
  const standupsPerDay: Record<string, number> = {};
  for (const s of standups) {
    standupsPerDay[s.date] = (standupsPerDay[s.date] ?? 0) + 1;
  }

  const days: { iso: string; secs: number; lessons: number; standups: number; level: 0 | 1 | 2 | 3 | 4 }[] = [];
  const start = new Date();
  start.setDate(start.getDate() - 83);
  for (let i = 0; i < 84; i++) {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    const iso = toIsoDay(d);
    const secs = studySecondsByDay[iso] ?? 0;
    const lessons = lessonsPerDay[iso] ?? 0;
    const su = standupsPerDay[iso] ?? 0;
    const score = Math.floor(secs / 300) + lessons * 2 + su;
    const level: 0 | 1 | 2 | 3 | 4 =
      score === 0 && secs === 0
        ? 0
        : score >= 5
        ? 4
        : score >= 3
        ? 3
        : score >= 1
        ? 2
        : 1;
    days.push({ iso, secs, lessons, standups: su, level });
  }

  // Consecutive active days ending today (or yesterday) — strictly real dates
  const activeDaySet = new Set(days.filter((d) => d.secs > 0 || d.lessons > 0 || d.standups > 0).map((d) => d.iso));
  let activeStreak = 0;
  const cursor = new Date();
  if (!activeDaySet.has(toIsoDay(cursor))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (activeDaySet.has(toIsoDay(cursor))) {
    activeStreak++;
    cursor.setDate(cursor.getDate() - 1);
  }

  // Counts for Donut / Pie chart
  const totalCount = FOUNDER_LESSONS.length;
  const skippedLessons = FOUNDER_LESSONS.filter((l) => skippedPillars.has(l.pillarId)).length;
  const completedActive = FOUNDER_LESSONS.filter(
    (l) => !skippedPillars.has(l.pillarId) && doneLessons.has(l.id)
  ).length;
  const remainingActive = Math.max(0, totalCount - skippedLessons - completedActive);

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const doneFrac = totalCount > 0 ? completedActive / totalCount : 0;
  const skipFrac = totalCount > 0 ? skippedLessons / totalCount : 0;
  const doneLen = doneFrac * circumference;
  const skipLen = skipFrac * circumference;

  // Last 7 days bar chart (real minutes spent)
  const last7 = days.slice(-7).map((d) => ({
    label: d.iso.slice(5),
    iso: d.iso,
    mins: Math.round((d.secs / 60) * 10) / 10,
  }));
  const maxMins = Math.max(10, ...last7.map((x) => x.mins));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* KPI Strip */}
      <section className="stat-strip" style={{ marginBottom: 0 }} aria-label="Real learning totals">
        <div className="stat-cell">
          <div className="stat-cell-label">Time Today</div>
          <div className="stat-cell-val tabular">{formatDuration(todaySeconds)}</div>
          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>Live while reading</div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell-label">Total Study Time</div>
          <div className="stat-cell-val tabular">{formatDuration(totalSeconds)}</div>
          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>Saved in this browser</div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell-label">Active Days</div>
          <div className="stat-cell-val tabular">{activeStreak}</div>
          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>Current streak</div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell-label">Lessons Done</div>
          <div className="stat-cell-val tabular">
            {completedActive} / {totalCount - skippedLessons}
          </div>
          <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
            {skippedLessons > 0 ? `${skippedLessons} skipped` : 'None skipped'}
          </div>
        </div>
      </section>

      {/* Donut Chart + Per-Subject Bar Chart */}
      <section className="split-2">
        <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 className="display" style={{ fontSize: '1.12rem', fontWeight: 700 }}>Overall Breakdown</h2>
          <div className="monitor-donut-wrap">
            <svg width="144" height="144" viewBox="0 0 144 144" role="img" aria-label="Lesson completion donut chart">
              <circle
                cx="72"
                cy="72"
                r={radius}
                fill="none"
                stroke="var(--border-hairline)"
                strokeWidth="16"
              />
              {doneLen > 0 && (
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="16"
                  strokeDasharray={`${doneLen} ${circumference}`}
                  transform="rotate(-90 72 72)"
                />
              )}
              {skipLen > 0 && (
                <circle
                  cx="72"
                  cy="72"
                  r={radius}
                  fill="none"
                  stroke="var(--accent-secondary)"
                  strokeWidth="16"
                  strokeDasharray={`${skipLen} ${circumference}`}
                  strokeDashoffset={-doneLen}
                  transform="rotate(-90 72 72)"
                />
              )}
              <text
                x="72"
                y="69"
                textAnchor="middle"
                fill="var(--ink-primary)"
                fontSize="22"
                fontWeight="700"
                fontFamily="var(--font-display)"
              >
                {totalCount - skippedLessons > 0
                  ? `${Math.round((completedActive / (totalCount - skippedLessons)) * 100)}%`
                  : '0%'}
              </text>
              <text
                x="72"
                y="88"
                textAnchor="middle"
                fill="var(--ink-muted)"
                fontSize="11"
                fontFamily="var(--font-mono)"
              >
                active done
              </text>
            </svg>

            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, minWidth: '150px' }}>
              <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.86rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: 'var(--accent)' }} />
                  Done
                </span>
                <strong className="mono tabular">{completedActive}</strong>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.86rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: 'var(--accent-secondary)' }} />
                  Skipped
                </span>
                <strong className="mono tabular">{skippedLessons}</strong>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.86rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: 'var(--border-strong)' }} />
                  Remaining
                </span>
                <strong className="mono tabular">{remainingActive}</strong>
              </li>
            </ul>
          </div>
        </article>

        <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <h2 className="display" style={{ fontSize: '1.12rem', fontWeight: 700 }}>Progress by Subject</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '11px' }}>
            {FOUNDER_PILLARS.map((p) => {
              const list = getLessonsByPillar(p.id);
              const done = list.filter((l) => doneLessons.has(l.id)).length;
              const skipped = skippedPillars.has(p.id);
              const pct = list.length > 0 ? Math.round((done / list.length) * 100) : 0;
              return (
                <div key={p.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.84rem', gap: '8px' }}>
                    <span style={{ fontWeight: 600 }}>{p.shortTitle}</span>
                    <span className="mono tabular" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                      {skipped ? 'Skipped' : `${done}/${list.length} (${pct}%)`}
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        transform: `scaleX(${skipped ? 0 : pct / 100})`,
                        background: pct === 100 ? 'var(--ok)' : 'var(--accent)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </article>
      </section>

      {/* Last 7 Days Time Chart + 12-Week Calendar Heatmap */}
      <section className="split-2">
        <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
            <h2 className="display" style={{ fontSize: '1.12rem', fontWeight: 700 }}>Last 7 Days (Minutes)</h2>
            <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>Actual tracked time</span>
          </div>
          <div className="week-bars" role="img" aria-label="Minutes studied over the past 7 days">
            {last7.map((d) => {
              const heightPct = Math.max(4, (d.mins / maxMins) * 100);
              return (
                <div key={d.iso} className="week-bar-col" title={`${d.iso}: ${d.mins} min`}>
                  <span className="mono tabular" style={{ fontSize: '0.64rem', color: 'var(--ink-muted)' }}>
                    {d.mins > 0 ? d.mins : '0'}
                  </span>
                  <div className="week-bar-track">
                    <div
                      className="week-bar-fill"
                      style={{
                        height: `${heightPct}%`,
                        background: d.mins > 0 ? 'var(--accent)' : 'var(--border-hairline)',
                      }}
                    />
                  </div>
                  <span className="mono tabular" style={{ fontSize: '0.64rem', color: 'var(--ink-muted)' }}>
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>
        </article>

        <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <h2 className="display" style={{ fontSize: '1.12rem', fontWeight: 700 }}>12-Week Activity Calendar</h2>
            <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              Less
              {[0, 1, 2, 3, 4].map((lvl) => (
                <span key={lvl} className={`heatmap-cell lvl-${lvl}`} style={{ width: '10px', height: '10px' }} />
              ))}
              More
            </span>
          </div>
          <div className="heatmap-scroll">
            <div className="heatmap-grid" role="img" aria-label="12-week study activity heatmap">
              {days.map((d) => (
                <span
                  key={d.iso}
                  className={`heatmap-cell lvl-${d.level}`}
                  title={`${d.iso}: ${formatDuration(d.secs)} · ${d.lessons} lesson(s) · ${d.standups} standup(s)`}
                />
              ))}
            </div>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Squares light up only on days you read lessons, complete checks, or log a standup.
          </p>
        </article>
      </section>

      {/* Clean Lesson-by-Lesson Checklist */}
      <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 className="display" style={{ fontSize: '1.12rem', fontWeight: 700 }}>All Lessons Checklist</h2>
        <div className="directory-table-wrap">
          <table className="data-table path-table">
            <thead>
              <tr>
                <th>Subject</th>
                <th>Lesson</th>
                <th>Level</th>
                <th className="path-col-est">Status</th>
                <th className="path-col-open" aria-label="Open" />
              </tr>
            </thead>
            <tbody>
              {FOUNDER_LESSONS.map((l) => {
                const pillar = FOUNDER_PILLARS.find((p) => p.id === l.pillarId);
                const done = doneLessons.has(l.id);
                const skipped = skippedPillars.has(l.pillarId);
                return (
                  <tr
                    key={l.id}
                    className="clickable"
                    onClick={() => onOpenLesson(l.pillarId, l.id)}
                  >
                    <td style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{pillar?.shortTitle}</td>
                    <td>
                      <strong style={{ fontSize: '0.84rem' }}>{l.title}</strong>
                      <div className="path-mobile-est">
                        {done ? 'Done' : skipped ? 'Skipped' : 'Not started'}
                      </div>
                    </td>
                    <td>
                      <span className={`tag mono ${l.level === 'Advanced' ? 'tag-warn' : ''}`} style={{ fontSize: '0.64rem' }}>
                        {l.level}
                      </span>
                    </td>
                    <td className="path-col-est" style={{ whiteSpace: 'nowrap' }}>
                      {done ? (
                        <span className="tag tag-ok mono" style={{ fontSize: '0.64rem' }}>
                          <CheckCircle2 size={11} /> Done
                        </span>
                      ) : skipped ? (
                        <span className="tag mono" style={{ fontSize: '0.64rem' }}>Skipped</span>
                      ) : (
                        <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>Pending</span>
                      )}
                    </td>
                    <td className="path-col-open" style={{ textAlign: 'right' }}>
                      <ArrowRight size={13} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
