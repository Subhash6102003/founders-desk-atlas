import { useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';

interface RestObj {
  id: string;
  name: string;
  rating: number;
  addr: string;
}

const COMPILER_STAGES = [
  { name: '1. Source Code', sample: 'int total = price + 10;', desc: 'Human-readable UTF-8 text.' },
  { name: '2. Lexer (Tokens)', sample: '[INT, ID("total"), EQ, ID("price"), PLUS, NUM(10), SEMI]', desc: 'Chops characters into typed tokens, strips comments/whitespace.' },
  { name: '3. Parser (AST)', sample: 'Assign(total, Add(price, 10))', desc: 'Builds Abstract Syntax Tree enforcing grammar precedence.' },
  { name: '4. Type Check / IR', sample: '%t1 = add i32 %price, 10', desc: 'Verifies types & lowers to LLVM IR / JVM Bytecode.' },
  { name: '5. Machine / JIT', sample: 'lea eax, [rdi + 10]', desc: 'Emits native CPU registers & instructions executed by silicon.' },
];

export function JavaOopCompilerLab() {
  const [tab, setTab] = useState<'oop' | 'compiler'>('oop');
  const [objects, setObjects] = useState<RestObj[]>([
    { id: 'r1', name: 'Meghana', rating: 4.5, addr: '0x2A10' },
    { id: 'r2', name: 'Empire', rating: 4.1, addr: '0x2A80' },
  ]);
  const [stageIdx, setStageIdx] = useState(0);

  const addObj = () => {
    if (objects.length >= 5) return;
    const pool = [
      { name: 'Truffles', rating: 4.6, addr: '0x2AF0' },
      { name: 'MTR', rating: 4.7, addr: '0x2B40' },
      { name: 'Rameshwaram', rating: 4.4, addr: '0x2BC0' },
    ];
    const next = pool[objects.length - 2] ?? { name: 'Cafe', rating: 4.2, addr: '0x2C10' };
    setObjects([...objects, { id: `r${objects.length + 1}`, ...next }]);
  };

  return (
    <section className="viz-root" aria-label="Java OOP Blueprint and Compiler Pipeline Lab">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Java OOP Blueprint (Restaurant) &amp; Compiler Pipeline</h3>
          <p className="viz-sub">See why Classes prevent variable chaos (Stack refs → Heap objects) and how code becomes CPU instructions.</p>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button type="button" className="chip" aria-pressed={tab === 'oop'} onClick={() => setTab('oop')}>Class → Heap Objects</button>
          <button type="button" className="chip" aria-pressed={tab === 'compiler'} onClick={() => setTab('compiler')}>Lexer → AST → CPU</button>
        </div>
      </div>

      <div className="viz-body">
        {tab === 'oop' ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="viz-controls" style={{ marginBottom: 0 }}>
              <button type="button" className="btn btn-accent btn-sm" onClick={addObj} disabled={objects.length >= 5}>
                <Plus size={14} /> new Restaurant()
              </button>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setObjects(objects.slice(0, 2))}>
                <RotateCcw size={14} /> Reset
              </button>
            </div>
            <div className="split-2">
              <div className="bento-card-dark" style={{ padding: '16px' }}>
                <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--accent)', marginBottom: '6px' }}>
                  CLASS BLUEPRINT (1 copy in Metaspace)
                </div>
                <pre className="code-block" style={{ background: 'transparent', padding: 0 }}>{`class Restaurant {\n  String name;\n  double rating;\n  void acceptOrder() { ... }\n}`}</pre>
                <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--spot-muted)', marginTop: '10px' }}>
                  Stack Reference Variables:
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' }}>
                  {objects.map((o) => (
                    <span key={o.id} className="tag" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.16)' }}>
                      {o.id} → {o.addr}
                    </span>
                  ))}
                </div>
              </div>

              <div className="panel-subtle">
                <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', marginBottom: '8px' }}>
                  HEAP INSTANCES (Independent Object State · GC Managed)
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '8px' }}>
                  {objects.map((o) => (
                    <div key={o.id} style={{ padding: '10px', border: '1.5px solid var(--accent-secondary)', borderRadius: '10px', background: 'var(--bg-surface)', fontFamily: 'var(--font-mono)', fontSize: '0.76rem' }}>
                      <div style={{ fontSize: '0.64rem', color: 'var(--ink-muted)' }}>{o.addr}</div>
                      <strong style={{ display: 'block', marginTop: '2px', fontSize: '0.88rem' }}>{o.name}</strong>
                      <span style={{ color: 'var(--ok)' }}>rating: {o.rating}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {COMPILER_STAGES.map((st, idx) => (
                <button key={st.name} type="button" className="chip" aria-pressed={idx === stageIdx} onClick={() => setStageIdx(idx)}>
                  {st.name}
                </button>
              ))}
            </div>
            <div className="bento-card-dark" style={{ padding: '18px' }}>
              <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent)', marginBottom: '8px' }}>
                {COMPILER_STAGES[stageIdx].name}
              </div>
              <pre className="code-block" style={{ background: 'transparent', padding: 0, fontSize: '0.96rem' }}>
                {COMPILER_STAGES[stageIdx].sample}
              </pre>
              <p style={{ fontSize: '0.84rem', color: 'var(--spot-muted)', marginTop: '10px' }}>
                {COMPILER_STAGES[stageIdx].desc}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
