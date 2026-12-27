import { useState } from 'react';
import { DonutChart } from './ChartPrimitives';

export function UnitEconomicsLab() {
  const [price, setPrice] = useState(29);
  const [cac, setCac] = useState(110);
  const [churnPct, setChurnPct] = useState(4.5);
  const [marginPct, setMarginPct] = useState(82);
  const [seedDilution, setSeedDilution] = useState(15);
  const [optionPool, setOptionPool] = useState(10);
  const [seriesADilution, setSeriesADilution] = useState(20);

  const grossMonthly = price * (marginPct / 100);
  const ltv = grossMonthly / Math.max(0.005, churnPct / 100);
  const ltvCac = ltv / Math.max(1, cac);
  const paybackMonths = cac / Math.max(1, grossMonthly);

  // Post-round cap table math
  const postSeedFounders = (100 - seedDilution - optionPool);
  const scaleA = (100 - seriesADilution) / 100;
  const finalFounders = postSeedFounders * scaleA;
  const finalPool = optionPool * scaleA;
  const finalSeed = seedDilution * scaleA;
  const finalSeriesA = seriesADilution;

  return (
    <section className="viz-root" aria-label="Unit Economics and Cap Table Dilution Lab">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Startup Unit Economics & Cap-Table Dilution Pies</h3>
          <p className="viz-sub">Stress-test pricing, churn, margin, LTV:CAC, and how Seed + Series A rounds dilute founder ownership.</p>
        </div>
      </div>

      <div className="viz-body split-2">
        <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h4 className="panel-title">SaaS / Paid Community Economics</h4>
          <div className="stat-strip" style={{ marginBottom: '4px' }}>
            <div className="stat-cell">
              <div className="stat-cell-label">Gross LTV</div>
              <div className="stat-cell-val">${Math.round(ltv)}</div>
            </div>
            <div className="stat-cell">
              <div className="stat-cell-label">LTV : CAC</div>
              <div className="stat-cell-val" style={{ color: ltvCac >= 3 ? 'var(--ok)' : ltvCac >= 1.5 ? 'var(--warn)' : 'var(--bad)' }}>
                {ltvCac.toFixed(1)}×
              </div>
            </div>
            <div className="stat-cell">
              <div className="stat-cell-label">Payback</div>
              <div className="stat-cell-val">{paybackMonths.toFixed(1)} mo</div>
            </div>
          </div>

          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Monthly Price: ${price}</span>
            <input type="range" className="range" min={5} max={299} value={price} onChange={(e) => setPrice(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Acquisition Cost (CAC): ${cac}</span>
            <input type="range" className="range" min={10} max={800} step={10} value={cac} onChange={(e) => setCac(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Monthly Churn: {churnPct.toFixed(1)}%</span>
            <input type="range" className="range" min={1} max={15} step={0.5} value={churnPct} onChange={(e) => setChurnPct(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Gross Margin: {marginPct}%</span>
            <input type="range" className="range" min={20} max={95} value={marginPct} onChange={(e) => setMarginPct(Number(e.target.value))} />
          </label>

          <DonutChart
            size={148}
            centerValue={`${marginPct}%`}
            centerLabel="gross margin"
            slices={[
              { label: 'Gross Profit', value: marginPct, color: 'var(--viz-4)' },
              { label: 'Hosting / AI / Payment Fees', value: 100 - marginPct, color: 'var(--viz-1)' },
            ]}
          />
        </div>

        <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h4 className="panel-title">Cap-Table Dilution After Series A (Pie Chart)</h4>
          <DonutChart
            size={172}
            centerValue={`${finalFounders.toFixed(1)}%`}
            centerLabel="founders keep"
            slices={[
              { label: 'Founders', value: finalFounders, color: 'var(--viz-1)', detail: `${finalFounders.toFixed(1)}%` },
              { label: 'Series A Investors', value: finalSeriesA, color: 'var(--viz-2)', detail: `${finalSeriesA.toFixed(1)}%` },
              { label: 'Seed Investors', value: finalSeed, color: 'var(--viz-3)', detail: `${finalSeed.toFixed(1)}%` },
              { label: 'Employee Option Pool', value: finalPool, color: 'var(--viz-4)', detail: `${finalPool.toFixed(1)}%` },
            ]}
          />
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Seed Dilution: {seedDilution}%</span>
            <input type="range" className="range" min={5} max={30} value={seedDilution} onChange={(e) => setSeedDilution(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Employee Option Pool: {optionPool}%</span>
            <input type="range" className="range" min={5} max={20} value={optionPool} onChange={(e) => setOptionPool(Number(e.target.value))} />
          </label>
          <label style={{ fontSize: '0.8rem' }}>
            <span className="mono tabular">Series A Dilution: {seriesADilution}%</span>
            <input type="range" className="range" min={10} max={35} value={seriesADilution} onChange={(e) => setSeriesADilution(Number(e.target.value))} />
          </label>
          <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            Note: Simplified sequential dilution model excluding pro-rata, option-pool top-ups, and stacked SAFE caps.
          </p>
        </div>
      </div>
    </section>
  );
}
