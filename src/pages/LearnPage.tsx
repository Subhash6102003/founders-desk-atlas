import { useEffect, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Copy } from 'lucide-react';
import type { StandupEntry } from '../types/atlas';
import {
  FOUNDER_LESSONS,
  FOUNDER_PILLARS,
  getLessonsByPillar,
  type FounderLesson,
  type FounderPillarId,
} from '../data/founderCurriculum';
import { LearningMonitor } from '../components/founder/LearningMonitor';

interface LearnPageProps {
  initialTab?: 'lessons' | 'progress';
  doneLessons: ReadonlySet<string>;
  onToggleLessonDone: (id: string) => void;
  skippedPillars: ReadonlySet<string>;
  onToggleSkipPillar: (id: FounderPillarId) => void;
  studySecondsByDay: Record<string, number>;
  lessonDoneDates: Record<string, string>;
  standups: StandupEntry[];
  onTickStudySecond: (seconds: number) => void;
}

/** Room 2: Clean Business-First School with Lessons reader + real Progress Monitor (time, charts, heatmap). */
export function LearnPage({
  initialTab = 'lessons',
  doneLessons,
  onToggleLessonDone,
  skippedPillars,
  onToggleSkipPillar,
  studySecondsByDay,
  lessonDoneDates,
  standups,
  onTickStudySecond,
}: LearnPageProps) {
  const [tab, setTab] = useState<'lessons' | 'progress'>(initialTab);
  const [activePillarId, setActivePillarId] = useState<FounderPillarId>('ideation');
  const [activeLessonId, setActiveLessonId] = useState<string>(FOUNDER_LESSONS[0].id);
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [checkedQuiz, setCheckedQuiz] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab]);

  // Real active study timer: counts only while Lessons tab is open AND browser tab is visible.
  useEffect(() => {
    if (tab !== 'lessons') return;
    const id = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        onTickStudySecond(5);
      }
    }, 5000);
    return () => window.clearInterval(id);
  }, [tab, onTickStudySecond]);

  const activePillar = FOUNDER_PILLARS.find((p) => p.id === activePillarId) ?? FOUNDER_PILLARS[0];
  const pillarLessons = getLessonsByPillar(activePillar.id);
  const activeLesson: FounderLesson =
    pillarLessons.find((l) => l.id === activeLessonId) ?? pillarLessons[0];
  const pillarDone = pillarLessons.filter((l) => doneLessons.has(l.id)).length;
  const pillarPct = pillarLessons.length > 0 ? pillarDone / pillarLessons.length : 0;
  const isSkipped = skippedPillars.has(activePillar.id);
  const isDone = doneLessons.has(activeLesson.id);

  const selectPillar = (id: FounderPillarId) => {
    setActivePillarId(id);
    const first = getLessonsByPillar(id)[0];
    if (first) setActiveLessonId(first.id);
    setSelectedChoice(null);
    setCheckedQuiz(false);
  };

  const openLesson = (pillarId: FounderPillarId, lessonId: string) => {
    setActivePillarId(pillarId);
    setActiveLessonId(lessonId);
    setSelectedChoice(null);
    setCheckedQuiz(false);
    setTab('lessons');
  };

  const goNextLesson = () => {
    const idx = pillarLessons.findIndex((l) => l.id === activeLesson.id);
    if (idx >= 0 && idx < pillarLessons.length - 1) {
      openLesson(activePillar.id, pillarLessons[idx + 1].id);
      return;
    }
    const pIdx = FOUNDER_PILLARS.findIndex((p) => p.id === activePillar.id);
    const nextPillar = FOUNDER_PILLARS.slice(pIdx + 1).find((p) => !skippedPillars.has(p.id));
    if (nextPillar) {
      const nextFirst = getLessonsByPillar(nextPillar.id)[0];
      if (nextFirst) openLesson(nextPillar.id, nextFirst.id);
    } else {
      setTab('progress');
    }
  };

  const copyTemplate = async () => {
    try {
      await navigator.clipboard.writeText(activeLesson.template);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  const basics = pillarLessons.filter((l) => l.level === 'Basics');
  const advanced = pillarLessons.filter((l) => l.level === 'Advanced');
  const todayIso = new Date().toISOString().slice(0, 10);
  const todaySecs = studySecondsByDay[todayIso] ?? 0;
  const todayMins = Math.floor(todaySecs / 60);

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <p className="eyebrow">Learn</p>
          <h1 className="display" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
            {tab === 'lessons' ? 'Core business lessons' : 'Your learning progress'}
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            {tab === 'lessons'
              ? 'Basics first, essential advanced topics next. Skip any subject you already know.'
              : 'Real tracked time, activity calendar, and completion breakdown saved on this browser.'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span className="tag mono tabular">
            Today: {todayMins > 0 ? `${todayMins}m ${todaySecs % 60}s` : `${todaySecs}s`}
          </span>
          <div className="tab-bar" role="tablist" aria-label="Learn view" style={{ marginBottom: 0 }}>
            <button type="button" role="tab" className="tab-btn" aria-selected={tab === 'lessons'} onClick={() => setTab('lessons')}>
              Lessons
            </button>
            <button type="button" role="tab" className="tab-btn" aria-selected={tab === 'progress'} onClick={() => setTab('progress')}>
              Progress
            </button>
          </div>
        </div>
      </header>

      {tab === 'progress' ? (
        <LearningMonitor
          doneLessons={doneLessons}
          skippedPillars={skippedPillars}
          studySecondsByDay={studySecondsByDay}
          lessonDoneDates={lessonDoneDates}
          standups={standups}
          onOpenLesson={openLesson}
        />
      ) : (
        <>
          {/* 5 Subject Tabs with Inline Progress Bars */}
          <section aria-label="Subjects" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(185px, 1fr))', gap: '10px' }}>
            {FOUNDER_PILLARS.map((p) => {
              const list = getLessonsByPillar(p.id);
              const done = list.filter((l) => doneLessons.has(l.id)).length;
              const pct = list.length > 0 ? done / list.length : 0;
              const active = p.id === activePillar.id;
              const skipped = skippedPillars.has(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  className={`track-choice ${active ? 'active' : ''}`}
                  style={{ opacity: skipped && !active ? 0.68 : 1, gap: '6px' }}
                  onClick={() => selectPillar(p.id)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center', gap: '6px' }}>
                    <span className="mono tabular" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>{p.number}</span>
                    <span className="mono tabular" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                      {skipped ? 'Skipped' : `${done}/${list.length}`}
                    </span>
                  </div>
                  <strong style={{ fontSize: '0.9rem' }}>{p.shortTitle}</strong>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ transform: `scaleX(${skipped ? 0 : pct})` }} />
                  </div>
                </button>
              );
            })}
          </section>

          {/* Subject Header Bar + Skip Toggle */}
          <section className="bento-card" style={{ padding: '14px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 260px', minWidth: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <strong style={{ fontSize: '0.98rem' }}>{activePillar.title}</strong>
                <span className="mono tabular" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                  {pillarDone}/{pillarLessons.length} done ({Math.round(pillarPct * 100)}%)
                </span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ transform: `scaleX(${isSkipped ? 0 : pillarPct})` }} />
              </div>
            </div>
            <button
              type="button"
              className={`btn btn-sm ${isSkipped ? 'btn-accent' : 'btn-secondary'}`}
              onClick={() => onToggleSkipPillar(activePillar.id)}
            >
              {isSkipped ? 'Resume subject' : 'Skip subject'}
            </button>
          </section>

          {/* Lesson Sidebar + Reader */}
          <div className="book-layout">
            <aside className="bento-card" style={{ padding: '14px', display: 'flex', flexDirection: 'column', gap: '14px' }} aria-label="Lessons in subject">
              <div>
                <div className="mono" style={{ fontSize: '0.66rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                  Basics ({basics.length})
                </div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {basics.map((l) => {
                    const active = l.id === activeLesson.id;
                    const done = doneLessons.has(l.id);
                    return (
                      <li key={l.id}>
                        <button type="button" className={`chapter-item ${active ? 'active' : ''}`} onClick={() => openLesson(activePillar.id, l.id)}>
                          <span className="chapter-item-title">{l.title}</span>
                          {done && <CheckCircle2 size={13} style={{ color: 'var(--ok)', flexShrink: 0 }} />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div>
                <div className="mono" style={{ fontSize: '0.66rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--warn)', marginBottom: '6px' }}>
                  Essential Advanced ({advanced.length})
                </div>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {advanced.map((l) => {
                    const active = l.id === activeLesson.id;
                    const done = doneLessons.has(l.id);
                    return (
                      <li key={l.id}>
                        <button type="button" className={`chapter-item ${active ? 'active' : ''}`} onClick={() => openLesson(activePillar.id, l.id)}>
                          <span className="chapter-item-title">{l.title}</span>
                          {done && <CheckCircle2 size={13} style={{ color: 'var(--ok)', flexShrink: 0 }} />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </aside>

            {/* Focused Lesson Card */}
            <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px', flexWrap: 'wrap' }}>
                <div style={{ maxWidth: '64ch' }}>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
                    <span className={`tag mono ${activeLesson.level === 'Advanced' ? 'tag-warn' : 'tag-accent'}`}>
                      {activeLesson.level}
                    </span>
                    <span className="tag mono tabular">{activeLesson.minutes} min</span>
                    <span className="tag mono">{activeLesson.status}</span>
                  </div>
                  <h2 className="display" style={{ fontSize: 'clamp(1.38rem, 2.2vw, 1.75rem)', fontWeight: 700, lineHeight: 1.16 }}>
                    {activeLesson.title}
                  </h2>
                  <p style={{ color: 'var(--ink-secondary)', fontSize: '0.92rem', marginTop: '6px' }}>{activeLesson.summary}</p>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${isDone ? 'btn-accent' : 'btn-primary'}`}
                  onClick={() => onToggleLessonDone(activeLesson.id)}
                >
                  <CheckCircle2 size={15} /> {isDone ? 'Done' : 'Mark Done'}
                </button>
              </header>

              {activeLesson.countryNote && (
                <p className="panel-subtle" style={{ borderLeft: '3px solid var(--warn)', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                  {activeLesson.countryNote}
                </p>
              )}

              <section className="panel-subtle" style={{ borderLeft: '3px solid var(--accent)' }}>
                <div className="topic-section-num">Why it matters</div>
                <p style={{ fontSize: '0.92rem', lineHeight: 1.6, marginTop: '4px' }}>{activeLesson.why}</p>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '8px' }}>
                  <strong>Example:</strong> {activeLesson.example}
                </p>
              </section>

              <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div className="topic-section-num">Steps</div>
                <ol style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '8px' }}>
                  {activeLesson.steps.map((st, idx) => (
                    <li key={st} className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span className="mono tabular" style={{ fontSize: '0.66rem', color: 'var(--ink-muted)' }}>0{idx + 1}</span>
                      <span style={{ fontSize: '0.84rem', lineHeight: 1.45 }}>{st}</span>
                    </li>
                  ))}
                </ol>
              </section>

              <section style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="topic-section-num">Template</span>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={copyTemplate}>
                    {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <pre className="code-block" style={{ whiteSpace: 'pre-wrap' }}>{activeLesson.template}</pre>
              </section>

              <fieldset className="panel-subtle" style={{ border: '1px solid var(--border-hairline)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <legend className="topic-section-num" style={{ padding: '0 4px' }}>Quick check</legend>
                <p style={{ fontWeight: 600, fontSize: '0.9rem' }}>{activeLesson.quiz.question}</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {activeLesson.quiz.options.map((opt, idx) => {
                    const picked = selectedChoice === idx;
                    const correct = idx === activeLesson.quiz.correctIndex;
                    const cls = checkedQuiz ? (correct ? 'correct' : picked ? 'wrong' : '') : picked ? 'selected' : '';
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={`quiz-option ${cls}`}
                        aria-pressed={picked}
                        onClick={() => { if (!checkedQuiz) setSelectedChoice(idx); }}
                      >
                        <span className="mono" style={{ opacity: 0.65 }}>{String.fromCharCode(65 + idx)}.</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      disabled={selectedChoice === null || checkedQuiz}
                      onClick={() => {
                        setCheckedQuiz(true);
                        if (selectedChoice === activeLesson.quiz.correctIndex && !isDone) {
                          onToggleLessonDone(activeLesson.id);
                        }
                      }}
                    >
                      Check Answer
                    </button>
                    {checkedQuiz && (
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => { setSelectedChoice(null); setCheckedQuiz(false); }}>
                        Retry
                      </button>
                    )}
                  </div>
                  <button type="button" className="btn btn-accent btn-sm" onClick={goNextLesson}>
                    Next Lesson <ArrowRight size={14} />
                  </button>
                </div>
                {checkedQuiz && (
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                    {activeLesson.quiz.explanation}
                  </p>
                )}
              </fieldset>
            </article>
          </div>
        </>
      )}
    </main>
  );
}
