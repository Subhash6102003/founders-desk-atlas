import { useState } from 'react';

export function SqlPipelineLab() {
  const [hasIndex, setHasIndex] = useState(true);
  const [joinAlgo, setJoinAlgo] = useState<'hash' | 'nested' | 'merge'>('hash');

  const scanCost = hasIndex ? 'Index Scan (~3 page I/Os · 0.4 ms)' : 'Seq Scan (~48,200 page I/Os · 142 ms)';
  const joinDesc: Record<typeof joinAlgo, string> = {
    hash: 'Hash Join: builds in-memory hash table on smaller input, probes larger input in O(N + M). Best for large unsorted equi-joins.',
    nested: 'Nested Loop: for each outer row, probes inner index/table. Blazing for tiny outer sets + indexed inner key; O(N×M) if unindexed!',
    merge: 'Merge Join: walks two already-sorted streams side-by-side in O(N + M) zero hash memory. Ideal for B+ Tree ordered scans.',
  };

  return (
    <section className="viz-root" aria-label="SQL Query Execution Pipeline">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">SQL Query Execution Pipeline &amp; Join Planner</h3>
          <p className="viz-sub">Logical SQL declares what you want; PostgreSQL’s Planner chooses physical scans, joins, and Buffer Pool pages.</p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button type="button" className="chip" aria-pressed={hasIndex} onClick={() => setHasIndex((v) => !v)}>
            B+ Tree Index: {hasIndex ? 'ON' : 'OFF'}
          </button>
          <button type="button" className="chip" aria-pressed={joinAlgo === 'hash'} onClick={() => setJoinAlgo('hash')}>Hash Join</button>
          <button type="button" className="chip" aria-pressed={joinAlgo === 'nested'} onClick={() => setJoinAlgo('nested')}>Nested Loop</button>
          <button type="button" className="chip" aria-pressed={joinAlgo === 'merge'} onClick={() => setJoinAlgo('merge')}>Merge Join</button>
        </div>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <pre className="code-block">{`EXPLAIN (ANALYZE, BUFFERS)\nSELECT u.name, o.total_paise FROM users u\nJOIN orders o ON o.user_id = u.id WHERE u.age > 25;`}</pre>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '10px' }}>
          {[
            ['1. Parser', 'SQL → Syntax Tree'],
            ['2. Rewriter', 'Views & rules expanded'],
            ['3. Planner / Opt', hasIndex ? 'Picked B+ Tree + ' + joinAlgo : 'Forced Seq Scan + ' + joinAlgo],
            ['4. Executor', 'Pulls rows iterator-by-iterator'],
            ['5. Buffer Pool / WAL', '8 KB heap pages + crash log'],
          ].map(([title, sub]) => (
            <div key={title} className="panel-subtle" style={{ borderTop: '3px solid var(--accent-secondary)' }}>
              <strong className="mono" style={{ fontSize: '0.78rem' }}>{title}</strong>
              <p style={{ fontSize: '0.75rem', color: 'var(--ink-muted)', marginTop: '4px' }}>{sub}</p>
            </div>
          ))}
        </div>

        <div className="split-2">
          <div className="panel-subtle" style={{ borderLeft: `4px solid ${hasIndex ? 'var(--ok)' : 'var(--bad)'}` }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>ESTIMATED SCAN PATH</div>
            <strong style={{ display: 'block', marginTop: '4px', fontSize: '0.9rem' }}>{scanCost}</strong>
          </div>
          <div className="panel-subtle" style={{ borderLeft: '4px solid var(--accent-secondary)' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>JOIN STRATEGY</div>
            <p style={{ fontSize: '0.82rem', marginTop: '4px' }}>{joinDesc[joinAlgo]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
