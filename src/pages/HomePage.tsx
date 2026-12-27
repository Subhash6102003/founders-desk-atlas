import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Code2,
  Cpu,
  Layers,
  Sparkles,
} from 'lucide-react';
import { ALL_NODES, ATLAS_COUNTS, SCHOOLS, getSchoolStats } from '../data';
import { navigate } from '../lib/router';
import { MOTION, prefersReducedMotion } from '../motion/curves';
import { LabRenderer } from '../components/labs/LabRenderer';
import type { VizId } from '../types/atlas';

interface HomePageProps {
  completedSet: ReadonlySet<string>;
}

const PREVIEW_TABS: { id: VizId; label: string }[] = [
  { id: 'algo-player', label: 'Algorithm Player' },
  { id: 'system-evolution', label: 'Scale Evolution (1→K8s)' },
  { id: 'memory-ds', label: 'RAM: Array vs. Linked List' },
  { id: 'kubernetes', label: 'Kubernetes Failover' },
  { id: 'ai-attention', label: 'AI Self-Attention & RAG' },
];

const BAR_METRICS = [
  { label: 'CS & DSA', dim: 42, active: false },
  { label: 'Apps', dim: 58, active: false },
  { label: 'SysDesign', dim: 46, active: false },
  { label: 'K8s / AI', lime: 88, lav: 64, active: true },
  { label: 'Security', dim: 52, active: false },
  { label: 'Design', dim: 44, active: false },
  { label: 'Growth', dim: 62, active: false },
];

export function HomePage({ completedSet }: HomePageProps) {
  const [previewLab, setPreviewLab] = useState<VizId>('algo-player');
  const [groupFilter, setGroupFilter] = useState<'All' | 'Core Tech' | 'Data & AI' | 'Design & Media' | 'Business & Ops'>('All');
  const rootRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      gsap.from('.bento-reveal', {
        y: 12,
        opacity: 0,
        duration: MOTION.base,
        stagger: 0.04,
        ease: MOTION.ease,
        clearProps: 'transform,opacity',
      });
    },
    { scope: rootRef }
  );

  // Real computed distribution from graph
  const techNodes = ALL_NODES.filter((n) => {
    const s = SCHOOLS.find((x) => x.id === n.schoolId);
    return s?.group === 'Core Tech';
  }).length;
  const aiNodes = ALL_NODES.filter((n) => {
    const s = SCHOOLS.find((x) => x.id === n.schoolId);
    return s?.group === 'Data & AI';
  }).length;
  const bizNodes = ALL_NODES.length - techNodes - aiNodes;

  const techPct = Math.round((techNodes / ALL_NODES.length) * 100);
  const aiPct = Math.round((aiNodes / ALL_NODES.length) * 100);
  const bizPct = 100 - techPct - aiPct;

  const visibleSchools = groupFilter === 'All' ? SCHOOLS : SCHOOLS.filter((s) => s.group === groupFilter);

  return (
    <main ref={rootRef} className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Clean Dashboard Page Title */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h1 className="display" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.1 }}>
            Atlas Overview
          </h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
            Interactive visual learning across CS, DSA patterns, system design, Kubernetes, AI, design &amp; entrepreneurship.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-accent btn-sm" onClick={() => navigate({ view: 'workflows', wfId: 'system-api' })}>
            Live Workflows ({ATLAS_COUNTS.workflows})
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate({ view: 'languages', tab: 'languages' })}>
            <Code2 size={14} /> {ATLAS_COUNTS.languages} Languages
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'atlas', nodeId: 'school-cs-dsa' })}>
            Open Roadmaps <ArrowRight size={14} />
          </button>
        </div>
      </header>

      {/* Bento Contrast Dashboard Grid (Reference Aesthetic) */}
      <section className="bento-grid-overview" aria-label="Curriculum overview metrics">
        {/* Card 1: Proportional Overlapping Bubble Cluster + Horizontal Bars */}
        <article className="bento-card area-bubble bento-reveal" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '0.92rem' }}>
              <Layers size={16} /> Curriculum Split
            </span>
            <span className="delta-pill">{ATLAS_COUNTS.schools} Schools</span>
          </header>

          <div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="big-metric">{ATLAS_COUNTS.nodes}</span>
              <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>recursive nodes</span>
            </div>
          </div>

          {/* Overlapping Proportional Bubbles */}
          <svg viewBox="0 0 320 205" style={{ width: '100%', maxHeight: '215px', marginInline: 'auto' }} role="img" aria-label={`Curriculum node share: ${techNodes} Core Tech, ${bizNodes} Business & Design, ${aiNodes} Data & AI`}>
            {/* Lavender Bubble: Core Tech */}
            <circle cx="118" cy="96" r="76" fill="var(--accent-secondary)" />
            <text x="116" y="92" textAnchor="middle" fontFamily="var(--font-display)" fontSize="24" fontWeight="700" fill="#141517">{techNodes}</text>
            <text x="116" y="112" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="#141517">Core Tech</text>

            {/* Dark Bubble: Business & Design */}
            <circle cx="222" cy="106" r="56" fill="var(--accent-tertiary)" stroke="var(--bg-surface)" strokeWidth="4" />
            <text x="222" y="102" textAnchor="middle" fontFamily="var(--font-display)" fontSize="20" fontWeight="700" fill="#FFFFFF">{bizNodes}</text>
            <text x="222" y="119" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9.5" fill="#D4D4D8">Biz &amp; Design</text>

            {/* Lime Bubble: Data & AI */}
            <circle cx="170" cy="158" r="40" fill="var(--accent)" stroke="var(--bg-surface)" strokeWidth="4" />
            <text x="170" y="156" textAnchor="middle" fontFamily="var(--font-display)" fontSize="17" fontWeight="700" fill="#141517">{aiNodes}</text>
            <text x="170" y="170" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="8.5" fill="#141517">Data &amp; AI</text>
          </svg>

          {/* Thick Horizontal Proportion Bars */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: 'auto' }}>
            {[
              { label: 'Core Tech', pct: techPct, color: 'var(--accent-secondary)' },
              { label: 'Biz & Design', pct: bizPct, color: 'var(--ink-primary)' },
              { label: 'Data & AI', pct: aiPct, color: 'var(--accent)' },
            ].map((row) => (
              <div key={row.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '5px' }}>
                  <span className="display tabular" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{row.pct}%</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{row.label}</span>
                </div>
                <div className="thick-track">
                  <div className="thick-fill" style={{ width: `${row.pct}%`, background: row.color }} />
                </div>
              </div>
            ))}
          </div>
        </article>

        {/* Card 2: Stacked Tabular Metric Tiles */}
        <div className="area-stats bento-reveal">
          <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer' }} onClick={() => navigate({ view: 'labs', labId: 'algo-player' })}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '0.9rem' }}>
                <Cpu size={16} /> Interactive Labs
              </span>
              <span className="delta-pill">Live</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '12px' }}>
              <div>
                <span className="big-metric">{ATLAS_COUNTS.labs}</span>
                <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginLeft: '6px' }}>simulators</span>
              </div>
              <div style={{ textAlign: 'right', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                Algorithms · RAM<br />K8s · AI · Economics
              </div>
            </div>
          </article>

          <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', cursor: 'pointer' }} onClick={() => navigate({ view: 'labs', labId: 'dsa-patterns' })}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontWeight: 600, fontSize: '0.9rem' }}>
                <Activity size={16} /> DSA Patterns &amp; Prompts
              </span>
              <Sparkles size={14} style={{ color: 'var(--ink-muted)' }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '12px' }}>
              <div>
                <span className="big-metric">{ATLAS_COUNTS.dsaPatterns}</span>
                <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginLeft: '6px' }}>patterns</span>
              </div>
              <div style={{ textAlign: 'right', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                {ATLAS_COUNTS.languages} languages<br />{ATLAS_COUNTS.prompts} prompt blueprints
              </div>
            </div>
          </article>
        </div>

        {/* Card 3: Dot-Matrix School Mastery Heatmap */}
        <article className="bento-card bento-reveal area-dot" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 600, fontSize: '0.92rem' }}>Mastery Matrix</span>
            <span className="delta-pill">{Math.round((completedSet.size / Math.max(1, ALL_NODES.length)) * 100)}%</span>
          </header>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span className="big-metric">{completedSet.size}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>of {ALL_NODES.length} completed</span>
          </div>

          {/* 14 Dot Columns representing the 14 Schools */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(14, minmax(0, 1fr))', gap: '5px', alignItems: 'end', marginTop: 'auto', paddingTop: '8px' }} role="img" aria-label="14-school depth and mastery dot grid">
            {SCHOOLS.map((s) => {
              const st = getSchoolStats(s.id, completedSet);
              const totalDots = Math.min(7, Math.max(2, Math.round(st.total / 3)));
              const doneDots = st.total > 0 ? Math.ceil((st.done / st.total) * totalDots) : 0;
              return (
                <button
                  key={s.id}
                  type="button"
                  title={`${s.number} ${s.shortTitle}: ${st.done}/${st.total} understood`}
                  onClick={() => navigate({ view: 'atlas', nodeId: s.rootNodeId })}
                  style={{ display: 'flex', flexDirection: 'column-reverse', gap: '4px', alignItems: 'center' }}
                >
                  {Array.from({ length: totalDots }, (_, i) => (
                    <span
                      key={i}
                      style={{
                        width: '100%',
                        maxWidth: '12px',
                        aspectRatio: '1',
                        borderRadius: '99px',
                        background:
                          i < doneDots
                            ? 'var(--accent)'
                            : 'var(--accent-secondary)',
                        opacity: i < doneDots ? 1 : Math.max(0.28, 0.9 - i * 0.1),
                      }}
                    />
                  ))}
                </button>
              );
            })}
          </div>
          <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.64rem', color: 'var(--ink-muted)' }}>
            <span>01 CS &amp; DSA</span>
            <span>Click dot column</span>
            <span>14 OS</span>
          </div>
        </article>

        {/* Card 4: Dark Contrast Spotlight Card with Hatched Bar Chart */}
        <article className="bento-card-dark area-sleep bento-reveal" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontWeight: 600, fontSize: '0.96rem' }}>Visual Coverage &amp; Interactive Depth</span>
              <span className="mono" style={{ fontSize: '0.66rem', color: 'var(--spot-muted)', padding: '2px 8px', borderRadius: '99px', border: '1px solid rgba(255,255,255,0.16)' }}>
                Simulated chart
              </span>
            </div>
            <button type="button" className="chip" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff', borderColor: 'rgba(255,255,255,0.14)' }} onClick={() => navigate({ view: 'labs', labId: 'system-evolution' })}>
              Explore All {ATLAS_COUNTS.labs} Labs <ArrowUpRight size={13} />
            </button>
          </header>

          <div style={{ display: 'flex', gap: '28px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '5px', height: '32px', borderRadius: '99px', background: 'var(--accent)' }} />
              <div>
                <div className="display tabular" style={{ fontSize: '1.45rem', fontWeight: 700, lineHeight: 1.05 }}>{ATLAS_COUNTS.labs} Labs</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--spot-muted)' }}>Interactive Simulators</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ width: '5px', height: '32px', borderRadius: '99px', background: 'var(--accent-secondary)' }} />
              <div>
                <div className="display tabular" style={{ fontSize: '1.45rem', fontWeight: 700, lineHeight: 1.05 }}>{ATLAS_COUNTS.frameworks} Stacks</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--spot-muted)' }}>Web, Mobile, Desktop &amp; K8s</div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: '8px', alignItems: 'end', height: '138px', marginTop: 'auto', paddingInline: '2px' }}>
            {BAR_METRICS.map((m) => (
              <div key={m.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', height: '100%', justifyContent: 'flex-end', minWidth: 0 }}>
                {m.active ? (
                  <div style={{ display: 'flex', gap: '5px', alignItems: 'flex-end', height: '98px', width: '100%', justifyContent: 'center' }}>
                    <div style={{ width: '44%', height: `${m.lime}%`, borderRadius: '99px', background: 'var(--accent)' }} />
                    <div style={{ width: '44%', height: `${m.lav}%`, borderRadius: '99px', background: 'var(--accent-secondary)' }} />
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '5px', alignItems: 'flex-end', height: '98px', width: '100%', justifyContent: 'center' }}>
                    <div className="hatched-bar" style={{ width: '44%', height: `${m.dim}%`, borderRadius: '99px' }} />
                    <div className="hatched-bar" style={{ width: '44%', height: `${Math.max(24, (m.dim ?? 40) - 16)}%`, borderRadius: '99px' }} />
                  </div>
                )}
                <span className="mono" style={{ fontSize: '0.62rem', color: m.active ? '#FFFFFF' : 'var(--spot-muted)', fontWeight: m.active ? 700 : 400, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '100%', textAlign: 'center', paddingInline: '2px' }}>
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </article>
      </section>

      {/* Interactive Live Visualizer Deck */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <h2 className="display" style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
            Live Interactive Workbench
          </h2>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate({ view: 'labs', labId: previewLab })}>
            Open Full Lab <ArrowUpRight size={14} />
          </button>
        </div>

        <div className="tab-bar" role="tablist" aria-label="Featured interactive visualizers">
          {PREVIEW_TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              className="tab-btn"
              aria-selected={previewLab === t.id}
              onClick={() => setPreviewLab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <LabRenderer vizId={previewLab} />
      </section>

      {/* 14-School Complete Directory Table */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <h2 className="display" style={{ fontSize: '1.3rem', fontWeight: 700, letterSpacing: '-0.02em' }}>
            All 14 Recursive Roadmap Schools
          </h2>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {(['All', 'Core Tech', 'Data & AI', 'Design & Media', 'Business & Ops'] as const).map((g) => (
              <button key={g} type="button" className="chip" aria-pressed={groupFilter === g} onClick={() => setGroupFilter(g)}>
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="directory-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>No.</th>
                <th>School</th>
                <th>Track</th>
                <th>Core Question Answered</th>
                <th>Mastery</th>
                <th aria-label="Open" />
              </tr>
            </thead>
            <tbody>
              {visibleSchools.map((s) => {
                const st = getSchoolStats(s.id, completedSet);
                const pct = st.total === 0 ? 0 : st.done / st.total;
                return (
                  <tr key={s.id} className="clickable" onClick={() => navigate({ view: 'atlas', nodeId: s.rootNodeId })}>
                    <td className="mono tabular" style={{ color: 'var(--ink-muted)' }}>{s.number}</td>
                    <td>
                      <strong>{s.title}</strong>
                      <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '2px', maxWidth: '38ch' }}>{s.tagline}</div>
                    </td>
                    <td><span className="tag">{s.group}</span></td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', maxWidth: '36ch' }}>
                      {s.heroQuestion}
                    </td>
                    <td style={{ minWidth: '118px' }}>
                      <div className="mono tabular" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)', marginBottom: '4px' }}>
                        {st.done}/{st.total}
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ transform: `scaleX(${pct})` }} />
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}><ArrowRight size={15} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
