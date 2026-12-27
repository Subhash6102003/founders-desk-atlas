import { useState } from 'react';

type RenderMode = 'csr' | 'ssr' | 'ssg' | 'isr';

const MODES: Record<RenderMode, { label: string; stack: string; seo: string; serverLoad: string; ttfb: number; fcp: number; tti: number; note: string; segments: [string, number, number, string][] }> = {
  csr: {
    label: 'CSR (SPA)',
    stack: 'React Vite SPA · Vue SPA',
    seo: 'Weak / Delayed JS crawl',
    serverLoad: 'Minimal (CDN static files)',
    ttfb: 90,
    fcp: 820,
    tti: 1280,
    note: 'Browser receives blank HTML, downloads JS bundle, fetches JSON API, then renders. Ideal for logged-in dashboards & editors.',
    segments: [
      ['HTML + CDN', 0, 90, 'var(--viz-2)'],
      ['JS Download & Parse', 90, 480, 'var(--viz-3)'],
      ['API Fetch JSON', 570, 250, 'var(--viz-5)'],
      ['Paint + Hydrate', 820, 460, 'var(--viz-1)'],
    ],
  },
  ssr: {
    label: 'SSR (Dynamic)',
    stack: 'Next.js · Nuxt · Laravel Blade',
    seo: 'Strong (full HTML on wire)',
    serverLoad: 'High (renders per request)',
    ttfb: 260,
    fcp: 360,
    tti: 780,
    note: 'Server queries DB and streams ready HTML on every visit. Ideal for personalized feeds, e-commerce, and SEO pages.',
    segments: [
      ['Server DB + HTML', 0, 260, 'var(--viz-1)'],
      ['First Paint (HTML)', 260, 100, 'var(--viz-4)'],
      ['JS Download', 360, 280, 'var(--viz-3)'],
      ['Hydration Ready', 640, 140, 'var(--viz-2)'],
    ],
  },
  ssg: {
    label: 'SSG (Static Build)',
    stack: 'Next.js Static · Astro · Docs',
    seo: 'Excellent',
    serverLoad: 'Zero at runtime (Edge CDN)',
    ttfb: 45,
    fcp: 120,
    tti: 310,
    note: 'HTML pre-rendered once at build time and served from global CDN edge. Fastest possible TTFB for docs, blogs, and landing pages.',
    segments: [
      ['Edge CDN HTML', 0, 45, 'var(--viz-4)'],
      ['First Paint', 45, 75, 'var(--viz-2)'],
      ['Minimal JS', 120, 190, 'var(--viz-3)'],
    ],
  },
  isr: {
    label: 'ISR (Hybrid)',
    stack: 'Next.js Revalidate · Edge SWR',
    seo: 'Excellent',
    serverLoad: 'Low (cached + background regen)',
    ttfb: 55,
    fcp: 150,
    tti: 410,
    note: 'Serves static HTML instantly while silently regenerating stale pages in the background every N seconds or on webhook.',
    segments: [
      ['Edge Cache Hit', 0, 55, 'var(--viz-4)'],
      ['First Paint', 55, 95, 'var(--viz-2)'],
      ['Hydrate', 150, 260, 'var(--viz-3)'],
      ['Async Bg Revalidate', 460, 240, 'var(--viz-5)'],
    ],
  },
};

export function WebRenderingLab() {
  const [mode, setMode] = useState<RenderMode>('ssr');
  const m = MODES[mode];
  const scale = 1400;

  return (
    <section className="viz-root" aria-label="Web Rendering Waterfall Lab">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Web Rendering Waterfall: CSR vs. SSR vs. SSG vs. ISR</h3>
          <p className="viz-sub">Illustrative mobile 4G timeline comparing where HTML renders and how fast users actually see pixels.</p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(Object.keys(MODES) as RenderMode[]).map((k) => (
            <button key={k} type="button" className="chip" aria-pressed={mode === k} onClick={() => setMode(k)}>
              {MODES[k].label}
            </button>
          ))}
        </div>
      </div>

      <div className="viz-body">
        <div className="stat-strip">
          <div className="stat-cell">
            <div className="stat-cell-label">TTFB</div>
            <div className="stat-cell-val">{m.ttfb} ms</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">First Contentful Paint</div>
            <div className="stat-cell-val">{m.fcp} ms</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Interactive (TTI)</div>
            <div className="stat-cell-val">{m.tti} ms</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">SEO & Stack</div>
            <div className="stat-cell-val" style={{ fontSize: '0.82rem' }}>{m.seo}</div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '16px' }}>
          {m.segments.map(([label, start, dur, color]) => (
            <div key={label} style={{ display: 'grid', gridTemplateColumns: '160px 1fr 74px', gap: '10px', alignItems: 'center', fontSize: '0.8rem' }}>
              <span style={{ color: 'var(--ink-secondary)' }}>{label}</span>
              <div style={{ position: 'relative', height: '20px', background: 'var(--bg-inset)', borderRadius: '4px', overflow: 'hidden' }}>
                <div
                  style={{
                    position: 'absolute',
                    left: `${(start / scale) * 100}%`,
                    width: `${Math.max(2, (dur / scale) * 100)}%`,
                    top: 0,
                    bottom: 0,
                    background: color,
                    transition: 'left 200ms cubic-bezier(0.32,0.72,0,1), width 200ms cubic-bezier(0.32,0.72,0,1)',
                  }}
                />
              </div>
              <span className="mono tabular" style={{ textAlign: 'right', color: 'var(--ink-muted)' }}>{dur} ms</span>
            </div>
          ))}
        </div>

        <p className="panel-subtle" style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
          <strong>{m.stack}</strong> · <strong>Server load:</strong> {m.serverLoad} — {m.note}
        </p>
      </div>
    </section>
  );
}
