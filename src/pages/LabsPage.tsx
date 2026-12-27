import { useState } from 'react';
import type { VizId } from '../types/atlas';
import { LAB_CATALOG } from '../data';
import { navigate } from '../lib/router';
import { LabRenderer } from '../components/labs/LabRenderer';

interface LabsPageProps {
  labId: VizId;
}

export function LabsPage({ labId }: LabsPageProps) {
  const [group, setGroup] = useState<'All' | 'Tech' | 'Data & AI' | 'Business & Ops'>('All');
  const visible = group === 'All' ? LAB_CATALOG : LAB_CATALOG.filter((l) => l.group === group);
  const current = LAB_CATALOG.find((l) => l.id === labId) ?? LAB_CATALOG[0];

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <p className="eyebrow">Interactive Visual Engines</p>
          <h1 className="display" style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.2rem)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.12 }}>
            {LAB_CATALOG.length} Working Visualizers &amp; Simulators
          </h1>
          <p style={{ color: 'var(--ink-secondary)', marginTop: '6px', maxWidth: '64ch', fontSize: '0.94rem' }}>
            Manipulate memory slots, kill Kubernetes nodes, slide traffic to 100k QPS, test float rounding bugs, inspect self-attention, and model startup dilution live. All illustrative models are clearly labeled.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {(['All', 'Tech', 'Data & AI', 'Business & Ops'] as const).map((g) => (
            <button key={g} type="button" className="chip" aria-pressed={group === g} onClick={() => setGroup(g)}>
              {g}
            </button>
          ))}
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '8px' }}>
        {visible.map((lab) => {
          const active = lab.id === current.id;
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => navigate({ view: 'labs', labId: lab.id })}
              className={`child-node-card ${active ? '' : ''}`}
              style={{
                padding: '12px',
                borderColor: active ? 'var(--accent)' : undefined,
                background: active ? 'var(--accent-soft)' : undefined,
              }}
            >
              <span className="mono" style={{ fontSize: '0.68rem', color: active ? 'var(--accent)' : 'var(--ink-muted)' }}>
                {lab.group}
              </span>
              <strong style={{ fontSize: '0.88rem', color: 'var(--ink-primary)' }}>{lab.shortTitle}</strong>
            </button>
          );
        })}
      </div>

      <LabRenderer vizId={current.id} />
    </main>
  );
}
