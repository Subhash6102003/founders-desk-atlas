import { ALL_WORKFLOWS, type WorkflowId } from '../data/workflows';
import { navigate } from '../lib/router';
import { WorkflowEngine } from '../components/workflows/WorkflowEngine';
import { RailwayBackendCanvas } from '../components/workflows/RailwayBackendCanvas';
import { ToolDecisionMatrix } from '../components/workflows/ToolDecisionMatrix';
import { PythonTutorTracer } from '../components/workflows/PythonTutorTracer';

interface WorkflowsPageProps {
  wfId: string;
}

export function WorkflowsPage({ wfId }: WorkflowsPageProps) {
  const active = ALL_WORKFLOWS.find((w) => w.id === wfId) ?? ALL_WORKFLOWS[0];

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header>
        <p className="eyebrow">Railway-Style Backend Canvas · {ALL_WORKFLOWS.length} Distinct Flows · Decision Matrices</p>
        <h1 className="display" style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
          Live Backend Architecture &amp; {ALL_WORKFLOWS.length} Unique Request Workflows
        </h1>
        <p style={{ color: 'var(--ink-muted)', marginTop: '4px', fontSize: '0.9rem', maxWidth: '72ch' }}>
          Drag connected backend service cards just like Railway, simulate Redis outages or 10× traffic bursts, switch between {ALL_WORKFLOWS.length} distinct topic-specific workflows (Java WORA/JVM, CPU Cache, Goroutines, Compilers, HashMaps, B+ Trees, Raft, TLS 1.3, Token Bucket, Sales &amp; Ledger), compare GA4 vs. Amplitude, and step through memory line by line.
        </p>
      </header>

      <RailwayBackendCanvas />

      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {ALL_WORKFLOWS.map((w) => (
            <button
              key={w.id}
              type="button"
              className="chip"
              aria-pressed={active.id === w.id}
              onClick={() => navigate({ view: 'workflows', wfId: w.id })}
            >
              {w.shortTitle}
            </button>
          ))}
        </div>
        <WorkflowEngine workflowId={active.id as WorkflowId} />
      </section>

      <ToolDecisionMatrix defaultId="ga4-vs-amplitude" />

      <PythonTutorTracer />
    </main>
  );
}
