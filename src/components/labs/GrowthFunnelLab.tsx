import { useState } from 'react';

export function GrowthFunnelLab() {
  const [views, setViews] = useState(50000);
  const [ctrPct, setCtrPct] = useState(2.8);
  const [signupPct, setSignupPct] = useState(14);
  const [paidPct, setPaidPct] = useState(8);
  const [price, setPrice] = useState(29);
  const [hookStrength, setHookStrength] = useState(72);

  const clicks = Math.round(views * (ctrPct / 100));
  const leads = Math.round(clicks * (signupPct / 100));
  const customers = Math.round(leads * (paidPct / 100));
  const revenue = customers * price;

  // 30-second retention curve points (0, 3, 8, 15, 22, 30s)
  const pts = [
    { t: 0, pct: 100 },
    { t: 3, pct: hookStrength },
    { t: 8, pct: Math.max(12, hookStrength - 14) },
    { t: 15, pct: Math.max(10, hookStrength - 24) },
    { t: 22, pct: Math.max(8, hookStrength - 30) },
    { t: 30, pct: Math.max(6, hookStrength - 35) },
  ];

  const pathD = pts
    .map((p, idx) => {
      const x = 36 + (p.t / 30) * 380;
      const y = 160 - (p.pct / 100) * 135;
      return `${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <section className="viz-root" aria-label="Growth Funnel and Reel Retention Lab">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Marketing → Sales Funnel & 30s Reel Retention Curve</h3>
          <p className="viz-sub">See how doubling one bottleneck conversion multiplies revenue — and why second 0–3 makes or breaks short video.</p>
        </div>
      </div>

      <div className="viz-body split-2">
        <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <h4 className="panel-title">Conversion Funnel Math</h4>
            <span className="tag tag-accent mono tabular">${revenue.toLocaleString()} / campaign</span>
          </div>

          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Views / Impressions: {views.toLocaleString()}</span>
            <input type="range" className="range" min={5000} max={250000} step={5000} value={views} onChange={(e) => setViews(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Click-Through Rate (CTR): {ctrPct.toFixed(1)}%</span>
            <input type="range" className="range" min={0.5} max={8} step={0.1} value={ctrPct} onChange={(e) => setCtrPct(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Landing → Lead Signup: {signupPct}%</span>
            <input type="range" className="range" min={2} max={40} value={signupPct} onChange={(e) => setSignupPct(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Lead → Paid Conversion: {paidPct}% (at ${price})</span>
            <input type="range" className="range" min={1} max={25} value={paidPct} onChange={(e) => setPaidPct(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Offer Price: ${price}</span>
            <input type="range" className="range" min={9} max={199} step={5} value={price} onChange={(e) => setPrice(Number(e.target.value))} />
          </label>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' }}>
            {[
              ['1. Reach / Impressions', views, 1, 'var(--viz-6)'],
              ['2. Site Clicks', clicks, clicks / Math.max(1, views), 'var(--viz-2)'],
              ['3. Free Leads / Waitlist', leads, Math.max(0.08, leads / Math.max(1, views) * 5), 'var(--viz-3)'],
              ['4. Paying Customers', customers, Math.max(0.05, customers / Math.max(1, views) * 20), 'var(--viz-1)'],
            ].map(([label, val, ratio, col]) => (
              <div key={String(label)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', marginBottom: '2px' }}>
                  <span>{label}</span>
                  <strong className="mono tabular">{Number(val).toLocaleString()}</strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ background: String(col), transform: `scaleX(${Math.min(1, Number(ratio))})` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h4 className="panel-title">30-Second Reel / Short Retention Curve</h4>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">3-Second Hook Hold Rate: <strong>{hookStrength}%</strong></span>
            <input type="range" className="range" min={35} max={88} value={hookStrength} onChange={(e) => setHookStrength(Number(e.target.value))} />
          </label>

          <svg viewBox="0 0 440 190" style={{ width: '100%', background: 'var(--bg-canvas)', border: '1px solid var(--border-hairline)', borderRadius: '6px' }}>
            {[100, 75, 50, 25].map((pct) => {
              const y = 160 - (pct / 100) * 135;
              return (
                <g key={pct}>
                  <line x1="36" y1={y} x2="416" y2={y} stroke="var(--border-hairline)" strokeDasharray="3 3" />
                  <text x="28" y={y + 3} textAnchor="end" fontFamily="var(--font-mono)" fontSize="9" fill="var(--ink-muted)">{pct}%</text>
                </g>
              );
            })}
            <path d={pathD} fill="none" stroke="var(--accent)" strokeWidth="2.5" />
            {pts.map((p) => {
              const x = 36 + (p.t / 30) * 380;
              const y = 160 - (p.pct / 100) * 135;
              return (
                <g key={p.t}>
                  <circle cx={x} cy={y} r="4" fill="var(--bg-surface)" stroke="var(--accent)" strokeWidth="2" />
                  <text x={x} y="178" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9" fill="var(--ink-muted)">{p.t}s</text>
                </g>
              );
            })}
          </svg>

          <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
            {hookStrength >= 70
              ? 'Strong visual/tension hook (>70% past 3s) earns algorithmic push into cold feeds.'
              : hookStrength >= 55
              ? 'Average hook. Cut "Hey guys…" intro and show the visual contrast on frame 1.'
              : 'Severe early swipe-away cliff. Rewrite opening 8 words around stakes or visual surprise.'}
          </p>
        </div>
      </div>
    </section>
  );
}
