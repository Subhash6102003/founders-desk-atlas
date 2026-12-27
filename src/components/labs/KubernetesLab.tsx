import { useState } from 'react';
import { ServerCrash, Zap, RotateCcw, Plus, Minus } from 'lucide-react';

interface PodState {
  id: string;
  nodeIdx: number;
  status: 'Running' | 'Rescheduled';
}

function distributePods(count: number, aliveNodes: number[]): PodState[] {
  if (aliveNodes.length === 0) return [];
  return Array.from({ length: count }, (_, i) => ({
    id: `api-${(i + 1).toString().padStart(2, '0')}`,
    nodeIdx: aliveNodes[i % aliveNodes.length],
    status: 'Running',
  }));
}

export function KubernetesLab() {
  const [desiredReplicas, setDesiredReplicas] = useState(4);
  const [spikeActive, setSpikeActive] = useState(false);
  const [deadNodes, setDeadNodes] = useState<number[]>([]);
  const [eventLog, setEventLog] = useState(
    'Reconciliation Loop healthy: desired=4 matches running=4 across 3 worker nodes.'
  );

  const effectiveReplicas = spikeActive ? Math.max(desiredReplicas, 8) : desiredReplicas;
  const aliveNodes = [0, 1, 2].filter((idx) => !deadNodes.includes(idx));
  const pods = distributePods(effectiveReplicas, aliveNodes).map((p) => ({
    ...p,
    status: deadNodes.length > 0 ? ('Rescheduled' as const) : p.status,
  }));

  const cpuPct = aliveNodes.length === 0 ? 100 : Math.min(98, Math.round(((spikeActive ? 780 : 210) / (effectiveReplicas * 1.15)) * (deadNodes.length ? 1.15 : 1)));

  const toggleNode = (idx: number) => {
    if (deadNodes.includes(idx)) {
      const next = deadNodes.filter((n) => n !== idx);
      setDeadNodes(next);
      setEventLog(`Worker Node-${idx + 1} rejoined Ready. Scheduler rebalances future Pods automatically.`);
    } else {
      if (aliveNodes.length <= 1) {
        setEventLog('Cannot kill the last remaining worker node — quorum workloads would become Pending!');
        return;
      }
      const next = [...deadNodes, idx];
      setDeadNodes(next);
      setEventLog(`Node-${idx + 1} LOST! Controller detected missed heartbeat → Scheduler automatically rescheduled its Pods onto healthy nodes!`);
    }
  };

  const toggleSpike = () => {
    const next = !spikeActive;
    setSpikeActive(next);
    setEventLog(
      next
        ? `Traffic spike! CPU crossed 70% HPA target → HPA auto-scaled Deployment from ${desiredReplicas} → 8 Pods.`
        : `Traffic normalized. HPA safely scales Deployment back to desired=${desiredReplicas}.`
    );
  };

  const reset = () => {
    setDesiredReplicas(4);
    setSpikeActive(false);
    setDeadNodes([]);
    setEventLog('Cluster reset to healthy 3-node state (desired=4 Pods).');
  };

  return (
    <section className="viz-root" aria-label="Kubernetes Cluster Simulator">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Kubernetes Cluster & Self-Healing Simulator</h3>
          <p className="viz-sub">See why Docker alone breaks at scale: declare desired state, kill a node, or trigger an HPA traffic spike.</p>
        </div>
        <div className="viz-controls" style={{ marginBottom: 0 }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setDesiredReplicas((r) => Math.max(1, r - 1))} aria-label="Decrease replicas">
            <Minus size={14} />
          </button>
          <span className="mono tabular" style={{ fontSize: '0.82rem', paddingInline: '4px' }}>Replicas: {effectiveReplicas}</span>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setDesiredReplicas((r) => Math.min(9, r + 1))} aria-label="Increase replicas">
            <Plus size={14} />
          </button>
          <button type="button" className={`btn btn-sm ${spikeActive ? 'btn-primary' : 'btn-secondary'}`} onClick={toggleSpike}>
            <Zap size={14} /> {spikeActive ? 'End Spike' : 'Traffic Spike (HPA)'}
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      <div className="viz-body">
        <div className="stat-strip">
          <div className="stat-cell">
            <div className="stat-cell-label">Healthy Nodes</div>
            <div className="stat-cell-val">{aliveNodes.length} / 3</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Running Pods</div>
            <div className="stat-cell-val">{pods.length} / {effectiveReplicas}</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Avg Pod CPU</div>
            <div className="stat-cell-val" style={{ color: cpuPct > 75 ? 'var(--bad)' : 'var(--ok)' }}>{cpuPct}%</div>
          </div>
          <div className="stat-cell">
            <div className="stat-cell-label">Service Endpoint</div>
            <div className="stat-cell-val" style={{ fontSize: '0.85rem' }}>billing.svc.local</div>
          </div>
        </div>

        {/* Control Plane */}
        <div className="panel-subtle" style={{ marginBottom: '14px' }}>
          <div className="mono" style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent)', marginBottom: '8px' }}>
            Control Plane (Declarative Brain)
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
            {[
              ['kube-apiserver', 'REST gateway for all specs'],
              ['etcd (Raft KV)', `desired=${effectiveReplicas}, alive=${aliveNodes.length}`],
              ['kube-scheduler', 'Places Pods onto best Node'],
              ['controller-manager', 'Reconciles drift nonstop'],
            ].map(([name, desc]) => (
              <div key={name} style={{ padding: '8px 10px', border: '1px solid var(--border-hairline)', borderRadius: '4px', background: 'var(--bg-surface)' }}>
                <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 600 }}>{name}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Flow line */}
        <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', textAlign: 'center', marginBottom: '12px' }}>
          Internet → Ingress (TLS/Host) → Service (ClusterIP Load Balancer) → Healthy Ready Pods ↓
        </div>

        {/* Worker Nodes */}
        <div className="split-3">
          {[0, 1, 2].map((nodeIdx) => {
            const isDead = deadNodes.includes(nodeIdx);
            const nodePods = pods.filter((p) => p.nodeIdx === nodeIdx);
            return (
              <article
                key={nodeIdx}
                className="panel"
                style={{
                  borderColor: isDead ? 'var(--bad)' : 'var(--border-strong)',
                  background: isDead ? 'var(--bad-soft)' : 'var(--bg-surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <strong className="mono" style={{ fontSize: '0.85rem' }}>worker-node-{nodeIdx + 1}</strong>
                    <div className="mono" style={{ fontSize: '0.68rem', color: isDead ? 'var(--bad)' : 'var(--ok)' }}>
                      {isDead ? 'NotReady (Heartbeat lost)' : `Ready · kubelet OK (${nodePods.length} pods)`}
                    </div>
                  </div>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => toggleNode(nodeIdx)}>
                    <ServerCrash size={13} />
                    {isDead ? 'Recover' : 'Kill'}
                  </button>
                </header>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', minHeight: '62px', alignContent: 'flex-start' }}>
                  {isDead ? (
                    <span className="tag tag-bad">Evicted — Pods moved to healthy nodes</span>
                  ) : nodePods.length === 0 ? (
                    <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>No pods scheduled</span>
                  ) : (
                    nodePods.map((pod) => (
                      <span key={pod.id} className={`tag ${pod.status === 'Rescheduled' ? 'tag-accent' : 'tag-ok'}`}>
                        {pod.id}
                      </span>
                    ))
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <p className="panel-subtle mono" style={{ marginTop: '14px', fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
          {eventLog}
        </p>
      </div>
    </section>
  );
}
