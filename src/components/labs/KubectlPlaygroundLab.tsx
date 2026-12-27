import { useState, type FormEvent } from 'react';

const SUGGESTIONS = [
  'kubectl get pods',
  'kubectl get nodes',
  'kubectl describe pod billing-api-0',
  'kubectl logs billing-api-0',
  'kubectl scale deployment billing-api --replicas=5',
  'help',
];

export function KubectlPlaygroundLab() {
  const [replicas, setReplicas] = useState(3);
  const [input, setInput] = useState('kubectl get pods');
  const [history, setHistory] = useState<string[]>([
    '$ kubectl get nodes',
    'NAME            STATUS   ROLES           AGE',
    'worker-node-1   Ready    worker          14d',
    'worker-node-2   Ready    worker          14d',
    'Type a command or click a quick chip below.',
  ]);

  const runCmd = (raw: string) => {
    const cmd = raw.trim().replace(/\s+/g, ' ');
    if (!cmd) return;
    let out: string[] = [];

    if (cmd === 'help') {
      out = ['Available: get pods | get nodes | get svc | describe pod billing-api-0 | logs billing-api-0 | scale deployment billing-api --replicas=N | clear'];
    } else if (cmd === 'clear') {
      setHistory([]);
      return;
    } else if (cmd === 'kubectl get nodes') {
      out = ['NAME            STATUS   VERSION', 'worker-node-1   Ready    v1.31.0', 'worker-node-2   Ready    v1.31.0'];
    } else if (cmd === 'kubectl get pods') {
      out = [
        'NAME              READY   STATUS    RESTARTS   NODE',
        ...Array.from({ length: replicas }, (_, i) => `billing-api-${i}     1/1     Running   0          worker-node-${(i % 2) + 1}`),
      ];
    } else if (cmd === 'kubectl get svc') {
      out = ['NAME          TYPE        CLUSTER-IP     PORT(S)', 'billing-svc   ClusterIP   10.96.42.18    80/TCP'];
    } else if (cmd.startsWith('kubectl describe pod')) {
      out = ['State: Running | Limits: 512Mi | Probes: readiness OK, liveness OK', 'Events: Pulled image -> Created -> Started container api'];
    } else if (cmd.startsWith('kubectl logs')) {
      out = ['{"level":"info","msg":"listening on :8080"}', '{"level":"info","route":"/healthz","status":200}'];
    } else if (/^kubectl scale deployment billing-api --replicas=\d+$/.test(cmd)) {
      const n = Math.min(8, Math.max(1, Number(cmd.split('=')[1])));
      setReplicas(n);
      out = [`deployment.apps/billing-api scaled to ${n} replicas.`];
    } else {
      out = [`Simulated error: unknown command "${cmd}". Type "help" to see supported kubectl commands.`];
    }

    setHistory((prev) => [...prev.slice(-16), `$ ${cmd}`, ...out]);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    runCmd(input);
    setInput('');
  };

  return (
    <section className="viz-root" aria-label="Simulated kubectl Terminal">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Simulated `kubectl` Terminal (K8wiz Style)</h3>
          <p className="viz-sub">Practice inspecting pods, logs, services, and scaling replicas safely right in your browser.</p>
        </div>
        <span className="tag tag-accent mono">replicas: {replicas}</span>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {SUGGESTIONS.map((s) => (
            <button key={s} type="button" className="chip mono" style={{ fontSize: '0.7rem' }} onClick={() => runCmd(s)}>
              {s.replace('kubectl ', '')}
            </button>
          ))}
        </div>

        <div className="bento-card-dark mono" style={{ padding: '16px', fontSize: '0.77rem', minHeight: '210px', maxHeight: '300px', overflowY: 'auto', lineHeight: 1.65 }}>
          {history.map((line, i) => (
            <div key={i} style={{ color: line.startsWith('$') ? 'var(--accent)' : 'var(--spot-ink)' }}>
              {line}
            </div>
          ))}
        </div>

        <form onSubmit={onSubmit} style={{ display: 'flex', gap: '8px' }}>
          <input
            type="text"
            className="input mono"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="kubectl get pods"
            aria-label="Enter kubectl command"
          />
          <button type="submit" className="btn btn-accent btn-sm">Run</button>
        </form>
      </div>
    </section>
  );
}
