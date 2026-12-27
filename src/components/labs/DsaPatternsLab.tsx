import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DSA_PATTERNS } from '../../data/languagesAndStacks';

const WINDOW_ARR = [2, 1, 5, 1, 3, 2, 8, 1];
const K = 3;

export function DsaPatternsLab() {
  const [selectedId, setSelectedId] = useState(DSA_PATTERNS[0].id);
  const [query, setQuery] = useState('');
  const [winStart, setWinStart] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DSA_PATTERNS;
    return DSA_PATTERNS.filter((p) =>
      `${p.name} ${p.trigger} ${p.canonicalProblems.join(' ')}`.toLowerCase().includes(q)
    );
  }, [query]);

  const active = DSA_PATTERNS.find((p) => p.id === selectedId) ?? DSA_PATTERNS[0];
  const windowSum = WINDOW_ARR.slice(winStart, winStart + K).reduce((a, b) => a + b, 0);
  const maxSoFar = useMemo(() => {
    let best = 0;
    for (let i = 0; i <= winStart; i++) {
      best = Math.max(best, WINDOW_ARR.slice(i, i + K).reduce((a, b) => a + b, 0));
    }
    return best;
  }, [winStart]);

  return (
    <section className="viz-root" aria-label="16 DSA Patterns Lab">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">All 16 DSA Patterns & Live Sliding Window Stepper</h3>
          <p className="viz-sub">See the exact wording trigger → deploy the right invariant template → avoid memorizing random answers.</p>
        </div>
        <input
          type="search"
          className="input"
          placeholder="Filter pattern or problem (e.g. 'median', 'cycle', 'DP')..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ maxWidth: '280px' }}
        />
      </div>

      <div className="viz-body">
        <div className="panel-subtle" style={{ marginBottom: '20px' }}>
          <div className="panel-header" style={{ marginBottom: '10px' }}>
            <span className="panel-title">Live Sliding Window (Max Sum Subarray of Size K = {K})</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={winStart === 0}
                onClick={() => setWinStart((s) => Math.max(0, s - 1))}
              >
                <ChevronLeft size={14} /> Prev
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                disabled={winStart >= WINDOW_ARR.length - K}
                onClick={() => setWinStart((s) => Math.min(WINDOW_ARR.length - K, s + 1))}
              >
                Slide Right <ChevronRight size={14} />
              </button>
            </div>
          </div>

          <div className="ram-grid" style={{ marginBottom: '10px' }}>
            {WINDOW_ARR.map((num, idx) => {
              const inside = idx >= winStart && idx < winStart + K;
              return (
                <div key={idx} className={`ram-cell ${inside ? 'active' : ''}`}>
                  <div className="ram-addr">idx[{idx}]</div>
                  <div className="ram-val">{num}</div>
                  <div className="ram-ptr">{idx === winStart ? 'L' : idx === winStart + K - 1 ? 'R' : inside ? 'in' : ''}</div>
                </div>
              );
            })}
          </div>
          <p className="mono tabular" style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
            Window [{winStart}..{winStart + K - 1}] Sum = <strong>{windowSum}</strong> · Best so far = <strong>{maxSoFar}</strong>
            {winStart > 0 && ` (Reused previous sum: −${WINDOW_ARR[winStart - 1]} + ${WINDOW_ARR[winStart + K - 1]} in O(1)!)`}
          </p>
        </div>

        <div className="split-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '420px', overflowY: 'auto' }}>
            {filtered.length === 0 ? (
              <div className="state-panel">
                <p style={{ fontSize: '0.85rem', marginBottom: '8px' }}>No patterns match "{query}".</p>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setQuery('')}>
                  Clear filter
                </button>
              </div>
            ) : (
              filtered.map((pat) => (
                <button
                  key={pat.id}
                  type="button"
                  onClick={() => setSelectedId(pat.id)}
                  className={`school-nav-item ${active.id === pat.id ? 'active' : ''}`}
                  style={{ border: '1px solid var(--border-hairline)', flexDirection: 'column', alignItems: 'flex-start', gap: '3px', padding: '10px 12px' }}
                >
                  <div style={{ display: 'flex', width: '100%', justifyContent: 'space-between', gap: '8px' }}>
                    <strong>{pat.name}</strong>
                    <span className="mono" style={{ fontSize: '0.72rem' }}>{pat.timeComplexity}</span>
                  </div>
                  <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{pat.trigger}</span>
                </button>
              ))
            )}
          </div>

          <article className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <header>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                <h4 className="serif" style={{ fontSize: '1.25rem' }}>{active.name}</h4>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <span className="tag tag-accent">Time {active.timeComplexity}</span>
                  <span className="tag">Space {active.spaceComplexity}</span>
                </div>
              </div>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: '6px' }}>
                <strong>Trigger:</strong> {active.trigger}
              </p>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: '4px' }}>
                <strong>Core Idea:</strong> {active.idea}
              </p>
            </header>

            <pre className="code-block">{active.templateCode}</pre>

            <div>
              <div className="mono" style={{ fontSize: '0.72rem', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                Canonical Problems
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {active.canonicalProblems.map((prob) => (
                  <span key={prob} className="tag">{prob}</span>
                ))}
              </div>
            </div>

            <p className="panel-subtle" style={{ fontSize: '0.8rem', borderLeft: '3px solid var(--warn)' }}>
              <strong>Common Pitfall:</strong> {active.pitfall}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
