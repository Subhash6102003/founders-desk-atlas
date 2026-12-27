import { useState } from 'react';
import { DBMS_FAMILIES } from '../../data/languagesAndStacks';

const ISOLATION_LEVELS = [
  { level: 'Read Uncommitted', dirty: 'Possible', nonRepeat: 'Possible', phantom: 'Possible', note: 'Rarely used in prod — reads uncommitted rolled-back garbage.' },
  { level: 'Read Committed (PG Default)', dirty: 'Prevented', nonRepeat: 'Possible', phantom: 'Possible', note: 'Fast default; pair with SELECT FOR UPDATE for wallet updates.' },
  { level: 'Repeatable Read (MySQL Default)', dirty: 'Prevented', nonRepeat: 'Prevented', phantom: 'Gap-locked / PG MVCC', note: 'Stable snapshot across reads inside one transaction.' },
  { level: 'Serializable', dirty: 'Prevented', nonRepeat: 'Prevented', phantom: 'Prevented', note: 'Strictest correctness; retry transactions on serialization conflicts.' },
];

export function DbmsAcidLab() {
  const [selectedId, setSelectedId] = useState(DBMS_FAMILIES[0].id);
  const active = DBMS_FAMILIES.find((d) => d.id === selectedId) ?? DBMS_FAMILIES[0];

  return (
    <section className="viz-root" aria-label="DBMS Selector and ACID Isolation Matrix">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">DBMS Families & ACID Isolation Anomaly Matrix</h3>
          <p className="viz-sub">Choose the right storage engine for each access pattern — and verify what SQL isolation actually prevents.</p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {DBMS_FAMILIES.map((f) => (
            <button key={f.id} type="button" className="chip" aria-pressed={active.id === f.id} onClick={() => setSelectedId(f.id)}>
              {f.family}
            </button>
          ))}
        </div>
      </div>

      <div className="viz-body split-2">
        <article className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
            <h4 className="serif" style={{ fontSize: '1.25rem' }}>{active.name}</h4>
            <span className="tag tag-accent">{active.consistency}</span>
          </header>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {active.examples.map((ex) => <span key={ex} className="tag">{ex}</span>)}
          </div>
          <p style={{ fontSize: '0.84rem' }}><strong>Storage Engine:</strong> {active.storageModel}</p>
          <p style={{ fontSize: '0.84rem' }}><strong>Indexing:</strong> {active.indexing}</p>
          <p style={{ fontSize: '0.84rem', color: 'var(--ok)' }}><strong>Best For:</strong> {active.bestFor}</p>
          <p style={{ fontSize: '0.84rem', color: 'var(--warn)' }}><strong>Avoid When:</strong> {active.avoidWhen}</p>
          <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}><strong>Scaling:</strong> {active.scaleProfile}</p>
        </article>

        <div className="directory-table-wrap">
          <table className="data-table" style={{ fontSize: '0.8rem' }}>
            <thead>
              <tr>
                <th>SQL Isolation</th>
                <th>Dirty Read</th>
                <th>Non-Repeatable</th>
                <th>Phantom</th>
              </tr>
            </thead>
            <tbody>
              {ISOLATION_LEVELS.map((r) => (
                <tr key={r.level}>
                  <td>
                    <strong>{r.level}</strong>
                    <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{r.note}</div>
                  </td>
                  <td><span className={`tag ${r.dirty === 'Prevented' ? 'tag-ok' : 'tag-bad'}`}>{r.dirty}</span></td>
                  <td><span className={`tag ${r.nonRepeat === 'Prevented' ? 'tag-ok' : 'tag-warn'}`}>{r.nonRepeat}</span></td>
                  <td><span className={`tag ${r.phantom === 'Prevented' ? 'tag-ok' : 'tag-warn'}`}>{r.phantom}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
