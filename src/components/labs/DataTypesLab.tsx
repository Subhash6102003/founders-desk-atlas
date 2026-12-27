import { useState } from 'react';
import { DATA_TYPES } from '../../data/languagesAndStacks';

const SCENARIOS = [
  { id: 'money', label: 'Store Price / Balance', pick: 'int64 minor units (paise/cents) or DECIMAL', why: 'Float64 introduces binary rounding drift (0.1 + 0.2 !== 0.3).' },
  { id: 'lookup', label: 'Fast User Lookup by Email', pick: 'Hash Map (RAM) or Unique B+ Tree Index (DB)', why: 'O(1) / ~3 disk hops instead of scanning millions of rows.' },
  { id: 'range', label: 'Orders Between Two Dates', pick: 'B+ Tree / Ordered Map', why: 'Hash maps cannot scan sorted ranges efficiently.' },
  { id: 'topk', label: 'Top 10 Trending Posts', pick: 'Min-Heap (size K = 10)', why: 'O(n log k) memory-bounded instead of sorting everything.' },
  { id: 'autocomplete', label: 'Search-as-You-Type Prefix', pick: 'Trie / Radix Tree', why: 'O(L) prefix traversal independent of dictionary size.' },
  { id: 'flags', label: '10M Daily Active User Flags', pick: 'Bitset / Bitmap (1 bit/user)', why: '10M flags fit in ~1.25 MB instead of 80+ MB of booleans!' },
  { id: 'lru', label: 'LRU Cache Eviction', pick: 'Hash Map + Doubly Linked List', why: 'O(1) lookup + O(1) move-to-front node splice.' },
  { id: 'absent', label: 'Skip Non-Existent Disk Reads', pick: 'Bloom Filter', why: 'Zero false negatives at ~10 bits/key.' },
];

export function DataTypesLab() {
  const [kindFilter, setKindFilter] = useState<'All' | 'Primitive' | 'Collection' | 'Specialized'>('All');
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [priceA, setPriceA] = useState(0.1);
  const [priceB, setPriceB] = useState(0.2);

  const floatSum = priceA + priceB;
  const exactSum = (Math.round(priceA * 100) + Math.round(priceB * 100)) / 100;
  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const rows = kindFilter === 'All' ? DATA_TYPES : DATA_TYPES.filter((d) => d.kind === kindFilter);

  return (
    <section className="viz-root" aria-label="Data Types and Scenario Picker">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Data Types & Scenario Recommender</h3>
          <p className="viz-sub">Byte cost, RAM layout, Big-O guarantees, and exact rules on what to choose for every scenario.</p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(['All', 'Primitive', 'Collection', 'Specialized'] as const).map((k) => (
            <button key={k} type="button" className="chip" aria-pressed={kindFilter === k} onClick={() => setKindFilter(k)}>
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div className="split-2">
          <div className="panel-subtle">
            <h4 className="panel-title" style={{ marginBottom: '10px' }}>Which Data Type Should I Pick?</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
              {SCENARIOS.map((s) => (
                <button key={s.id} type="button" className="chip" aria-pressed={scenarioId === s.id} onClick={() => setScenarioId(s.id)}>
                  {s.label}
                </button>
              ))}
            </div>
            <p style={{ fontSize: '0.9rem' }}>
              <strong>Use:</strong> <span className="tag tag-accent">{scenario.pick}</span>
            </p>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '6px' }}>{scenario.why}</p>
          </div>

          <div className="panel-subtle">
            <h4 className="panel-title" style={{ marginBottom: '10px' }}>Live IEEE-754 Float Money Trap</h4>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '10px' }}>
              <input type="number" step="0.1" className="input mono" value={priceA} onChange={(e) => setPriceA(Number(e.target.value))} style={{ width: '90px' }} />
              <span className="mono">+</span>
              <input type="number" step="0.1" className="input mono" value={priceB} onChange={(e) => setPriceB(Number(e.target.value))} style={{ width: '90px' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.82rem' }} className="mono tabular">
              <div>float64 result: <strong style={{ color: floatSum === exactSum ? 'var(--ok)' : 'var(--bad)' }}>{String(floatSum)}</strong></div>
              <div>integer cents/paise: <strong style={{ color: 'var(--ok)' }}>{exactSum.toFixed(2)}</strong> ({Math.round(priceA * 100) + Math.round(priceB * 100)} minor units)</div>
            </div>
          </div>
        </div>

        <div className="directory-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Bytes / Overhead</th>
                <th>Lookup</th>
                <th>Insert</th>
                <th>Use When</th>
                <th>Avoid When</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((dt) => (
                <tr key={dt.id}>
                  <td>
                    <strong>{dt.name}</strong>
                    <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{dt.layout}</div>
                  </td>
                  <td className="mono tabular">{dt.bytesOrOverhead}</td>
                  <td className="mono tabular">{dt.lookupTime}</td>
                  <td className="mono tabular">{dt.insertTime}</td>
                  <td style={{ fontSize: '0.82rem' }}>{dt.useWhen}</td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    {dt.avoidWhen}
                    {dt.warning && <div className="tag tag-bad" style={{ marginTop: '4px' }}>{dt.warning}</div>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
