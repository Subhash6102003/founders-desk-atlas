import { useState } from 'react';

interface Task {
  id: string;
  label: string;
  duration: number;
  deps: string[];
  critical: boolean;
}

const RAID_ITEMS = [
  { type: 'Risk', item: 'Payment gateway KYC approval delayed >10 days', sev: 'High', owner: 'Ops Lead', mitigation: 'Submit compliance docs Day 1 + prepare backup processor.' },
  { type: 'Assumption', item: 'Students complete 2+ labs before Day 7', sev: 'Med', owner: 'Product', mitigation: 'Instrument funnel events and verify on first 30 beta users.' },
  { type: 'Issue', item: 'Cold-start image payload too heavy on 3G', sev: 'Med', owner: 'Frontend', mitigation: 'Resize/lazy-load archival illustrations with WebP fallback.' },
  { type: 'Dependency', item: 'Legal ToS + Privacy finalized before paid checkout', sev: 'High', owner: 'Founder', mitigation: 'Freeze scope & block billing switch until signoff clears.' },
] as const;

export function ProgramRaidLab() {
  const [apiDelay, setApiDelay] = useState(0);
  const [brandDelay, setBrandDelay] = useState(0);
  const [raidFilter, setRaidFilter] = useState<'All' | 'Risk' | 'Assumption' | 'Issue' | 'Dependency'>('All');

  const tasks: Task[] = [
    { id: 'brand', label: 'Brand Assets & Copy', duration: 4 + brandDelay, deps: [], critical: false },
    { id: 'api', label: 'Auth & Billing API', duration: 8 + apiDelay, deps: [], critical: true },
    { id: 'qa', label: 'End-to-End QA & Sec', duration: 4, deps: ['api'], critical: true },
    { id: 'launch', label: 'Public Cohort Launch', duration: 1, deps: ['brand', 'qa'], critical: true },
  ];

  const apiEnd = tasks[1].duration;
  const qaEnd = apiEnd + tasks[2].duration;
  const brandEnd = tasks[0].duration;
  const totalDays = Math.max(brandEnd, qaEnd) + 1;
  const brandOnCritical = brandEnd >= qaEnd;

  const visibleRaid = raidFilter === 'All' ? RAID_ITEMS : RAID_ITEMS.filter((r) => r.type === raidFilter);

  return (
    <section className="viz-root" aria-label="Program Management Critical Path and RAID Lab">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Program Management: Critical Path DAG & RAID Log</h3>
          <p className="viz-sub">Delay a non-critical task vs. a critical-path task to see why senior program managers guard the seams.</p>
        </div>
      </div>

      <div className="viz-body split-2">
        <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <h4 className="panel-title">Launch Schedule</h4>
            <span className="tag tag-accent mono tabular">Launch Day: D+{totalDays}</span>
          </div>

          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Slip "Auth & Billing API" (Critical): +{apiDelay}d</span>
            <input type="range" className="range" min={0} max={10} value={apiDelay} onChange={(e) => setApiDelay(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Slip "Brand Assets" ({brandOnCritical ? 'NOW CRITICAL!' : 'has slack'}): +{brandDelay}d</span>
            <input type="range" className="range" min={0} max={14} value={brandDelay} onChange={(e) => setBrandDelay(Number(e.target.value))} />
          </label>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
            {[
              { name: 'Brand Assets & Copy', start: 0, dur: brandEnd, crit: brandOnCritical },
              { name: 'Auth & Billing API', start: 0, dur: apiEnd, crit: !brandOnCritical || brandEnd === qaEnd },
              { name: 'E2E QA & Security', start: apiEnd, dur: 4, crit: !brandOnCritical || brandEnd === qaEnd },
              { name: 'Launch Cutover', start: totalDays - 1, dur: 1, crit: true },
            ].map((bar) => (
              <div key={bar.name} style={{ display: 'grid', gridTemplateColumns: '140px 1fr 42px', gap: '8px', alignItems: 'center', fontSize: '0.78rem' }}>
                <span>{bar.name}</span>
                <div style={{ position: 'relative', height: '16px', background: 'var(--bg-inset)', borderRadius: '3px' }}>
                  <div
                    style={{
                      position: 'absolute',
                      left: `${(bar.start / Math.max(20, totalDays)) * 100}%`,
                      width: `${Math.max(4, (bar.dur / Math.max(20, totalDays)) * 100)}%`,
                      top: 0,
                      bottom: 0,
                      borderRadius: '3px',
                      background: bar.crit ? 'var(--accent)' : 'var(--viz-2)',
                      transition: 'left 180ms var(--ease-native), width 180ms var(--ease-native)',
                    }}
                  />
                </div>
                <span className="mono tabular" style={{ textAlign: 'right' }}>{bar.dur}d</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
            Slack on Brand = <strong>{Math.max(0, qaEnd - brandEnd)} days</strong>. Slipping Brand past day {qaEnd} switches the critical path!
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {(['All', 'Risk', 'Assumption', 'Issue', 'Dependency'] as const).map((t) => (
              <button key={t} type="button" className="chip" aria-pressed={raidFilter === t} onClick={() => setRaidFilter(t)}>
                {t}
              </button>
            ))}
          </div>
          <div className="directory-table-wrap">
            <table className="data-table" style={{ fontSize: '0.78rem' }}>
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Item & Mitigation</th>
                  <th>Sev</th>
                </tr>
              </thead>
              <tbody>
                {visibleRaid.map((r) => (
                  <tr key={r.item}>
                    <td><span className="tag">{r.type}</span></td>
                    <td>
                      <strong>{r.item}</strong>
                      <div style={{ color: 'var(--ink-muted)', marginTop: '2px' }}>{r.owner} — {r.mitigation}</div>
                    </td>
                    <td><span className={`tag ${r.sev === 'High' ? 'tag-bad' : 'tag-warn'}`}>{r.sev}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
