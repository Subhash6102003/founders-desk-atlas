import { useState } from 'react';
import { Plus, ArrowDown, RotateCcw } from 'lucide-react';

function heapPush(arr: number[], val: number): number[] {
  const next = [...arr, val];
  let i = next.length - 1;
  while (i > 0) {
    const p = Math.floor((i - 1) / 2);
    if (next[p] <= next[i]) break;
    [next[p], next[i]] = [next[i], next[p]];
    i = p;
  }
  return next;
}

function heapPop(arr: number[]): number[] {
  if (arr.length <= 1) return [];
  const next = [...arr];
  next[0] = next.pop()!;
  let i = 0;
  while (true) {
    const l = 2 * i + 1;
    const r = 2 * i + 2;
    let smallest = i;
    if (l < next.length && next[l] < next[smallest]) smallest = l;
    if (r < next.length && next[r] < next[smallest]) smallest = r;
    if (smallest === i) break;
    [next[i], next[smallest]] = [next[smallest], next[i]];
    i = smallest;
  }
  return next;
}

export function HeapBTreeLab() {
  const [heap, setHeap] = useState<number[]>([8, 14, 19, 32, 21, 45, 29]);
  const [val, setVal] = useState(5);
  const [rowsCount, setRowsCount] = useState(10_000_000);
  const [note, setNote] = useState('Min-Heap stores a complete binary tree FLAT inside an array: left = 2i + 1, right = 2i + 2.');

  const scanPages = Math.ceil(rowsCount / 100);
  const btreeHops = Math.max(2, Math.ceil(Math.log(rowsCount) / Math.log(300)));

  const positions = [
    { x: 260, y: 34 },
    { x: 140, y: 102 },
    { x: 380, y: 102 },
    { x: 80, y: 170 },
    { x: 200, y: 170 },
    { x: 320, y: 170 },
    { x: 440, y: 170 },
    { x: 50, y: 230 },
    { x: 110, y: 230 },
    { x: 170, y: 230 },
    { x: 230, y: 230 },
  ];

  const handlePush = () => {
    if (heap.length >= 11) return setNote('Demo tree holds 11 nodes — extract min or Reset.');
    const v = Number.isFinite(val) ? val : 10;
    setHeap(heapPush(heap, v));
    setNote(`Inserted ${v} at end then sifted UP while parent > child. Time: O(log n). Min is always index 0!`);
    setVal((prev) => (prev * 7 + 3) % 50);
  };

  const handlePop = () => {
    if (heap.length === 0) return setNote('Heap is empty.');
    const min = heap[0];
    setHeap(heapPop(heap));
    setNote(`Extracted MIN = ${min} from index 0, moved last leaf to root, and sifted DOWN. Time: O(log n).`);
  };

  return (
    <section className="viz-root" aria-label="Binary Heap and B+ Tree Index Lab">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Binary Heap (Tree ↔ Backing Array) & B+ Tree DB Index</h3>
          <p className="viz-sub">See how heaps drop child pointers completely, and why PostgreSQL/MySQL B+ Trees crush full table scans.</p>
        </div>
      </div>
      <div className="viz-body split-2">
        <div>
          <div className="viz-controls">
            <input
              type="number"
              className="input"
              value={val}
              aria-label="Heap value"
              onChange={(e) => setVal(Number(e.target.value))}
              style={{ width: '80px', fontFamily: 'var(--font-mono)' }}
            />
            <button type="button" className="btn btn-primary btn-sm" onClick={handlePush}>
              <Plus size={14} /> Push
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handlePop}>
              <ArrowDown size={14} /> Extract Min
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setHeap([8, 14, 19, 32, 21, 45, 29])}>
              <RotateCcw size={14} />
            </button>
          </div>

          <svg viewBox="0 0 520 265" style={{ width: '100%', border: '1px solid var(--border-hairline)', borderRadius: '6px', background: 'var(--bg-canvas)' }}>
            {heap.map((_, i) => {
              if (i === 0 || !positions[i]) return null;
              const p = Math.floor((i - 1) / 2);
              return (
                <line
                  key={`edge-${i}`}
                  x1={positions[p].x}
                  y1={positions[p].y}
                  x2={positions[i].x}
                  y2={positions[i].y}
                  stroke="var(--border-strong)"
                  strokeWidth="1.5"
                />
              );
            })}
            {heap.map((v, i) => {
              const pos = positions[i];
              if (!pos) return null;
              return (
                <g key={`node-${i}`}>
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r={20}
                    fill={i === 0 ? 'var(--accent)' : 'var(--bg-surface)'}
                    stroke={i === 0 ? 'var(--accent)' : 'var(--ink-primary)'}
                    strokeWidth="1.5"
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 4}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize="12"
                    fontWeight="600"
                    fill={i === 0 ? '#FFFFFF' : 'var(--ink-primary)'}
                  >
                    {v}
                  </text>
                  <text x={pos.x} y={pos.y + 33} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="var(--ink-muted)">
                    [{i}]
                  </text>
                </g>
              );
            })}
          </svg>

          <div style={{ display: 'flex', gap: '4px', marginTop: '10px', flexWrap: 'wrap' }}>
            {heap.map((v, i) => (
              <div key={`arr-${i}`} className={`ram-cell ${i === 0 ? 'active' : 'occupied'}`} style={{ minWidth: '40px', padding: '6px 4px' }}>
                <div className="ram-addr">[{i}]</div>
                <div className="ram-val" style={{ fontSize: '0.82rem' }}>{v}</div>
              </div>
            ))}
          </div>
          <p className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)', marginTop: '10px' }}>{note}</p>
        </div>

        <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <h4 className="panel-title">Why Databases Use B+ Trees (Not Binary Trees)</h4>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '4px' }}>
              Each 8 KB page holds ~300 routing keys. Adjust table size to compare random disk I/O pages read:
            </p>
          </div>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.82rem' }}>
            <span className="mono tabular">Table Rows: {rowsCount.toLocaleString()}</span>
            <input
              type="range"
              className="range"
              min={10000}
              max={100000000}
              step={100000}
              value={rowsCount}
              onChange={(e) => setRowsCount(Number(e.target.value))}
            />
          </label>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>Full Table Scan (Sequential)</span>
                <strong className="mono tabular" style={{ color: 'var(--bad)' }}>{scanPages.toLocaleString()} pages</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ background: 'var(--bad)', transform: 'scaleX(1)' }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>Binary Tree (~log₂ N hops)</span>
                <strong className="mono tabular">{Math.ceil(Math.log2(rowsCount))} hops</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ background: 'var(--warn)', transform: `scaleX(${Math.min(1, Math.log2(rowsCount) / 40)})` }} />
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                <span>B+ Tree Index (Fanout ~300)</span>
                <strong className="mono tabular" style={{ color: 'var(--ok)' }}>{btreeHops} page I/Os!</strong>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ background: 'var(--ok)', transform: `scaleX(${Math.min(1, btreeHops / 40)})` }} />
              </div>
            </div>
          </div>

          <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
            Bonus: B+ Tree leaf pages form a doubly linked list, so <code>BETWEEN</code> and <code>ORDER BY</code> scan cleanly across contiguous sorted ranges.
          </p>
        </div>
      </div>
    </section>
  );
}
