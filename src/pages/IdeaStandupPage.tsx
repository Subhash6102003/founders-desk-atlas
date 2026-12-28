import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Lock, Plus, Trash2 } from 'lucide-react';
import type { FounderIdea, IdeaStage, IdeaTask, StandupEntry } from '../types/atlas';
import { FOUNDER_LESSONS } from '../data/founderCurriculum';
import { navigate } from '../lib/router';

interface IdeaStandupPageProps {
  idea: FounderIdea | null;
  onSaveIdea: (idea: FounderIdea) => void;
  standups: StandupEntry[];
  onAddStandup: (entry: StandupEntry) => void;
  onDeleteStandup: (id: string) => void;
  tasks: IdeaTask[];
  onSaveTasks: (tasks: IdeaTask[]) => void;
  doneLessons: ReadonlySet<string>;
}

const STAGES: IdeaStage[] = ['Idea', 'Validated', 'Pilot / MVP', 'First Customers', 'Revenue'];
const BIZ_TYPES = [
  'E-commerce / D2C',
  'Food / Beverage Brand',
  'Beauty / Consumer Brand',
  'Agency / Service',
  'Local Business',
  'Software / SaaS',
  'Hardware Product',
  'Other',
];

/** Room 3: Idea Canvas (Started vs. Now), Jira-style Daily Standup Log, and lightweight To Do / Doing / Done board. */
export function IdeaStandupPage({
  idea,
  onSaveIdea,
  standups,
  onAddStandup,
  onDeleteStandup,
  tasks,
  onSaveTasks,
  doneLessons,
}: IdeaStandupPageProps) {
  const [tab, setTab] = useState<'canvas' | 'standup' | 'board'>('canvas');

  // Idea Canvas form state
  const [name, setName] = useState(idea?.name ?? '');
  const [businessType, setBusinessType] = useState(idea?.businessType ?? 'E-commerce / D2C');
  const [oneLiner, setOneLiner] = useState(idea?.oneLiner ?? '');
  const [problem, setProblem] = useState(idea?.problem ?? '');
  const [audience, setAudience] = useState(idea?.audience ?? '');
  const [mvp, setMvp] = useState(idea?.mvp ?? '');
  const [revenueModel, setRevenueModel] = useState(idea?.revenueModel ?? '');
  const [stage, setStage] = useState<IdeaStage>(idea?.stage ?? 'Idea');
  const [ideaSavedMsg, setIdeaSavedMsg] = useState('');
  const [ideaErr, setIdeaErr] = useState('');

  // Standup form state
  const [didToday, setDidToday] = useState('');
  const [nextStep, setNextStep] = useState('');
  const [blocker, setBlocker] = useState('');
  const [standupStage, setStandupStage] = useState<IdeaStage>(idea?.stage ?? 'Idea');
  const [confidence, setConfidence] = useState<1 | 2 | 3 | 4 | 5>(3);
  const [linkedLessonIds, setLinkedLessonIds] = useState<string[]>([]);
  const [standupErr, setStandupErr] = useState('');
  const [standupMsg, setStandupMsg] = useState('');

  // Mini board state
  const [newTaskTitle, setNewTaskTitle] = useState('');

  const recentDoneLessons = FOUNDER_LESSONS.filter((l) => doneLessons.has(l.id)).slice(0, 6);

  const handleSaveIdea = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setIdeaErr('Give your idea a working name first.');
    if (!oneLiner.trim()) return setIdeaErr('Write a clear one-line pitch.');
    setIdeaErr('');
    const now = new Date().toISOString().slice(0, 10);
    onSaveIdea({
      name: name.trim(),
      businessType,
      oneLiner: oneLiner.trim(),
      problem: problem.trim(),
      audience: audience.trim(),
      mvp: mvp.trim(),
      revenueModel: revenueModel.trim(),
      stage,
      startedAt: idea?.startedAt ?? now,
      startedSummary: idea?.startedSummary ?? oneLiner.trim(),
      updatedAt: now,
    });
    setIdeaSavedMsg('Idea Canvas saved on this browser.');
    window.setTimeout(() => setIdeaSavedMsg(''), 2500);
  };

  const handleAddStandup = (e: FormEvent) => {
    e.preventDefault();
    if (!didToday.trim()) return setStandupErr('Write at least one thing you worked on today.');
    if (!nextStep.trim()) return setStandupErr('Write your single next step for tomorrow.');
    setStandupErr('');
    const entry: StandupEntry = {
      id: `su-${Date.now()}`,
      date: new Date().toISOString().slice(0, 10),
      didToday: didToday.trim(),
      nextStep: nextStep.trim(),
      blocker: blocker.trim() || 'None right now',
      stageAfter: standupStage,
      confidence,
      linkedLessons: linkedLessonIds,
    };
    onAddStandup(entry);
    if (idea && idea.stage !== standupStage) {
      onSaveIdea({ ...idea, stage: standupStage, updatedAt: entry.date });
      setStage(standupStage);
    }
    setDidToday('');
    setNextStep('');
    setBlocker('');
    setLinkedLessonIds([]);
    setStandupMsg('Daily standup logged.');
    window.setTimeout(() => setStandupMsg(''), 2500);
  };

  const addTask = (e: FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onSaveTasks([
      {
        id: `t-${Date.now()}`,
        title: newTaskTitle.trim(),
        status: 'todo',
        createdAt: new Date().toISOString().slice(0, 10),
      },
      ...tasks,
    ]);
    setNewTaskTitle('');
  };

  const moveTask = (id: string, dir: -1 | 1) => {
    const order: IdeaTask['status'][] = ['todo', 'doing', 'done'];
    onSaveTasks(
      tasks.map((t) => {
        if (t.id !== id) return t;
        const nextIdx = Math.max(0, Math.min(2, order.indexOf(t.status) + dir));
        return { ...t, status: order[nextIdx] };
      })
    );
  };

  const deleteTask = (id: string) => onSaveTasks(tasks.filter((t) => t.id !== id));

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '22px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ maxWidth: '64ch' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <span className="eyebrow" style={{ marginBottom: 0 }}>My Idea &amp; Standup</span>
            <span className="tag mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <Lock size={11} /> Private · Only you
            </span>
          </div>
          <h1 className="display" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
            {idea?.name ? idea.name : 'Private workspace for your idea'}
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Saved only on this browser. Nothing appears in Teams &amp; Projects unless you explicitly choose to publish it.
          </p>
        </div>

        <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate({ view: 'teams' })}>
          Teams &amp; Projects (Optional) <ArrowRight size={14} />
        </button>
      </header>

      {/* Stage Strip */}
      <ol className="journey-strip" aria-label="Company stage tracker">
        {STAGES.map((st, idx) => {
          const activeIdx = STAGES.indexOf(idea?.stage ?? stage);
          const isCurrent = idx === activeIdx;
          const isPast = idx < activeIdx;
          return (
            <li
              key={st}
              className="journey-step"
              style={{
                background: isCurrent ? 'var(--accent)' : isPast ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                color: isCurrent ? '#141517' : 'var(--ink-primary)',
              }}
            >
              <span className="mono tabular" style={{ fontSize: '0.68rem', fontWeight: 700, opacity: isCurrent ? 0.85 : 0.65 }}>
                0{idx + 1}
              </span>
              <span style={{ fontWeight: isCurrent ? 700 : 500, fontSize: '0.84rem' }}>{st}</span>
            </li>
          );
        })}
      </ol>

      {/* Tabs */}
      <div className="tab-bar" role="tablist" aria-label="Idea workspace tabs">
        <button type="button" role="tab" className="tab-btn" aria-selected={tab === 'canvas'} onClick={() => setTab('canvas')}>
          Idea Canvas
        </button>
        <button type="button" role="tab" className="tab-btn" aria-selected={tab === 'standup'} onClick={() => setTab('standup')}>
          Daily Standup ({standups.length})
        </button>
        <button type="button" role="tab" className="tab-btn" aria-selected={tab === 'board'} onClick={() => setTab('board')}>
          Task Board ({tasks.length})
        </button>
      </div>

      {/* TAB 1: IDEA CANVAS */}
      {tab === 'canvas' && (
        <div className="split-2" style={{ alignItems: 'start' }}>
          <form className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} onSubmit={handleSaveIdea} noValidate>
            <h2 className="display" style={{ fontSize: '1.18rem', fontWeight: 700 }}>1-Page Idea Canvas</h2>

            {ideaErr && (
              <div className="panel-subtle" style={{ borderLeft: '4px solid var(--bad)', fontSize: '0.82rem', color: 'var(--bad)' }} role="alert">{ideaErr}</div>
            )}
            {ideaSavedMsg && (
              <div className="panel-subtle" style={{ borderLeft: '4px solid var(--ok)', fontSize: '0.82rem', color: 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: '6px' }} role="status">
                <CheckCircle2 size={15} /> {ideaSavedMsg}
              </div>
            )}

            <div className="split-2" style={{ gap: '10px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span>Working Idea Name</span>
                <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., FreshBox Lunches" />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span>Business Type</span>
                <select className="select" value={businessType} onChange={(e) => setBusinessType(e.target.value)}>
                  {BIZ_TYPES.map((b) => <option key={b}>{b}</option>)}
                </select>
              </label>
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>One-line pitch (Who + Result + Price/Difference)</span>
              <input className="input" type="text" value={oneLiner} onChange={(e) => setOneLiner(e.target.value)} placeholder="High-protein home-style lunches delivered before 1 PM for ₹149." />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>What real problem hurts them today?</span>
              <textarea className="textarea" rows={2} value={problem} onChange={(e) => setProblem(e.target.value)} placeholder="Describe the frustration or messy workaround buyers pay for today." />
            </label>

            <div className="split-2" style={{ gap: '10px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span>Target customer</span>
                <input className="input" type="text" value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="Working interns near Tech Park" />
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span>Current Stage</span>
                <select className="select" value={stage} onChange={(e) => setStage(e.target.value as IdeaStage)}>
                  {STAGES.map((st) => <option key={st}>{st}</option>)}
                </select>
              </label>
            </div>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>Smallest first version (MVP / Pilot)</span>
              <textarea className="textarea" rows={2} value={mvp} onChange={(e) => setMvp(e.target.value)} placeholder="Take 15 WhatsApp pre-orders from 1 office floor before renting a kitchen." />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>How it makes money</span>
              <input className="input" type="text" value={revenueModel} onChange={(e) => setRevenueModel(e.target.value)} placeholder="Weekly subscription ₹700 / margin ₹35 per box" />
            </label>

            <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
              Save Idea Canvas
            </button>
          </form>

          {/* Started vs. Now Snapshot */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="bento-card-dark" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span className="delta-pill" style={{ width: 'fit-content' }}>Where I Started vs. Now</span>
              {idea ? (
                <>
                  <div className="panel-subtle" style={{ background: 'rgba(255,255,255,0.06)', borderColor: 'rgba(255,255,255,0.12)' }}>
                    <span className="mono" style={{ fontSize: '0.66rem', color: 'var(--spot-muted)', textTransform: 'uppercase' }}>
                      Started ({idea.startedAt})
                    </span>
                    <p style={{ fontSize: '0.86rem', color: '#f4f4f5', marginTop: '3px' }}>{idea.startedSummary}</p>
                  </div>
                  <div className="panel-subtle" style={{ background: 'rgba(212,242,95,0.12)', borderColor: 'rgba(212,242,95,0.4)' }}>
                    <span className="mono" style={{ fontSize: '0.66rem', color: '#d4f25f', textTransform: 'uppercase' }}>
                      Now ({idea.updatedAt}) · Stage: {idea.stage}
                    </span>
                    <p style={{ fontSize: '0.86rem', color: '#ffffff', marginTop: '3px' }}>{idea.oneLiner}</p>
                  </div>
                  <p className="mono tabular" style={{ fontSize: '0.72rem', color: 'var(--spot-muted)' }}>
                    {standups.length} daily standup(s) · {tasks.filter((t) => t.status === 'done').length} tasks done
                  </p>
                </>
              ) : (
                <p style={{ fontSize: '0.86rem', color: 'var(--spot-muted)', lineHeight: 1.55 }}>
                  Save your Idea Canvas once and we freeze your Day-1 starting summary so you can visibly compare how far your clarity and stage have grown.
                </p>
              )}
            </div>

            <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <strong style={{ fontSize: '0.92rem' }}>Ready to recruit partners?</strong>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
                Your idea stays private here. Only share it if you decide to post a role in Teams &amp; Projects.
              </p>
              <button type="button" className="btn btn-secondary btn-sm" style={{ width: 'fit-content' }} onClick={() => navigate({ view: 'teams' })}>
                Go to Teams (Optional) <ArrowRight size={13} />
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: JIRA-STYLE DAILY STANDUP */}
      {tab === 'standup' && (
        <div className="split-2" style={{ alignItems: 'start' }}>
          <form className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} onSubmit={handleAddStandup} noValidate>
            <div>
              <h2 className="display" style={{ fontSize: '1.18rem', fontWeight: 700 }}>Daily Standup Check-In</h2>
              <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Today: {new Date().toISOString().slice(0, 10)}</p>
            </div>

            {standupErr && (
              <div className="panel-subtle" style={{ borderLeft: '4px solid var(--bad)', fontSize: '0.82rem', color: 'var(--bad)' }} role="alert">{standupErr}</div>
            )}
            {standupMsg && (
              <div className="panel-subtle" style={{ borderLeft: '4px solid var(--ok)', fontSize: '0.82rem', color: 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: '6px' }} role="status">
                <CheckCircle2 size={15} /> {standupMsg}
              </div>
            )}

            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>What did I move forward today?</span>
              <textarea className="textarea" rows={3} value={didToday} onChange={(e) => setDidToday(e.target.value)} placeholder="e.g., Talked to 3 hostel students, wrote 1-line offer, drafted pricing." />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>What is my single next step tomorrow?</span>
              <input className="input" type="text" value={nextStep} onChange={(e) => setNextStep(e.target.value)} placeholder="e.g., Send sample offer to 5 more buyers." />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>Any blocker / where am I stuck? (optional)</span>
              <input className="input" type="text" value={blocker} onChange={(e) => setBlocker(e.target.value)} placeholder="e.g., Unsure whether to charge ₹199 or ₹299." />
            </label>

            <div className="split-2" style={{ gap: '10px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span>Current Idea Stage</span>
                <select className="select" value={standupStage} onChange={(e) => setStandupStage(e.target.value as IdeaStage)}>
                  {STAGES.map((st) => <option key={st}>{st}</option>)}
                </select>
              </label>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span>Confidence Today (1–5)</span>
                <div style={{ display: 'flex', gap: '6px' }}>
                  {([1, 2, 3, 4, 5] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      className="chip tabular"
                      aria-pressed={confidence === lvl}
                      onClick={() => setConfidence(lvl)}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </label>
            </div>

            {recentDoneLessons.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Tag completed lessons (optional):</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {recentDoneLessons.map((l) => {
                    const picked = linkedLessonIds.includes(l.title);
                    return (
                      <button
                        key={l.id}
                        type="button"
                        className="chip"
                        aria-pressed={picked}
                        onClick={() =>
                          setLinkedLessonIds((prev) =>
                            picked ? prev.filter((x) => x !== l.title) : [...prev, l.title]
                          )
                        }
                      >
                        {l.title.slice(0, 26)}{l.title.length > 26 ? '…' : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
              Log Today’s Standup
            </button>
          </form>

          {/* Chronological Timeline */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} aria-label="Standup history">
            <h2 className="display" style={{ fontSize: '1.18rem', fontWeight: 700 }}>Growth Timeline ({standups.length})</h2>
            {standups.length === 0 ? (
              <div className="bento-card">
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                  No standups logged yet. Log your first 60-second check-in on the left to start your visible growth log.
                </p>
              </div>
            ) : (
              standups.map((entry) => (
                <article key={entry.id} className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
                      <span className="mono tabular" style={{ fontSize: '0.74rem', fontWeight: 700 }}>{entry.date}</span>
                      <span className="tag tag-accent mono">{entry.stageAfter}</span>
                      <span className="tag mono tabular">Confidence {entry.confidence}/5</span>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      aria-label="Delete standup entry"
                      onClick={() => onDeleteStandup(entry.id)}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                  <p style={{ fontSize: '0.86rem' }}><strong>Done:</strong> {entry.didToday}</p>
                  <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}><strong>Next:</strong> {entry.nextStep}</p>
                  <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}><strong>Blocker:</strong> {entry.blocker}</p>
                  {entry.linkedLessons.length > 0 && (
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                      {entry.linkedLessons.map((title) => (
                        <span key={title} className="tag" style={{ fontSize: '0.68rem' }}>{title}</span>
                      ))}
                    </div>
                  )}
                </article>
              ))
            )}
          </section>
        </div>
      )}

      {/* TAB 3: MINI TASK BOARD */}
      {tab === 'board' && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} aria-label="Task board">
          <form onSubmit={addTask} style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <input
              type="text"
              className="input"
              style={{ flex: '1 1 260px' }}
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Add a concrete task (e.g., Talk to 3 local shop owners)"
              aria-label="New task title"
            />
            <button type="submit" className="btn btn-primary btn-sm">
              <Plus size={14} /> Add Task
            </button>
          </form>

          <div className="split-3">
            {([
              ['todo', 'To Do'],
              ['doing', 'Doing'],
              ['done', 'Done'],
            ] as const).map(([colKey, colLabel]) => {
              const items = tasks.filter((t) => t.status === colKey);
              return (
                <div key={colKey} className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '0.94rem' }}>{colLabel}</strong>
                    <span className="tag mono tabular">{items.length}</span>
                  </div>
                  {items.length === 0 ? (
                    <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>No tasks here.</p>
                  ) : (
                    items.map((t) => (
                      <div key={t.id} className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '10px 12px' }}>
                        <span style={{ fontSize: '0.84rem', fontWeight: 500 }}>{t.title}</span>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '6px' }}>
                          <div style={{ display: 'flex', gap: '4px' }}>
                            <button type="button" className="chip" disabled={colKey === 'todo'} onClick={() => moveTask(t.id, -1)} aria-label="Move back">
                              <ArrowLeft size={12} />
                            </button>
                            <button type="button" className="chip" disabled={colKey === 'done'} onClick={() => moveTask(t.id, 1)} aria-label="Move forward">
                              <ArrowRight size={12} />
                            </button>
                          </div>
                          <button type="button" className="btn btn-ghost btn-sm" onClick={() => deleteTask(t.id)} aria-label="Delete task">
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </main>
  );
}
