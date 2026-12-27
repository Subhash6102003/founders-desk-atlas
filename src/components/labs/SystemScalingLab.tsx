import { useState } from 'react';
import { DonutChart } from './ChartPrimitives';

export function SystemScalingLab() {
  const [qps, setQps] = useState(12000);
  const [cdn, setCdn] = useState(true);
  const [cache, setCache] = useState(true);
  const [apiNodes, setApiNodes] = useState(4);
  const [queue, setQueue] = useState(true);
  const [readReplica, setReadReplica] = useState(true);
  const [capChoice, setCapChoice] = useState<'CP' | 'AP'>('CP');

  // Illustrative analytical model (not a benchmark claim)
  const originQps = cdn ? qps * 0.65 : qps;
  const dbReadQps = cache ? originQps * 0.22 : originQps;
  const effectiveDbCapacity = readReplica ? 9500 : 3200;
  const apiCapacity = apiNodes * 6500;
  const queueFactor = queue ? 1 : 1.7;

  const dbUtil = dbReadQps / effectiveDbCapacity;
  const apiUtil = originQps / apiCapacity;
  const maxUtil = Math.max(dbUtil, apiUtil);

  const errorRate = maxUtil <= 0.85 ? 0.02 : Math.min(48, (maxUtil - 0.85) * 65);
  const networkMs = cdn ? 14 : 62;
  const tlsMs = 11;
  const appMs = Math.round((12 + apiUtil * 28) * queueFactor);
  const cacheMs = cache ? 2 : 0;
  const dbMs = Math.round((cache ? 16 : 42) + Math.pow(Math.max(0, dbUtil), 2.2) * 55);
  const p95 = Math.round((networkMs + tlsMs + appMs + cacheMs + dbMs) * (errorRate > 5 ? 1.8 : 1));

  const monthlyCost =
    (cdn ? 90 : 0) +
    (cache ? 160 : 0) +
    apiNodes * 120 +
    (queue ? 75 : 0) +
    (readReplica ? 380 : 190);

  const bottleneck =
    dbUtil > 0.95
      ? 'Database saturated! Enable Redis Cache or Read Replica / Sharding.'
      : apiUtil > 0.95
      ? 'API tier saturated! Add horizontal API replicas.'
      : !cdn && qps > 8000
      ? 'Origin eating static bandwidth! Enable Edge CDN.'
      : 'System healthy with clean headroom.';

  return (
    <section className="viz-root" aria-label="System Design Scaling Simulator">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">System Design Scaling, Latency Pie & CAP Lab</h3>
          <p className="viz-sub">Illustrative capacity model — slide traffic up to 100k QPS and toggle primitives to diagnose bottlenecks live.</p>
        </div>
      </div>

      <div className="viz-body">
        <div className="stat-strip">
          <div className="stat-cell">
            <div className="stat-cell-label">Traffic Load</div>
            <div className="stat-cell-val">{qps.toLocaleString()} /s</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Est. p95 Latency</div>
            <div className="stat-cell-val" style={{ color: p95 > 280 ? 'var(--bad)' : p95 > 140 ? 'var(--warn)' : 'var(--ok)' }}>{p95} ms</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Error Rate</div>
            <div className="stat-cell-val" style={{ color: errorRate > 2 ? 'var(--bad)' : 'var(--ok)' }}>{errorRate.toFixed(2)}%</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Est. Monthly Infra</div>
            <div className="stat-cell-val">${monthlyCost.toLocaleString()}</div>
          </div>
        </div>

        <div className="split-2">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem' }}>
              <span className="mono tabular">Traffic QPS: <strong>{qps.toLocaleString()} req/s</strong></span>
              <input type="range" className="range" min={100} max={100000} step={500} value={qps} onChange={(e) => setQps(Number(e.target.value))} />
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem' }}>
              <span className="mono tabular">API Server Replicas: <strong>{apiNodes} nodes</strong></span>
              <input type="range" className="range" min={1} max={16} step={1} value={apiNodes} onChange={(e) => setApiNodes(Number(e.target.value))} />
            </label>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <button type="button" className="chip" aria-pressed={cdn} onClick={() => setCdn((v) => !v)}>Edge CDN {cdn ? 'ON' : 'OFF'}</button>
              <button type="button" className="chip" aria-pressed={cache} onClick={() => setCache((v) => !v)}>Redis Cache {cache ? 'ON' : 'OFF'}</button>
              <button type="button" className="chip" aria-pressed={queue} onClick={() => setQueue((v) => !v)}>Async Queue {queue ? 'ON' : 'OFF'}</button>
              <button type="button" className="chip" aria-pressed={readReplica} onClick={() => setReadReplica((v) => !v)}>DB Read Replicas {readReplica ? 'ON' : 'OFF'}</button>
            </div>

            <p className="panel-subtle" style={{ fontSize: '0.82rem', borderLeft: `3px solid ${maxUtil > 0.95 ? 'var(--bad)' : 'var(--ok)'}` }}>
              <strong>Diagnosis:</strong> {bottleneck}
            </p>

            <div className="panel-subtle">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                <strong style={{ fontSize: '0.85rem' }}>CAP Theorem Under Partition (P)</strong>
                <div style={{ display: 'flex', gap: '6px' }}>
                  <button type="button" className="chip" aria-pressed={capChoice === 'CP'} onClick={() => setCapChoice('CP')}>CP (Consistent)</button>
                  <button type="button" className="chip" aria-pressed={capChoice === 'AP'} onClick={() => setCapChoice('AP')}>AP (Available)</button>
                </div>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                {capChoice === 'CP'
                  ? 'CP (e.g., etcd, banking ledgers, ZooKeeper): Minority side rejects writes during split-brain so zero stale or conflicting truth enters.'
                  : 'AP (e.g., Cassandra, DynamoDB, DNS): Both sides keep serving reads/writes and reconcile conflicts later via LWW/CRDTs/quorum.'}
              </p>
            </div>
          </div>

          <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '12px' }}>
            <h4 className="panel-title">Latency Breakdown (Pie Chart)</h4>
            <DonutChart
              centerValue={`${p95}ms`}
              centerLabel="est. p95"
              slices={[
                { label: 'Network / CDN', value: networkMs, color: 'var(--viz-2)', detail: `${networkMs} ms` },
                { label: 'TLS Handshake', value: tlsMs, color: 'var(--viz-6)', detail: `${tlsMs} ms` },
                { label: 'App Compute / Q', value: appMs, color: 'var(--viz-3)', detail: `${appMs} ms` },
                { label: 'Redis Cache Hop', value: Math.max(0.5, cacheMs), color: 'var(--viz-4)', detail: `${cacheMs} ms` },
                { label: 'Database Query', value: dbMs, color: 'var(--viz-1)', detail: `${dbMs} ms` },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
