import { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

type AlgoKind = 'binary-search' | 'insertion-sort' | 'bfs-graph';

interface Frame {
  arr: number[];
  active: number[];
  secondary: number[];
  done: number[];
  line: number;
  note: string;
  targetIdx?: number;
  visitedEdges?: string[];
  frontier?: number[];
}

const PSEUDO: Record<AlgoKind, string[]> = {
  'binary-search': [
    'lo = 0; hi = n - 1',
    'while lo <= hi:',
    '    mid = lo + (hi - lo) // 2',
    '    if arr[mid] == target: return mid',
    '    elif arr[mid] < target: lo = mid + 1',
    '    else: hi = mid - 1',
    'return -1  // not found',
  ],
  'insertion-sort': [
    'for i in range(1, n):',
    '    key = arr[i]; j = i - 1',
    '    while j >= 0 and arr[j] > key:',
    '        arr[j + 1] = arr[j]; j -= 1',
    '    arr[j + 1] = key',
    'return arr  // sorted',
  ],
  'bfs-graph': [
    'q = [start]; seen = {start}',
    'while q not empty:',
    '  u = q.popleft()',
    '  for v in adj[u]:',
    '    if v not in seen:',
    '      seen.add(v); q.append(v)',
  ],
};

function buildBinarySearchFrames(arr: number[], target: number): Frame[] {
  const frames: Frame[] = [];
  let lo = 0;
  let hi = arr.length - 1;
  frames.push({ arr: [...arr], active: [], secondary: [lo, hi], done: [], line: 0, note: `Init search window [${lo}..${hi}] for target ${target}.` });
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    frames.push({ arr: [...arr], active: [mid], secondary: [lo, hi], done: [], line: 2, note: `Probe mid=${mid} (value ${arr[mid]}). Window [${lo}..${hi}].` });
    if (arr[mid] === target) {
      frames.push({ arr: [...arr], active: [mid], secondary: [], done: [mid], line: 3, note: `FOUND ${target} at index ${mid} in O(log n) steps!` });
      return frames;
    }
    if (arr[mid] < target) {
      frames.push({ arr: [...arr], active: [mid], secondary: [mid + 1, hi], done: [], line: 4, note: `${arr[mid]} < ${target} → discard left half, move lo = ${mid + 1}.` });
      lo = mid + 1;
    } else {
      frames.push({ arr: [...arr], active: [mid], secondary: [lo, mid - 1], done: [], line: 5, note: `${arr[mid]} > ${target} → discard right half, move hi = ${mid - 1}.` });
      hi = mid - 1;
    }
  }
  frames.push({ arr: [...arr], active: [], secondary: [], done: [], line: 6, note: `Target ${target} not present (lo > hi). Returned -1.` });
  return frames;
}

function buildInsertionSortFrames(input: number[]): Frame[] {
  const a = [...input];
  const frames: Frame[] = [{ arr: [...a], active: [], secondary: [], done: [0], line: 0, note: 'Index 0 starts trivially sorted.' }];
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    let j = i - 1;
    frames.push({ arr: [...a], active: [i], secondary: [], done: Array.from({ length: i }, (_, k) => k), line: 1, note: `Pick key = ${key} from index ${i}.` });
    while (j >= 0 && a[j] > key) {
      frames.push({ arr: [...a], active: [j], secondary: [j + 1], done: [], line: 2, note: `${a[j]} > ${key} → shift ${a[j]} right to index ${j + 1}.` });
      a[j + 1] = a[j];
      j--;
      frames.push({ arr: [...a], active: [j + 1], secondary: [], done: [], line: 3, note: `Shifted. Check next left element.` });
    }
    a[j + 1] = key;
    frames.push({ arr: [...a], active: [j + 1], secondary: [], done: Array.from({ length: i + 1 }, (_, k) => k), line: 4, note: `Placed key ${key} at sorted index ${j + 1}.` });
  }
  frames.push({ arr: [...a], active: [], secondary: [], done: a.map((_, k) => k), line: 5, note: 'Array completely sorted! Best case O(n) on nearly sorted data.' });
  return frames;
}

const GRAPH_NODES = [
  { id: 0, label: 'A', x: 75, y: 110 },
  { id: 1, label: 'B', x: 185, y: 45 },
  { id: 2, label: 'C', x: 185, y: 175 },
  { id: 3, label: 'D', x: 305, y: 45 },
  { id: 4, label: 'E', x: 305, y: 175 },
  { id: 5, label: 'F', x: 420, y: 110 },
];
const GRAPH_ADJ: Record<number, number[]> = {
  0: [1, 2],
  1: [0, 3, 4],
  2: [0, 4],
  3: [1, 5],
  4: [1, 2, 5],
  5: [3, 4],
};
const GRAPH_EDGES: [number, number][] = [
  [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [3, 5], [4, 5],
];

function buildBfsFrames(): Frame[] {
  const frames: Frame[] = [];
  const q: number[] = [0];
  const visited = new Set<number>([0]);
  const done: number[] = [];
  const edges: string[] = [];
  frames.push({ arr: [], active: [0], secondary: [], done: [], frontier: [...q], visitedEdges: [], line: 0, note: 'Seed FIFO queue with start node A.' });
  while (q.length > 0) {
    const u = q.shift()!;
    done.push(u);
    frames.push({ arr: [], active: [u], secondary: [], done: [...done], frontier: [...q], visitedEdges: [...edges], line: 2, note: `Pop ${GRAPH_NODES[u].label} from queue front — guarantees shortest edge count!` });
    for (const v of GRAPH_ADJ[u]) {
      if (!visited.has(v)) {
        visited.add(v);
        q.push(v);
        edges.push(`${Math.min(u, v)}-${Math.max(u, v)}`);
        frames.push({ arr: [], active: [u], secondary: [v], done: [...done], frontier: [...q], visitedEdges: [...edges], line: 5, note: `Discover unvisited ${GRAPH_NODES[v].label} from ${GRAPH_NODES[u].label}, push to queue back.` });
      }
    }
  }
  return frames;
}

export function AlgorithmPlayerLab() {
  const [algo, setAlgo] = useState<AlgoKind>('binary-search');
  const [target, setTarget] = useState(42);
  const [speedMs, setSpeedMs] = useState(650);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(0);

  const sortedSample = useMemo(() => [4, 11, 18, 25, 33, 42, 57, 68, 79, 91], []);
  const sortSample = useMemo(() => [48, 19, 64, 12, 35, 72, 26, 41], []);

  const frames = useMemo(() => {
    if (algo === 'binary-search') return buildBinarySearchFrames(sortedSample, target);
    if (algo === 'insertion-sort') return buildInsertionSortFrames(sortSample);
    return buildBfsFrames();
  }, [algo, target, sortedSample, sortSample]);

  const current = frames[Math.min(step, frames.length - 1)] ?? frames[0];

  useEffect(() => {
    setStep(0);
    setPlaying(false);
  }, [algo, target]);

  useEffect(() => {
    if (!playing) return;
    if (step >= frames.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStep((s) => Math.min(frames.length - 1, s + 1)), speedMs);
    return () => window.clearTimeout(timer);
  }, [playing, step, frames.length, speedMs]);

  return (
    <section className="viz-root" aria-label="Animated Algorithm and Pseudocode Player">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Step-by-Step Algorithm Player (Live Pseudocode Sync)</h3>
          <p className="viz-sub">Pause, scrub, step backward/forward, and watch the exact executing line highlight in real time.</p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button type="button" className="chip" aria-pressed={algo === 'binary-search'} onClick={() => setAlgo('binary-search')}>Binary Search</button>
          <button type="button" className="chip" aria-pressed={algo === 'insertion-sort'} onClick={() => setAlgo('insertion-sort')}>Insertion Sort</button>
          <button type="button" className="chip" aria-pressed={algo === 'bfs-graph'} onClick={() => setAlgo('bfs-graph')}>Graph BFS</button>
        </div>
      </div>

      <div className="viz-body split-2" style={{ alignItems: 'start' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {algo === 'binary-search' && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Target:</span>
              {[11, 42, 68, 91, 50].map((t) => (
                <button key={t} type="button" className="chip" aria-pressed={target === t} onClick={() => setTarget(t)}>{t}</button>
              ))}
            </div>
          )}

          {algo === 'bfs-graph' ? (
            <svg viewBox="0 0 490 220" style={{ width: '100%', border: '1px solid var(--border-hairline)', borderRadius: '14px', background: 'var(--bg-subtle)' }}>
              {GRAPH_EDGES.map(([u, v]) => {
                const key = `${Math.min(u, v)}-${Math.max(u, v)}`;
                const hi = current.visitedEdges?.includes(key);
                return (
                  <line
                    key={key}
                    x1={GRAPH_NODES[u].x}
                    y1={GRAPH_NODES[u].y}
                    x2={GRAPH_NODES[v].x}
                    y2={GRAPH_NODES[v].y}
                    stroke={hi ? 'var(--accent)' : 'var(--border-strong)'}
                    strokeWidth={hi ? 3 : 1.5}
                  />
                );
              })}
              {GRAPH_NODES.map((n) => {
                const isAct = current.active.includes(n.id);
                const isSec = current.secondary.includes(n.id);
                const isDone = current.done.includes(n.id);
                const fill = isAct
                  ? 'var(--accent)'
                  : isSec
                  ? 'var(--accent-secondary)'
                  : isDone
                  ? 'var(--spot-bg)'
                  : 'var(--bg-surface)';
                const txt = isAct || isSec ? '#141517' : isDone ? '#FFFFFF' : 'var(--ink-primary)';
                return (
                  <g key={n.id}>
                    <circle cx={n.x} cy={n.y} r={22} fill={fill} stroke="var(--ink-primary)" strokeWidth={1.5} />
                    <text x={n.x} y={n.y + 5} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="13" fontWeight="700" fill={txt}>{n.label}</text>
                  </g>
                );
              })}
            </svg>
          ) : algo === 'insertion-sort' ? (
            <div style={{ height: '210px', display: 'flex', alignItems: 'flex-end', gap: '8px', padding: '18px 14px 12px', border: '1px solid var(--border-hairline)', borderRadius: '14px', background: 'var(--bg-subtle)' }}>
              {current.arr.map((v, i) => {
                const isAct = current.active.includes(i);
                const isSec = current.secondary.includes(i);
                const isDone = current.done.includes(i);
                const bg = isAct ? 'var(--accent)' : isSec ? 'var(--accent-secondary)' : isDone ? 'var(--spot-bg)' : 'var(--border-strong)';
                return (
                  <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px', height: '100%', justifyContent: 'flex-end' }}>
                    <span className="mono tabular" style={{ fontSize: '0.7rem', color: 'var(--ink-secondary)' }}>{v}</span>
                    <div style={{ width: '100%', height: `${Math.max(12, (v / 80) * 145)}px`, background: bg, borderRadius: '6px 6px 2px 2px', transition: 'height 180ms var(--ease-native), background-color 150ms' }} />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="ram-grid" style={{ gridTemplateColumns: 'repeat(5, minmax(0, 1fr))' }}>
              {current.arr.map((v, i) => {
                const isDone = current.done.includes(i);
                const isAct = current.active.includes(i);
                const isBound = current.secondary.includes(i);
                return (
                  <div
                    key={i}
                    className={`ram-cell ${isDone || isAct ? 'active' : isBound ? 'visited' : 'occupied'}`}
                  >
                    <div className="ram-addr">[{i}]</div>
                    <div className="ram-val">{v}</div>
                    <div className="ram-ptr">{isDone ? 'FOUND' : isAct ? 'MID' : isBound ? 'BOUND' : ''}</div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Playback Controls */}
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
            <button type="button" className="btn btn-secondary btn-sm" disabled={step === 0} onClick={() => { setPlaying(false); setStep((s) => Math.max(0, s - 1)); }} aria-label="Step back">
              <ChevronLeft size={14} />
            </button>
            <button type="button" className="btn btn-accent btn-sm" onClick={() => { if (step >= frames.length - 1) setStep(0); setPlaying((p) => !p); }}>
              {playing ? <Pause size={14} /> : <Play size={14} />}
              {playing ? 'Pause' : 'Play'}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" disabled={step >= frames.length - 1} onClick={() => { setPlaying(false); setStep((s) => Math.min(frames.length - 1, s + 1)); }} aria-label="Step forward">
              <ChevronRight size={14} />
            </button>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setPlaying(false); setStep(0); }}>
              <RotateCcw size={14} />
            </button>
            <select className="select" aria-label="Animation speed" value={speedMs} onChange={(e) => setSpeedMs(Number(e.target.value))} style={{ width: '96px', padding: '5px 8px', fontSize: '0.78rem' }}>
              <option value={1000}>0.6× Slow</option>
              <option value={650}>1× Normal</option>
              <option value={300}>2× Fast</option>
            </select>
            <span className="mono tabular" style={{ marginLeft: 'auto', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
              Step {step + 1} / {frames.length}
            </span>
          </div>

          <input
            type="range"
            className="range"
            aria-label="Scrub algorithm timeline"
            min={0}
            max={frames.length - 1}
            value={step}
            onChange={(e) => { setPlaying(false); setStep(Number(e.target.value)); }}
          />

          <p className="panel-subtle mono" style={{ fontSize: '0.79rem', color: 'var(--ink-primary)' }}>
            {current.note}
            {algo === 'bfs-graph' && current.frontier && (
              <span style={{ display: 'block', marginTop: '4px', color: 'var(--ink-muted)' }}>
                Queue frontier: [{current.frontier.map((id) => GRAPH_NODES[id].label).join(', ') || 'empty'}]
              </span>
            )}
          </p>
        </div>

        {/* Synchronized Pseudocode Highlight */}
        <div className="bento-card-dark" style={{ padding: '18px' }}>
          <div className="mono" style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--spot-muted)', marginBottom: '10px' }}>
            Executing Pseudocode
          </div>
          <pre className="code-block" style={{ background: 'transparent', padding: 0 }}>
            {PSEUDO[algo].map((ln, idx) => (
              <span key={ln} className={`code-line ${current.line === idx ? 'active' : ''}`}>
                {`${idx + 1}`.padStart(2, '0')}  {ln}
              </span>
            ))}
          </pre>
        </div>
      </div>
    </section>
  );
}
