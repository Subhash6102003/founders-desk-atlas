import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

interface ArrayStep {
  title: string;
  sentence: string;
  activeIdx: number | null;
  visited: number[];
  values: (number | null)[];
  formula: string;
  highlightMode: 'none' | 'read' | 'write' | 'alloc';
}

const STEPS: ArrayStep[] = [
  {
    title: '1. Reserve 4 contiguous 4-byte slots',
    sentence: 'An array reserves one unbroken block of memory so every element sits right next to its neighbor.',
    activeIdx: null,
    visited: [],
    values: [14, 28, 42, 56],
    formula: 'int[] scores = {14, 28, 42, 56};  // base = 0x1000, stride = 4 B',
    highlightMode: 'alloc',
  },
  {
    title: '2. Compute scores[2] directly in one step',
    sentence: 'To read index 2, the CPU multiplies 2 × 4 bytes and adds the base address instead of scanning slots 0 and 1.',
    activeIdx: 2,
    visited: [],
    values: [14, 28, 42, 56],
    formula: 'address = 0x1000 + (2 × 4) = 0x1008  →  42',
    highlightMode: 'read',
  },
  {
    title: '3. Neighboring elements sit in the same cache line',
    sentence: 'Reading slot 2 also brings slots 0, 1, and 3 close to the CPU, making sequential loops fast.',
    activeIdx: 3,
    visited: [0, 1, 2],
    values: [14, 28, 42, 56],
    formula: '0x1000..0x100F  (16 bytes — fits inside one 64-byte L1 cache line)',
    highlightMode: 'read',
  },
  {
    title: '4. Overwrite scores[1] in place',
    sentence: 'Updating an element writes straight to address 0x1004 without shifting any other slot.',
    activeIdx: 1,
    visited: [],
    values: [14, 30, 42, 56],
    formula: 'scores[1] = 30;  // writes directly to 0x1004',
    highlightMode: 'write',
  },
  {
    title: '5. Why fixed size has a trade-off',
    sentence: 'If you need a 5th element beyond capacity, a dynamic array must allocate a bigger block and copy the existing items.',
    activeIdx: null,
    visited: [0, 1, 2, 3],
    values: [14, 30, 42, 56, 70],
    formula: 'new block (cap > 4) → copy [14, 30, 42, 56] → append 70',
    highlightMode: 'alloc',
  },
];

const ADDRS = ['0x1000', '0x1004', '0x1008', '0x100C', '0x2010'];

/** Section 4 & 6 compliant Home demo: learner-controlled array in memory (no endless motion). */
export function ArrayMemoryDemo() {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const step = STEPS[stepIdx];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= STEPS.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStepIdx((s) => Math.min(STEPS.length - 1, s + 1)), 1900);
    return () => window.clearTimeout(id);
  }, [playing, stepIdx]);

  return (
    <section className="viz-root" aria-label="Interactive Array in Memory Demo">
      <div className="viz-header">
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
            <span className="tag tag-accent mono">Guided walkthrough</span>
            <span className="tag mono">Simulated addresses</span>
            <span className="mono tabular" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
              Step {stepIdx + 1} / {STEPS.length}
            </span>
          </div>
          <h2 className="viz-title">Working demo: an array in memory</h2>
          <p className="viz-sub">
            Worked input: <code className="mono">int[] scores = {'{14, 28, 42, 56}'};</code> (4 bytes each, starting at <code className="mono">0x1000</code>).
          </p>
        </div>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Diagram stacked above explanation on phones, side-by-side on desktop */}
        <div className="split-2" style={{ alignItems: 'center' }}>
          {/* Visual Memory Boxes */}
          <div
            style={{
              border: '1px solid var(--border-hairline)',
              borderRadius: '14px',
              background: 'var(--spot-bg)',
              padding: '18px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'center' }}>
              {step.values.map((val, idx) => {
                const isAct = step.activeIdx === idx;
                const isVis = step.visited.includes(idx);
                const isNewBlock = idx === 4;
                const isInitialReserve = stepIdx === 0 && !isNewBlock;
                const borderColor = isAct
                  ? '#d4f25f'
                  : isNewBlock
                  ? '#38bdf8'
                  : isVis
                  ? '#b9adf0'
                  : isInitialReserve
                  ? 'rgba(212, 242, 95, 0.55)'
                  : 'rgba(255,255,255,0.22)';
                return (
                  <div
                    key={`${idx}-${isNewBlock ? 'new' : 'old'}`}
                    style={{
                      minWidth: '78px',
                      flex: '1 1 78px',
                      maxWidth: '104px',
                      border: `2px solid ${borderColor}`,
                      borderRadius: '12px',
                      background: isAct ? 'rgba(212, 242, 95, 0.16)' : isVis ? 'rgba(185, 173, 240, 0.14)' : '#181a1f',
                      padding: '10px 8px',
                      textAlign: 'center',
                      fontFamily: 'var(--font-mono)',
                    }}
                  >
                    <div style={{ fontSize: '0.62rem', color: isNewBlock ? '#7dd3fc' : 'rgba(255,255,255,0.58)' }}>
                      {isNewBlock ? 'NEW 0x2010' : ADDRS[idx]}
                    </div>
                    <div
                      className="display tabular"
                      style={{ fontSize: '1.35rem', fontWeight: 700, color: '#ffffff', margin: '4px 0' }}
                    >
                      {val}
                    </div>
                    <div style={{ fontSize: '0.66rem', color: isAct ? '#d4f25f' : 'rgba(255,255,255,0.68)' }}>
                      index [{idx}]
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mono" style={{ fontSize: '0.72rem', color: '#d4f25f', textAlign: 'center', overflowWrap: 'anywhere' }}>
              {step.formula}
            </div>

            {/* Explicit Legend */}
            <div className="mono" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', fontSize: '0.64rem', color: 'rgba(255,255,255,0.72)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '3px', border: '2px solid #d4f25f' }} /> Active slot
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '3px', border: '2px solid #b9adf0' }} /> Nearby / copied
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '3px', border: '2px solid #38bdf8' }} /> New larger block
              </span>
            </div>
          </div>

          {/* One-sentence Explanation Beside Diagram */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="panel-subtle" style={{ borderLeft: '4px solid var(--accent)' }}>
              <h3 className="display" style={{ fontSize: '1.08rem', fontWeight: 700 }}>{step.title}</h3>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)', marginTop: '6px', lineHeight: 1.55 }}>
                {step.sentence}
              </p>
            </div>

            {/* Required Controls: Play, Pause, Back, Next, Reset */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="group" aria-label="Array demo playback controls">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={stepIdx === 0}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((s) => Math.max(0, s - 1));
                }}
              >
                <ChevronLeft size={14} /> Back
              </button>
              <button
                type="button"
                className="btn btn-accent btn-sm"
                onClick={() => {
                  if (stepIdx >= STEPS.length - 1 && !playing) {
                    setStepIdx(0);
                    setPlaying(true);
                  } else {
                    setPlaying((p) => !p);
                  }
                }}
              >
                {playing ? <Pause size={14} /> : <Play size={14} />}
                {playing ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={stepIdx >= STEPS.length - 1}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((s) => Math.min(STEPS.length - 1, s + 1));
                }}
              >
                Next <ChevronRight size={14} />
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(0);
                }}
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
