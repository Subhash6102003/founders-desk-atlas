import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { renderInlineCode } from './WorkflowEngine';

interface StackFrame {
  name: string;
  vars: { k: string; v: string; arrowTo?: string }[];
}

interface HeapObject {
  id: string;
  kind: string;
  fields: { k: string; v: string }[];
  highlight?: boolean;
}

interface TraceStep {
  line: number;
  note: string;
  stdout: string[];
  frames: StackFrame[];
  heap: HeapObject[];
}

interface TraceProgram {
  id: string;
  title: string;
  lang: string;
  code: string[];
  steps: TraceStep[];
}

const PROGRAMS: TraceProgram[] = [
  {
    id: 'java-restaurant',
    title: 'Java: Class → Heap Objects & Aliasing',
    lang: 'Java',
    code: [
      'Restaurant r1 = new Restaurant("Meghana", 4.5);',
      'Restaurant r2 = new Restaurant("Empire", 4.1);',
      'Restaurant alias = r1;   // SAME heap object!',
      'alias.rating = 4.9;      // mutates r1 too!',
      'System.out.println(r1.name + " -> " + r1.rating);',
    ],
    steps: [
      {
        line: 0,
        note: 'Creates a Restaurant object on the Heap (addr 0xA1) and stores ONLY its reference pointer inside main() Stack frame.',
        stdout: [],
        frames: [{ name: 'main() [STACK]', vars: [{ k: 'r1', v: 'ref', arrowTo: 'h1' }] }],
        heap: [{ id: 'h1', kind: 'Restaurant @0xA1', fields: [{ k: 'name', v: '"Meghana"' }, { k: 'rating', v: '4.5' }], highlight: true }],
      },
      {
        line: 1,
        note: 'Allocates a second independent object on Heap (@0xB2). `r1` and `r2` do NOT share state.',
        stdout: [],
        frames: [{ name: 'main() [STACK]', vars: [{ k: 'r1', v: 'ref', arrowTo: 'h1' }, { k: 'r2', v: 'ref', arrowTo: 'h2' }] }],
        heap: [
          { id: 'h1', kind: 'Restaurant @0xA1', fields: [{ k: 'name', v: '"Meghana"' }, { k: 'rating', v: '4.5' }] },
          { id: 'h2', kind: 'Restaurant @0xB2', fields: [{ k: 'name', v: '"Empire"' }, { k: 'rating', v: '4.1' }], highlight: true },
        ],
      },
      {
        line: 2,
        note: '`alias = r1` does NOT copy the object! It copies the arrow — BOTH variables point to `@0xA1` (aliasing).',
        stdout: [],
        frames: [{ name: 'main() [STACK]', vars: [{ k: 'r1', v: 'ref', arrowTo: 'h1' }, { k: 'r2', v: 'ref', arrowTo: 'h2' }, { k: 'alias', v: 'ref', arrowTo: 'h1' }] }],
        heap: [
          { id: 'h1', kind: 'Restaurant @0xA1', fields: [{ k: 'name', v: '"Meghana"' }, { k: 'rating', v: '4.5' }], highlight: true },
          { id: 'h2', kind: 'Restaurant @0xB2', fields: [{ k: 'name', v: '"Empire"' }, { k: 'rating', v: '4.1' }] },
        ],
      },
      {
        line: 3,
        note: 'Mutating `alias.rating = 4.9` updates `@0xA1` directly — so `r1.rating` is NOW 4.9 too!',
        stdout: [],
        frames: [{ name: 'main() [STACK]', vars: [{ k: 'r1', v: 'ref', arrowTo: 'h1' }, { k: 'r2', v: 'ref', arrowTo: 'h2' }, { k: 'alias', v: 'ref', arrowTo: 'h1' }] }],
        heap: [
          { id: 'h1', kind: 'Restaurant @0xA1', fields: [{ k: 'name', v: '"Meghana"' }, { k: 'rating', v: '4.9  ← changed!' }], highlight: true },
          { id: 'h2', kind: 'Restaurant @0xB2', fields: [{ k: 'name', v: '"Empire"' }, { k: 'rating', v: '4.1' }] },
        ],
      },
      {
        line: 4,
        note: 'Prints `Meghana -> 4.9`. Understanding Stack refs vs. Heap objects eliminates 80% of mutation bugs.',
        stdout: ['Meghana -> 4.9'],
        frames: [{ name: 'main() [STACK]', vars: [{ k: 'r1', v: 'ref', arrowTo: 'h1' }, { k: 'r2', v: 'ref', arrowTo: 'h2' }, { k: 'alias', v: 'ref', arrowTo: 'h1' }] }],
        heap: [
          { id: 'h1', kind: 'Restaurant @0xA1', fields: [{ k: 'name', v: '"Meghana"' }, { k: 'rating', v: '4.9' }], highlight: true },
          { id: 'h2', kind: 'Restaurant @0xB2', fields: [{ k: 'name', v: '"Empire"' }, { k: 'rating', v: '4.1' }] },
        ],
      },
    ],
  },
  {
    id: 'python-ll',
    title: 'Python: Linked List Reversal Pointers',
    lang: 'Python',
    code: [
      'prev = None; curr = head',
      'nxt = curr.next       # save next before cutting!',
      'curr.next = prev      # reverse arrow backward',
      'prev = curr; curr = nxt',
      'print("New head:", prev.val)',
    ],
    steps: [
      {
        line: 0,
        note: 'Initial state: `curr` points at Node(14) whose `next` points to Node(28). `prev` is None.',
        stdout: [],
        frames: [{ name: 'Global [STACK]', vars: [{ k: 'prev', v: 'None' }, { k: 'curr', v: 'ref', arrowTo: 'n1' }] }],
        heap: [
          { id: 'n1', kind: 'Node @0x04', fields: [{ k: 'val', v: '14' }, { k: 'next', v: '→ 0x28' }], highlight: true },
          { id: 'n2', kind: 'Node @0x28', fields: [{ k: 'val', v: '28' }, { k: 'next', v: 'None' }] },
        ],
      },
      {
        line: 1,
        note: 'Saved `nxt` pointing to Node(28) so we never lose the rest of the list when breaking `curr.next`!',
        stdout: [],
        frames: [{ name: 'Global [STACK]', vars: [{ k: 'prev', v: 'None' }, { k: 'curr', v: 'ref', arrowTo: 'n1' }, { k: 'nxt', v: 'ref', arrowTo: 'n2' }] }],
        heap: [
          { id: 'n1', kind: 'Node @0x04', fields: [{ k: 'val', v: '14' }, { k: 'next', v: '→ 0x28' }] },
          { id: 'n2', kind: 'Node @0x28', fields: [{ k: 'val', v: '28' }, { k: 'next', v: 'None' }], highlight: true },
        ],
      },
      {
        line: 2,
        note: 'Rewired `curr.next = None`! Zero shifting, zero extra array — O(1) space.',
        stdout: [],
        frames: [{ name: 'Global [STACK]', vars: [{ k: 'prev', v: 'None' }, { k: 'curr', v: 'ref', arrowTo: 'n1' }, { k: 'nxt', v: 'ref', arrowTo: 'n2' }] }],
        heap: [
          { id: 'n1', kind: 'Node @0x04', fields: [{ k: 'val', v: '14' }, { k: 'next', v: 'None  ← flipped!' }], highlight: true },
          { id: 'n2', kind: 'Node @0x28', fields: [{ k: 'val', v: '28' }, { k: 'next', v: 'None' }] },
        ],
      },
      {
        line: 3,
        note: 'Both `prev` and `curr` step forward one node to prepare the next iteration.',
        stdout: [],
        frames: [{ name: 'Global [STACK]', vars: [{ k: 'prev', v: 'ref', arrowTo: 'n1' }, { k: 'curr', v: 'ref', arrowTo: 'n2' }] }],
        heap: [
          { id: 'n1', kind: 'Node @0x04', fields: [{ k: 'val', v: '14' }, { k: 'next', v: 'None' }] },
          { id: 'n2', kind: 'Node @0x28', fields: [{ k: 'val', v: '28' }, { k: 'next', v: '→ 0x04' }], highlight: true },
        ],
      },
      {
        line: 4,
        note: 'List reversed cleanly in-place! Output confirms head.',
        stdout: ['New head: 14 (demo step)'],
        frames: [{ name: 'Global [STACK]', vars: [{ k: 'prev', v: 'ref', arrowTo: 'n1' }] }],
        heap: [
          { id: 'n1', kind: 'Node @0x04', fields: [{ k: 'val', v: '14' }, { k: 'next', v: 'None' }], highlight: true },
        ],
      },
    ],
  },
];

export function PythonTutorTracer() {
  const [progIdx, setProgIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  const prog = PROGRAMS[progIdx];
  const st = prog.steps[Math.min(stepIdx, prog.steps.length - 1)] ?? prog.steps[0];

  return (
    <section className="viz-root" aria-label="Python Tutor Style Memory and Execution Tracer">
      <div className="viz-header">
        <div>
          <span className="tag tag-accent mono" style={{ marginBottom: '4px' }}>Python Tutor Style</span>
          <h3 className="viz-title">Code Execution &amp; Stack ↔ Heap Memory Tracer</h3>
          <p className="viz-sub">See exactly where variables, references, and objects live as each line executes.</p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {PROGRAMS.map((p, i) => (
            <button
              key={p.id}
              type="button"
              className="chip"
              aria-pressed={i === progIdx}
              onClick={() => { setProgIdx(i); setStepIdx(0); }}
            >
              {p.lang}: {p.id === 'java-restaurant' ? 'OOP Objects' : 'LL Reverse'}
            </button>
          ))}
        </div>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="split-2" style={{ alignItems: 'start' }}>
          {/* Left: Line-by-line Code Execution Panel */}
          <div className="bento-card-dark" style={{ padding: '16px' }}>
            <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--spot-muted)', marginBottom: '8px' }}>
              {prog.title}
            </div>
            <pre className="code-block" style={{ background: 'transparent', padding: 0, fontSize: '0.72rem', whiteSpace: 'pre-wrap', wordBreak: 'break-word', overflowX: 'hidden' }}>
              {prog.code.map((ln, idx) => (
                <span key={ln} className={`code-line ${idx === st.line ? 'active' : ''}`} style={{ marginInline: 0, padding: '2px 6px' }}>
                  {idx === st.line ? '→ ' : '  '}{idx + 1}  {ln}
                </span>
              ))}
            </pre>
            <div style={{ marginTop: '14px', paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.1)', fontSize: '0.75rem' }} className="mono">
              <span style={{ color: 'var(--spot-muted)' }}>stdout: </span>
              <span style={{ color: 'var(--accent)' }}>{st.stdout.join(' | ') || '(empty)'}</span>
            </div>
          </div>

          {/* Right: Separated STACK Frames & HEAP Objects */}
          <div className="tracer-mem-grid">
            <div className="panel-subtle" style={{ borderTop: '3px solid var(--accent-secondary)' }}>
              <div className="mono" style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--ink-muted)', marginBottom: '8px' }}>
                STACK (Frames)
              </div>
              {st.frames.map((frame) => (
                <div key={frame.name} style={{ border: '1px solid var(--border-strong)', borderRadius: '10px', background: 'var(--bg-surface)', padding: '10px' }}>
                  <div className="mono" style={{ fontSize: '0.7rem', fontWeight: 700, marginBottom: '6px' }}>{frame.name}</div>
                  {frame.vars.map((v) => (
                    <div key={v.k} className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', padding: '4px 0', borderTop: '1px solid var(--border-hairline)' }}>
                      <strong>{v.k}</strong>
                      <span style={{ color: v.arrowTo ? 'var(--accent-text)' : 'var(--ink-muted)' }}>
                        {v.arrowTo ? `──→ ${st.heap.find((h) => h.id === v.arrowTo)?.kind.split(' ')[1] ?? ''}` : v.v}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="panel-subtle" style={{ borderTop: '3px solid var(--accent)' }}>
              <div className="mono" style={{ fontSize: '0.68rem', fontWeight: 700, color: 'var(--ink-muted)', marginBottom: '8px' }}>
                HEAP (Objects)
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {st.heap.map((obj) => (
                  <div
                    key={obj.id}
                    style={{
                      border: `1.5px solid ${obj.highlight ? 'var(--accent)' : 'var(--border-strong)'}`,
                      borderRadius: '10px',
                      background: obj.highlight ? 'var(--accent-soft)' : 'var(--bg-surface)',
                      padding: '10px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.74rem',
                    }}
                  >
                    <div style={{ fontSize: '0.66rem', color: 'var(--ink-muted)', marginBottom: '4px' }}>{obj.kind}</div>
                    {obj.fields.map((f) => (
                      <div key={f.k} style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <span>{f.k}:</span>
                        <strong>{f.v}</strong>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* VCR Playback */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <button type="button" className="btn btn-secondary btn-sm" disabled={stepIdx === 0} onClick={() => setStepIdx((s) => Math.max(0, s - 1))}>
            <ChevronLeft size={14} /> Prev
          </button>
          <button type="button" className="btn btn-accent btn-sm" disabled={stepIdx >= prog.steps.length - 1} onClick={() => setStepIdx((s) => Math.min(prog.steps.length - 1, s + 1))}>
            Next Line <ChevronRight size={14} />
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStepIdx(0)}>
            <RotateCcw size={14} /> First
          </button>
          <span className="mono tabular" style={{ marginLeft: 'auto', fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
            Step {stepIdx + 1} / {prog.steps.length}
          </span>
        </div>

        <p className="panel-subtle" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
          {renderInlineCode(st.note)}
        </p>
      </div>
    </section>
  );
}
