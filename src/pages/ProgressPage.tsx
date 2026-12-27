import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  Code2,
  Cpu,
  FolderKanban,
  Newspaper,
  RotateCcw,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { ALL_NODES, ATLAS_COUNTS, SCHOOLS, getAllOrderedNodes, getNodeById, getOrderedSchoolNodes, getSchoolStats } from '../data';
import { LEARNING_PATHS } from '../data/paths';
import { loadSprintDays } from '../lib/storage';
import { navigate } from '../lib/router';

interface ProgressPageProps {
  completedSet: ReadonlySet<string>;
  onResetProgress: () => void;
}

/** Study Command Center: real localStorage progress, per-path trackers, full studio launchers, and safe reset. */
export function ProgressPage({ completedSet, onResetProgress }: ProgressPageProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const ordered = getAllOrderedNodes();
  const nextTopic = ordered.find((n) => !completedSet.has(n.id)) ?? ordered[0];
  const sprintDone = loadSprintDays().value.length;
  const totalPct = Math.round((completedSet.size / Math.max(1, ALL_NODES.length)) * 100);
  const pathsStarted = LEARNING_PATHS.filter((p) => p.nodeIds.some((id) => completedSet.has(id))).length;

  const quickTools = [
    { icon: BookOpen, label: 'Java Arrays (14-Sec)', sub: 'Canonical topic specimen', onClick: () => navigate({ view: 'atlas', nodeId: 'dsa-array' }) },
    { icon: Code2, label: `${ATLAS_COUNTS.languages} Language Books`, sub: 'Java WORA & OOP textbook', onClick: () => navigate({ view: 'languages', tab: 'languages' }) },
    { icon: Workflow, label: `${ATLAS_COUNTS.workflows} Live Workflows`, sub: 'Railway canvas & traces', onClick: () => navigate({ view: 'workflows', wfId: 'system-api' }) },
    { icon: Cpu, label: `${ATLAS_COUNTS.labs} Visual Labs`, sub: 'Algorithms, K8s, AI & math', onClick: () => navigate({ view: 'labs', labId: 'algo-player' }) },
    { icon: CalendarCheck2, label: '30-Day SDE-1 Sprint', sub: `${sprintDone}/28 days checked`, onClick: () => navigate({ view: 'sprint', tab: 'sprint' }) },
    { icon: Sparkles, label: `${ATLAS_COUNTS.prompts} Prompt Blueprints`, sub: 'Live editable AI recipes', onClick: () => navigate({ view: 'prompts', category: 'All' }) },
    { icon: Newspaper, label: 'Dispatches', sub: 'Founder’s Desk essays', onClick: () => navigate({ view: 'dispatches' }) },
    { icon: FolderKanban, label: 'Toolkit', sub: 'Curated docs & tools', onClick: () => navigate({ view: 'resources' }) },
  ];

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <p className="eyebrow">My Progress · Local Browser Storage</p>
          <h1 className="display" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Study Command Center
          </h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginTop: '4px', maxWidth: '64ch' }}>
            Tracks only chapters and sprint days you personally checked off on this browser (<code>localStorage</code>). Zero invented streak counts or inflated numbers.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          {completedSet.size > 0 && (
            confirmReset ? (
              <>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                >
                  Confirm reset ({completedSet.size})
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(false)}>
                  Cancel
                </button>
              </>
            ) : (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setConfirmReset(true)}>
                <RotateCcw size={14} /> Reset local progress
              </button>
            )
          )}
          {nextTopic && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate({ view: 'atlas', nodeId: nextTopic.id })}
            >
              Resume: {nextTopic.shortTitle ?? nextTopic.title} <ArrowRight size={15} />
            </button>
          )}
        </div>
      </header>

      <section className="stat-strip" aria-label="Progress summary">
        <div className="stat-cell">
          <div className="stat-cell-label">Chapters Understood</div>
          <div className="stat-cell-val">{completedSet.size} / {ALL_NODES.length}</div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell-label">Overall Completion</div>
          <div className="stat-cell-val">{totalPct}%</div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell-label">Guided Paths Started</div>
          <div className="stat-cell-val">{pathsStarted} / {LEARNING_PATHS.length}</div>
        </div>
        <div className="stat-cell">
          <div className="stat-cell-label">Sprint Days Checked</div>
          <div className="stat-cell-val">{sprintDone} / 28</div>
        </div>
      </section>

      {nextTopic && (
        <section className="bento-card-dark" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '62ch' }}>
            <span className="delta-pill" style={{ marginBottom: '8px' }}>Recommended Next Chapter</span>
            <h2 className="display" style={{ fontSize: '1.35rem', fontWeight: 700 }}>{nextTopic.title}</h2>
            <p style={{ color: 'var(--spot-muted)', fontSize: '0.88rem', marginTop: '4px' }}>{nextTopic.summary}</p>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-accent" onClick={() => navigate({ view: 'atlas', nodeId: nextTopic.id })}>
              Open Chapter <ArrowRight size={15} />
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate({ view: 'learn' })}>
              Browse All Modules
            </button>
          </div>
        </section>
      )}

      {/* Guided Path Progress Cards */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} aria-label="Progress by guided path">
        <h2 className="display" style={{ fontSize: '1.22rem', fontWeight: 700 }}>Guided Paths Progress</h2>
        <div className="child-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
          {LEARNING_PATHS.map((p) => {
            const done = p.nodeIds.filter((id) => completedSet.has(id)).length;
            const nextId = p.nodeIds.find((id) => !completedSet.has(id)) ?? p.nodeIds[0];
            const nextInPath = getNodeById(nextId);
            const pct = p.nodeIds.length > 0 ? done / p.nodeIds.length : 0;
            return (
              <div key={p.id} className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px', padding: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span className="tag">{p.shortTitle}</span>
                  <span className="mono tabular" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{done}/{p.nodeIds.length}</span>
                </div>
                <strong style={{ fontSize: '0.94rem' }}>{p.title}</strong>
                <div className="progress-track">
                  <div className="progress-fill" style={{ transform: `scaleX(${pct})` }} />
                </div>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: 'auto' }}>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => nextInPath && navigate({ view: 'atlas', nodeId: nextInPath.id })}>
                    {done === 0 ? 'Start' : 'Continue'} <ArrowRight size={13} />
                  </button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate({ view: 'path', pathId: p.id })}>
                    View order
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Full Teaching Tools Launcher */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} aria-label="Launch teaching tools">
        <h2 className="display" style={{ fontSize: '1.22rem', fontWeight: 700 }}>Jump to Any Teaching Studio</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: '10px' }}>
          {quickTools.map((t) => {
            const Icon = t.icon;
            return (
              <button key={t.label} type="button" className="child-node-card" style={{ padding: '14px' }} onClick={t.onClick}>
                <Icon size={17} style={{ color: 'var(--accent-text)' }} />
                <strong style={{ fontSize: '0.9rem' }}>{t.label}</strong>
                <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{t.sub}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 14-School Mastery Table */}
      <section className="directory-table-wrap" aria-label="Progress by school">
        <table className="data-table path-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Subject</th>
              <th>Done</th>
              <th className="path-col-est">Progress</th>
              <th className="path-col-open" aria-label="Open" />
            </tr>
          </thead>
          <tbody>
            {SCHOOLS.map((s) => {
              const st = getSchoolStats(s.id, completedSet);
              const pct = st.total === 0 ? 0 : st.done / st.total;
              const schoolNext = getOrderedSchoolNodes(s.id).find((x) => !completedSet.has(x.node.id))?.node.id ?? s.rootNodeId;
              return (
                <tr key={s.id} className="clickable" onClick={() => navigate({ view: 'atlas', nodeId: schoolNext })}>
                  <td className="mono tabular" style={{ color: 'var(--ink-muted)' }}>{s.number}</td>
                  <td>
                    <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      {st.done === st.total && st.total > 0 && <CheckCircle2 size={14} style={{ color: 'var(--ok)' }} />}
                      {s.shortTitle}
                    </strong>
                    <div className="path-mobile-est">{Math.round(pct * 100)}% complete</div>
                  </td>
                  <td className="mono tabular">{st.done}/{st.total}</td>
                  <td className="path-col-est" style={{ minWidth: '140px' }}>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ transform: `scaleX(${pct})` }} />
                    </div>
                  </td>
                  <td className="path-col-open" style={{ textAlign: 'right' }}><ArrowRight size={14} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
    </main>
  );
}
