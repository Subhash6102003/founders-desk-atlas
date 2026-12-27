import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ArchStage {
  step: number;
  title: string;
  usersScale: string;
  brokeBefore: string;
  fixAdded: string;
  layers: { zone: string; items: string[]; color: string }[];
  requestPath: string;
}

const STAGES: ArchStage[] = [
  {
    step: 1,
    title: 'Single Server Setup',
    usersScale: '0 → 1,000 users',
    brokeBefore: 'Nothing runs on localhost for real customers.',
    fixAdded: 'One VPS running app + database + Nginx reverse proxy behind a DNS A-record.',
    layers: [
      { zone: 'Edge', items: ['DNS (A Record)'], color: 'var(--viz-4)' },
      { zone: 'Single Host', items: ['Nginx + Web App + SQLite/Postgres'], color: 'var(--viz-2)' },
    ],
    requestPath: 'Browser → DNS → Single Server (App + DB)',
  },
  {
    step: 2,
    title: 'Separate App & Managed DB',
    usersScale: '1k → 10k users',
    brokeBefore: 'App memory spikes killed the DB; backups and disk upgrades risked total downtime.',
    fixAdded: 'Split stateless API host from Managed PostgreSQL with automated WAL backups & private subnet.',
    layers: [
      { zone: 'Edge', items: ['DNS + TLS 1.3'], color: 'var(--viz-4)' },
      { zone: 'Compute', items: ['App Server'], color: 'var(--viz-2)' },
      { zone: 'Data (VPC)', items: ['Managed PostgreSQL + Backups'], color: 'var(--viz-5)' },
    ],
    requestPath: 'Browser → TLS → App Server → Private DB Subnet',
  },
  {
    step: 3,
    title: 'Load Balancer & Horizontal APIs',
    usersScale: '10k → 50k users',
    brokeBefore: 'One server dying or deploying caused 100% outage and hit CPU ceilings.',
    fixAdded: 'L7 Load Balancer distributing traffic across 3+ stateless API nodes (sessions moved out of RAM).',
    layers: [
      { zone: 'Edge', items: ['DNS + Load Balancer'], color: 'var(--viz-4)' },
      { zone: 'Compute', items: ['API-1', 'API-2', 'API-3'], color: 'var(--viz-2)' },
      { zone: 'Data', items: ['Primary Postgres'], color: 'var(--viz-5)' },
    ],
    requestPath: 'Users → LB (Health Check) → API Pool → Primary DB',
  },
  {
    step: 4,
    title: 'CDN + Distributed Redis Cache',
    usersScale: '50k → 250k users',
    brokeBefore: 'Hot reads hammered Primary DB to 100% CPU; static assets crossed oceans slowly.',
    fixAdded: 'Edge CDN absorbs JS/images globally; Redis cache serves hot 80/20 reads in <1 ms.',
    layers: [
      { zone: 'Global Edge', items: ['CDN + WAF + LB'], color: 'var(--viz-4)' },
      { zone: 'Compute', items: ['API-1', 'API-2', 'API-3'], color: 'var(--viz-2)' },
      { zone: 'Cache', items: ['Redis Cluster (<1 ms)'], color: 'var(--viz-1)' },
      { zone: 'Data', items: ['Primary DB'], color: 'var(--viz-5)' },
    ],
    requestPath: 'Users → CDN → LB → API → Redis Hit (or DB Miss)',
  },
  {
    step: 5,
    title: 'Async Queues & Read Replicas',
    usersScale: '250k → 1M users',
    brokeBefore: 'Bursty video/email/AI jobs blocked HTTP workers; heavy analytics slowed user writes.',
    fixAdded: 'Kafka/SQS decouples slow jobs to background workers; Read Replicas offload read queries.',
    layers: [
      { zone: 'Edge', items: ['CDN + WAF + LB'], color: 'var(--viz-4)' },
      { zone: 'Compute', items: ['API Fleet (Autoscale)'], color: 'var(--viz-2)' },
      { zone: 'Async Queue', items: ['SQS/Kafka → Workers + DLQ'], color: 'var(--viz-1)' },
      { zone: 'Data Tier', items: ['Primary (Writes)', 'Replicas ×2 (Reads)', 'Redis'], color: 'var(--viz-5)' },
    ],
    requestPath: 'HTTP → API → Queue (202 Accepted) · Reads → Replicas',
  },
  {
    step: 6,
    title: 'Kubernetes, Sharding & Multi-Region',
    usersScale: '1M+ users / Global',
    brokeBefore: 'Single-primary write limits, manual container failover, and cross-continent latency.',
    fixAdded: 'Kubernetes fleet orchestration, consistent-hash DB shards, observability (OTel/Metrics), and active-passive multi-region failover.',
    layers: [
      { zone: 'Multi-Region Edge', items: ['Geo DNS + Anycast CDN + WAF'], color: 'var(--viz-4)' },
      { zone: 'K8s Cluster', items: ['Ingress → Services → HPA Pods', 'Control Plane (etcd)'], color: 'var(--viz-2)' },
      { zone: 'Streaming & Cache', items: ['Kafka', 'Redis Cluster'], color: 'var(--viz-1)' },
      { zone: 'Sharded Data', items: ['Shard A–M', 'Shard N–Z', 'Object Storage + Vector DB'], color: 'var(--viz-5)' },
    ],
    requestPath: 'Nearest Region → Ingress → K8s Pods → Shards + Global Events',
  },
];

export function SystemEvolutionLab() {
  const [idx, setIdx] = useState(3);
  const st = STAGES[idx];

  return (
    <section className="viz-root" aria-label="Progressive System Design Evolution">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Progressive Architecture Evolution (1 Server → Global Scale)</h3>
          <p className="viz-sub">ByteByteGo-style staged breakdown: see the exact failure that forces every new infrastructure box.</p>
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <button type="button" className="btn btn-secondary btn-sm" disabled={idx === 0} onClick={() => setIdx((i) => i - 1)}>
            <ChevronLeft size={14} /> Simpler
          </button>
          <span className="tag tag-accent mono tabular">Stage {st.step}/6</span>
          <button type="button" className="btn btn-accent btn-sm" disabled={idx === STAGES.length - 1} onClick={() => setIdx((i) => i + 1)}>
            Add Scale <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {STAGES.map((s, i) => (
            <button key={s.step} type="button" className="chip" aria-pressed={idx === i} onClick={() => setIdx(i)}>
              {s.step}. {s.title.split(/[ ,]/)[0]}
            </button>
          ))}
        </div>

        <div className="panel-subtle" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: '12px' }}>
          {st.layers.map((layer) => (
            <div key={layer.zone} style={{ border: `1.5px dashed ${layer.color}`, borderRadius: '14px', padding: '12px', background: 'var(--bg-surface)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <span className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: 700, color: 'var(--ink-muted)' }}>
                {layer.zone}
              </span>
              {layer.items.map((item) => (
                <div key={item} style={{ padding: '8px 10px', borderRadius: '8px', background: 'var(--bg-subtle)', border: '1px solid var(--border-hairline)', fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 600 }}>
                  {item}
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="split-2">
          <div className="panel-subtle" style={{ borderLeft: '4px solid var(--bad)' }}>
            <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--bad)', marginBottom: '4px' }}>
              What Broke at Previous Scale
            </div>
            <p style={{ fontSize: '0.86rem' }}>{st.brokeBefore}</p>
          </div>
          <div className="panel-subtle" style={{ borderLeft: '4px solid var(--ok)' }}>
            <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--ok)', marginBottom: '4px' }}>
              Why Stage {st.step} ({st.usersScale}) Fixes It
            </div>
            <p style={{ fontSize: '0.86rem' }}>{st.fixAdded}</p>
          </div>
        </div>

        <div className="bento-card-dark mono" style={{ padding: '12px 16px', fontSize: '0.78rem', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
          <span>REQUEST PATH: <strong style={{ color: 'var(--accent)' }}>{st.requestPath}</strong></span>
          <span style={{ color: 'var(--spot-muted)' }}>{st.usersScale}</span>
        </div>
      </div>
    </section>
  );
}
