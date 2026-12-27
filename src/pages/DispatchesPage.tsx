import { useState } from 'react';
import { DISPATCHES } from '../data/foundersLegacy';

export function DispatchesPage() {
  const [cat, setCat] = useState<'All' | 'US & Europe' | 'SG · JP · KR' | 'Playbooks'>('All');
  const visible = cat === 'All' ? DISPATCHES : DISPATCHES.filter((d) => d.category === cat);

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '14px' }}>
        <div>
          <p className="eyebrow">Integrated from foundersdesk-web · Media Library</p>
          <h1 className="display" style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Global Founder Dispatches
          </h1>
          <p style={{ color: 'var(--ink-muted)', marginTop: '4px', fontSize: '0.9rem' }}>
            Original visual issues, data cards, and positioning playbooks covering US, Europe, Singapore, Tokyo &amp; Seoul.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(['All', 'US & Europe', 'SG · JP · KR', 'Playbooks'] as const).map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c}
            </button>
          ))}
        </div>
      </header>

      <section className="split-3">
        {visible.map((d) => (
          <article key={d.id} className="editorial-frame" style={{ display: 'flex', flexDirection: 'column' }}>
            <img src={d.image} alt={d.title} style={{ aspectRatio: '4 / 5', objectFit: 'cover' }} loading="lazy" />
            <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '6px', flexWrap: 'wrap' }}>
                <span className="tag tag-accent">{d.issue}</span>
                <span className="tag">{d.regionTag}</span>
              </div>
              <h2 className="display" style={{ fontSize: '1.05rem', fontWeight: 700, lineHeight: 1.25 }}>{d.title}</h2>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>{d.summary}</p>
              <ul style={{ fontSize: '0.77rem', color: 'var(--ink-muted)', display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>
                {d.keyTakeaways.map((t) => <li key={t}>• {t}</li>)}
              </ul>
              <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--ink-muted)', marginTop: 'auto', paddingTop: '8px' }}>
                {d.publishWindow}
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
