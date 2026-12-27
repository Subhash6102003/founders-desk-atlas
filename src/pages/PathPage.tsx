import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { getNodeById } from '../data';
import { LEARNING_PATHS, PATH_MAP } from '../data/paths';
import { navigate } from '../lib/router';

interface PathPageProps {
  pathId: string;
  completedSet: ReadonlySet<string>;
}

/** Section 3 Path page: "What is the order, how long is it, and what have I done?" */
export function PathPage({ pathId, completedSet }: PathPageProps) {
  const path = PATH_MAP.get(pathId) ?? LEARNING_PATHS[0];
  const nodes = path.nodeIds
    .map((id) => getNodeById(id))
    .filter((n): n is NonNullable<typeof n> => Boolean(n));

  const doneCount = nodes.filter((n) => completedSet.has(n.id)).length;
  const nextNode = nodes.find((n) => !completedSet.has(n.id)) ?? nodes[0];
  const totalEstMinutes = nodes.reduce((sum, n) => sum + (n.estMinutes ?? 0), 0);
  const missingTimeCount = nodes.filter((n) => !n.estMinutes).length;
  const pct = nodes.length > 0 ? doneCount / nodes.length : 0;

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate({ view: 'learn' })}>
            <ArrowLeft size={14} /> All paths
          </button>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className="tag">{path.domain}</span>
            <span className="tag tag-warn mono">{path.status}</span>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '68ch' }}>
            <h1 className="display" style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
              {path.title}
            </h1>
            <p style={{ color: 'var(--ink-secondary)', marginTop: '6px', fontSize: '0.94rem', lineHeight: 1.55 }}>
              {path.summary}
            </p>
            <p style={{ color: 'var(--ink-muted)', marginTop: '8px', fontSize: '0.84rem' }}>
              <strong>Why this order:</strong> {path.whyOrder}
            </p>
          </div>

          {nextNode && (
            <button type="button" className="btn btn-primary" onClick={() => navigate({ view: 'atlas', nodeId: nextNode.id })}>
              {doneCount === 0 ? 'Start first topic' : 'Continue'}: {nextNode.shortTitle ?? nextNode.title}
              <ArrowRight size={15} />
            </button>
          )}
        </div>

        <div className="stat-strip" style={{ marginBottom: 0 }}>
          <div className="stat-cell">
            <div className="stat-cell-label">Topics in Order</div>
            <div className="stat-cell-val">{nodes.length}</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Estimated Time</div>
            <div className="stat-cell-val" style={{ fontSize: '1.05rem' }}>
              {totalEstMinutes > 0
                ? `${totalEstMinutes} min${missingTimeCount > 0 ? '+' : ''}`
                : 'UNVERIFIED'}
            </div>
            {missingTimeCount > 0 && (
              <div className="mono" style={{ fontSize: '0.62rem', color: 'var(--ink-muted)' }}>
                {missingTimeCount} topic(s) unestimated
              </div>
            )}
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Completed (This Browser)</div>
            <div className="stat-cell-val">{doneCount} / {nodes.length}</div>
          </div>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ transform: `scaleX(${pct})`, background: 'var(--accent)' }} />
        </div>
      </header>

      {/* Ordered Path Steps */}
      <section className="directory-table-wrap" aria-label="Ordered learning path topics">
        <table className="data-table path-table">
          <thead>
            <tr>
              <th>Step</th>
              <th>Topic</th>
              <th>Status</th>
              <th className="path-col-est">Est.</th>
              <th className="path-col-open" aria-label="Open" />
            </tr>
          </thead>
          <tbody>
            {nodes.map((n, idx) => {
              const done = completedSet.has(n.id);
              const isNext = nextNode?.id === n.id;
              return (
                <tr
                  key={n.id}
                  className="clickable"
                  style={{ background: isNext ? 'var(--accent-soft)' : undefined }}
                  onClick={() => navigate({ view: 'atlas', nodeId: n.id })}
                >
                  <td className="mono tabular" style={{ color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>
                    {done ? <CheckCircle2 size={15} style={{ color: 'var(--ok)', verticalAlign: 'middle' }} /> : `${idx + 1}.`}
                  </td>
                  <td>
                    <strong>{n.title}</strong>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>{n.summary}</div>
                    {n.estMinutes && (
                      <div className="mono tabular path-mobile-est">Est. {n.estMinutes} min</div>
                    )}
                  </td>
                  <td><span className="tag tag-warn mono">{n.status ?? 'Draft'}</span></td>
                  <td className="mono tabular path-col-est" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>
                    {n.estMinutes ? `${n.estMinutes} min` : '—'}
                  </td>
                  <td className="path-col-open" style={{ textAlign: 'right' }}><ArrowRight size={14} /></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {path.extraLinks && path.extraLinks.length > 0 && (
        <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h2 className="panel-title">Linked Tools &amp; Practice</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {path.extraLinks.map((lnk) => (
              <button key={lnk.label} type="button" className="btn btn-secondary btn-sm" onClick={() => navigate(lnk.target)}>
                {lnk.label} <ArrowRight size={13} />
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
