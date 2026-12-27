import { useState } from 'react';

interface RuntimeRow {
  id: string;
  name: string;
  pipeline: string[];
  memory: string;
  latencyScore: number; // higher = faster predictable p99
  ramEfficiency: number; // higher = lighter footprint
  devSpeed: number;
  bestFor: string;
}

const RUNTIMES: RuntimeRow[] = [
  { id: 'cpp', name: 'C++20', pipeline: ['Source (.cpp)', 'Clang / GCC AOT', 'Native Machine Code', 'OS Kernel (RAII)'], memory: 'Manual / RAII smart ptrs — zero GC', latencyScore: 98, ramEfficiency: 96, devSpeed: 42, bestFor: 'Game engines, browsers, CUDA/AI kernels, HFT' },
  { id: 'rust', name: 'Rust', pipeline: ['Source (.rs)', 'Borrow Checker + LLVM', 'Native Machine Code', 'Deterministic Drop'], memory: 'Compile-time ownership — zero GC', latencyScore: 96, ramEfficiency: 95, devSpeed: 54, bestFor: 'Infra, CLIs, WASM, Tauri desktop, safety-critical DBs' },
  { id: 'go', name: 'Go', pipeline: ['Source (.go)', 'Fast Go Compiler', 'Static Binary', 'Goroutine M:N + GC'], memory: 'Low-pause concurrent GC (~1 ms)', latencyScore: 86, ramEfficiency: 82, devSpeed: 84, bestFor: 'Kubernetes, Docker, Terraform, high-QPS APIs' },
  { id: 'java', name: 'Java 21', pipeline: ['Source (.java)', 'javac → Bytecode', 'JVM JIT (C2)', 'ZGC / G1 Heap'], memory: 'Tracing GC (sub-ms ZGC; larger RSS)', latencyScore: 78, ramEfficiency: 52, devSpeed: 74, bestFor: 'Enterprise backends, Kafka/Flink/Spark, banking' },
  { id: 'node', name: 'Node.js / TS', pipeline: ['Source (.ts)', 'Type Erase → JS', 'V8 JIT + libuv', 'Event Loop + GC'], memory: 'Single-thread V8 heap GC', latencyScore: 68, ramEfficiency: 64, devSpeed: 90, bestFor: 'Full-stack web APIs, BFFs, realtime I/O' },
  { id: 'python', name: 'Python 3.12', pipeline: ['Source (.py)', 'Bytecode (.pyc)', 'CPython VM', 'C/CUDA Extensions'], memory: 'Refcount + cyclic GC (GIL)', latencyScore: 42, ramEfficiency: 56, devSpeed: 95, bestFor: 'AI/ML/PyTorch, data pipelines, FastAPI glue' },
];

export function RuntimeCompareLab() {
  const [leftId, setLeftId] = useState('java');
  const [rightId, setRightId] = useState('cpp');

  const left = RUNTIMES.find((r) => r.id === leftId) ?? RUNTIMES[3];
  const right = RUNTIMES.find((r) => r.id === rightId) ?? RUNTIMES[0];

  return (
    <section className="viz-root" aria-label="Language Runtime Comparator">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Runtime Execution Comparator (Java vs. C++ vs. Rust vs. Go…)</h3>
          <p className="viz-sub">Illustrative relative profiles showing compilation pipeline, memory cleanup model, and tail-latency vs. velocity trade-offs.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
          <select className="select" aria-label="Left runtime" value={leftId} onChange={(e) => setLeftId(e.target.value)} style={{ width: '140px' }}>
            {RUNTIMES.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
          <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>vs</span>
          <select className="select" aria-label="Right runtime" value={rightId} onChange={(e) => setRightId(e.target.value)} style={{ width: '140px' }}>
            {RUNTIMES.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
          </select>
        </div>
      </div>

      <div className="viz-body split-2">
        {[left, right].map((rt, sideIdx) => (
          <article key={`${rt.id}-${sideIdx}`} className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <h4 className="serif" style={{ fontSize: '1.35rem' }}>{rt.name}</h4>
              <span className={`tag ${sideIdx === 0 ? 'tag-accent' : ''}`}>{rt.memory.split('—')[0]}</span>
            </header>

            <ol style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {rt.pipeline.map((step, i) => (
                <li
                  key={step}
                  style={{
                    padding: '8px 10px',
                    border: '1px solid var(--border-hairline)',
                    borderRadius: '4px',
                    background: 'var(--bg-surface)',
                    fontSize: '0.82rem',
                    fontFamily: 'var(--font-mono)',
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span>{i + 1}. {step}</span>
                </li>
              ))}
            </ol>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
              {[
                ['Predictable p99 Speed', rt.latencyScore, sideIdx === 0 ? 'var(--accent)' : 'var(--viz-2)'],
                ['Memory Efficiency', rt.ramEfficiency, sideIdx === 0 ? 'var(--accent)' : 'var(--viz-2)'],
                ['Developer Velocity', rt.devSpeed, sideIdx === 0 ? 'var(--accent)' : 'var(--viz-2)'],
              ].map(([lbl, val, col]) => (
                <div key={String(lbl)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '3px' }}>
                    <span>{lbl}</span>
                    <span className="mono tabular">{val}/100</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ background: String(col), transform: `scaleX(${Number(val) / 100})` }} />
                  </div>
                </div>
              ))}
            </div>

            <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
              <strong>Memory:</strong> {rt.memory}
              <br />
              <strong>Best For:</strong> {rt.bestFor}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
