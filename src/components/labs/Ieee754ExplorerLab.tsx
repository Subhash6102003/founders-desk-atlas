import { useState } from 'react';

function floatToBits(num: number): string {
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setFloat32(0, num, false);
  return view.getUint32(0, false).toString(2).padStart(32, '0');
}

function bitsToFloat(bits: string): number {
  const buf = new ArrayBuffer(4);
  const view = new DataView(buf);
  view.setUint32(0, parseInt(bits, 2), false);
  return view.getFloat32(0, false);
}

const INT_TYPES = [
  { id: 'int8', bits: 8, bytes: '1 B', min: '-128', max: '127' },
  { id: 'int16', bits: 16, bytes: '2 B', min: '-32,768', max: '32,767' },
  { id: 'int32', bits: 32, bytes: '4 B', min: '-2.14 billion', max: '2.14 billion' },
  { id: 'int64', bits: 64, bytes: '8 B', min: '-9.22 × 10¹⁸', max: '9.22 × 10¹⁸' },
] as const;

export function Ieee754ExplorerLab() {
  const [bits, setBits] = useState(() => floatToBits(0.1));
  const [intChoice, setIntChoice] = useState<(typeof INT_TYPES)[number]>(INT_TYPES[2]);

  const toggleBit = (idx: number) => {
    setBits((prev) => prev.slice(0, idx) + (prev[idx] === '0' ? '1' : '0') + prev.slice(idx + 1));
  };

  const val = bitsToFloat(bits);
  const sign = bits[0];
  const exp = bits.slice(1, 9);
  const mant = bits.slice(9);

  return (
    <section className="viz-root" aria-label="IEEE-754 Bits and Integer Explorer">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">IEEE-754 Bit Explorer &amp; Integer Memory Ranges</h3>
          <p className="viz-sub">Click individual Sign, Exponent, or Mantissa bits to see why 0.1 cannot exist exactly in binary floating point.</p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {[0.1, 0.2, 0.3, -1.5, 42].map((preset) => (
            <button key={preset} type="button" className="chip" onClick={() => setBits(floatToBits(preset))}>
              {preset}
            </button>
          ))}
        </div>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div className="panel-subtle">
          <div className="mono" style={{ fontSize: '0.78rem', marginBottom: '10px' }}>
            Decimal value stored: <strong style={{ color: 'var(--accent-text)', fontSize: '1rem' }}>{Number.isNaN(val) ? 'NaN' : val.toPrecision(10)}</strong>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
            {bits.split('').map((b, idx) => {
              const roleColor = idx === 0 ? 'var(--bad)' : idx < 9 ? 'var(--accent-secondary)' : 'var(--accent)';
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => toggleBit(idx)}
                  aria-label={`Bit ${idx} (${idx === 0 ? 'sign' : idx < 9 ? 'exponent' : 'mantissa'})`}
                  style={{
                    width: '24px',
                    height: '30px',
                    borderRadius: '4px',
                    border: `1.5px solid ${roleColor}`,
                    background: b === '1' ? roleColor : 'var(--bg-surface)',
                    color: b === '1' ? '#141517' : 'var(--ink-primary)',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                  }}
                >
                  {b}
                </button>
              );
            })}
          </div>
          <div className="mono" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', fontSize: '0.72rem', color: 'var(--ink-muted)', marginTop: '10px' }}>
            <span><strong style={{ color: 'var(--bad)' }}>Sign (1b):</strong> {sign}</span>
            <span><strong style={{ color: 'var(--info)' }}>Exponent (8b):</strong> {exp}</span>
            <span><strong style={{ color: 'var(--accent-text)' }}>Mantissa (23b):</strong> {mant}</span>
          </div>
        </div>

        <div className="panel-subtle">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
            <strong className="panel-title">Signed Integer Memory Explorer</strong>
            <div style={{ display: 'flex', gap: '6px' }}>
              {INT_TYPES.map((t) => (
                <button key={t.id} type="button" className="chip" aria-pressed={intChoice.id === t.id} onClick={() => setIntChoice(t)}>
                  {t.id}
                </button>
              ))}
            </div>
          </div>
          <div className="stat-strip" style={{ marginBottom: 0 }}>
            <div className="stat-cell"><div className="stat-cell-label">Width</div><div className="stat-cell-val">{intChoice.bits} bits</div></div>
            <div className="stat-cell"><div className="stat-cell-label">Bytes / Value</div><div className="stat-cell-val">{intChoice.bytes}</div></div>
            <div className="stat-cell"><div className="stat-cell-label">Min Signed</div><div className="stat-cell-val" style={{ fontSize: '0.96rem' }}>{intChoice.min}</div></div>
            <div className="stat-cell"><div className="stat-cell-label">Max Signed</div><div className="stat-cell-val" style={{ fontSize: '0.96rem' }}>{intChoice.max}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
