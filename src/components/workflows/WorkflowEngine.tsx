import { useEffect, useId, useMemo, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';
import type { NodeZone, WorkflowId, WorkflowNode } from '../../data/workflows';
import { WORKFLOW_MAP } from '../../data/workflows';

/** Renders lightweight inline `code` and **bold** segments cleanly without leaking raw markdown characters. */
export function renderInlineCode(text: string): ReactNode {
  const tokens = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  if (tokens.length === 1) return text;
  return tokens.map((tok, idx) => {
    if (tok.startsWith('`') && tok.endsWith('`') && tok.length >= 2) {
      return (
        <code
          key={idx}
          className="mono"
          style={{
            fontSize: '0.88em',
            padding: '1px 5px',
            borderRadius: '5px',
            background: 'var(--bg-inset)',
            color: 'var(--ink-primary)',
          }}
        >
          {tok.slice(1, -1)}
        </code>
      );
    }
    if (tok.startsWith('**') && tok.endsWith('**') && tok.length >= 4) {
      return <strong key={idx}>{tok.slice(2, -2)}</strong>;
    }
    return tok;
  });
}

const NODE_HW = 74;
const NODE_HH = 31;

/** Clips ray from rectangle center `(cx, cy)` toward `(tx, ty)` to exit cleanly at the border. */
function clipToNodeEdge(cx: number, cy: number, tx: number, ty: number, pad = 4): { x: number; y: number } {
  const dx = tx - cx;
  const dy = ty - cy;
  if (dx === 0 && dy === 0) return { x: cx, y: cy };
  const hw = NODE_HW + pad;
  const hh = NODE_HH + pad;
  const sx = dx !== 0 ? hw / Math.abs(dx) : Infinity;
  const sy = dy !== 0 ? hh / Math.abs(dy) : Infinity;
  const t = Math.min(sx, sy);
  return { x: cx + dx * t, y: cy + dy * t };
}

interface CurvedEdgeGeometry {
  d: string;
  lx: number;
  ly: number;
}

function buildEdgeGeometry(a: WorkflowNode, b: WorkflowNode, hasReverse: boolean): CurvedEdgeGeometry {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const dist = Math.hypot(dx, dy) || 1;
  // Left-hand normal of directed vector a -> b; opposite edges naturally curve to opposite sides with +offset
  const nx = dy / dist;
  const ny = -dx / dist;

  let curveOffset = 0;
  if (hasReverse) {
    curveOffset = 28;
  } else if (Math.abs(dy) < 12) {
    curveOffset = 20;
  }

  const midX = (a.x + b.x) / 2 + nx * curveOffset;
  const midY = (a.y + b.y) / 2 + ny * curveOffset;

  const start = clipToNodeEdge(a.x, a.y, midX, midY, 2);
  const end = clipToNodeEdge(b.x, b.y, midX, midY, 5);
  const d = `M ${start.x.toFixed(1)} ${start.y.toFixed(1)} Q ${midX.toFixed(1)} ${midY.toFixed(1)} ${end.x.toFixed(1)} ${end.y.toFixed(1)}`;
  // Exact quadratic Bezier midpoint at t = 0.5
  const lx = 0.25 * start.x + 0.5 * midX + 0.25 * end.x;
  const ly = 0.25 * start.y + 0.5 * midY + 0.25 * end.y;
  return { d, lx, ly };
}

interface WorkflowEngineProps {
  workflowId: WorkflowId;
  compact?: boolean;
  autoPlayInitial?: boolean;
}

const ZONE_COLORS: Record<NodeZone, { border: string; badge: string; ink: string; label: string }> = {
  USER: { border: '#6366f1', badge: '#6366f1', ink: '#FFFFFF', label: 'USER' },
  EDGE: { border: '#0ea5e9', badge: '#0ea5e9', ink: '#0f172a', label: 'EDGE' },
  SERVER: { border: '#8b5cf6', badge: '#8b5cf6', ink: '#FFFFFF', label: 'SERVER' },
  CACHE: { border: '#84cc16', badge: '#84cc16', ink: '#141517', label: 'RAM' },
  QUEUE: { border: '#f59e0b', badge: '#f59e0b', ink: '#141517', label: 'QUEUE' },
  DB: { border: '#ef4444', badge: '#ef4444', ink: '#FFFFFF', label: 'DISK / DB' },
  AI: { border: '#ec4899', badge: '#ec4899', ink: '#FFFFFF', label: 'AI / GPU' },
  RESPONSE: { border: '#10b981', badge: '#10b981', ink: '#0f172a', label: 'OUT' },
};

export function WorkflowEngine({ workflowId, compact = false, autoPlayInitial = false }: WorkflowEngineProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `arrow-${uid}`;
  const arrowActId = `arrow-act-${uid}`;
  const gridId = `grid-${uid}`;
  const wf = WORKFLOW_MAP.get(workflowId)!;
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(autoPlayInitial);
  const [speedMs, setSpeedMs] = useState(1450);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const scenario = wf.scenarios[Math.min(scenarioIdx, wf.scenarios.length - 1)] ?? wf.scenarios[0];
  const activeStep = scenario.steps[Math.min(stepIdx, scenario.steps.length - 1)] ?? scenario.steps[0];

  useEffect(() => {
    setScenarioIdx(0);
    setStepIdx(0);
    setPlaying(autoPlayInitial);
  }, [workflowId, autoPlayInitial]);

  useEffect(() => {
    if (!playing) return;
    const t = window.setTimeout(() => {
      setStepIdx((s) => (s + 1) % scenario.steps.length);
    }, speedMs);
    return () => window.clearTimeout(t);
  }, [playing, stepIdx, scenario.steps.length, speedMs]);

  const cumulativeMs = useMemo(
    () => scenario.steps.slice(0, stepIdx + 1).reduce((sum, s) => sum + s.latencyMs, 0),
    [scenario.steps, stepIdx]
  );

  const visitedSet = useMemo(
    () => new Set(scenario.steps.slice(0, stepIdx + 1).map((s) => s.nodeId)),
    [scenario.steps, stepIdx]
  );

  const nodeMap = useMemo(() => new Map(scenario.nodes.map((n) => [n.id, n])), [scenario.nodes]);
  const edgeDirSet = useMemo(() => new Set(scenario.edges.map((e) => `${e.from}->${e.to}`)), [scenario.edges]);

  const edgeGeoms = useMemo(
    () =>
      scenario.edges.map((edge) => {
        const a = nodeMap.get(edge.from);
        const b = nodeMap.get(edge.to);
        if (!a || !b) return null;
        const hasReverse = edgeDirSet.has(`${edge.to}->${edge.from}`);
        return {
          edge,
          isActEdge: activeStep.fromNodeId === edge.from && activeStep.nodeId === edge.to,
          geom: buildEdgeGeometry(a, b, hasReverse),
        };
      }),
    [scenario.edges, nodeMap, edgeDirSet, activeStep.fromNodeId, activeStep.nodeId]
  );

  const activeEdgeGeom = useMemo(() => {
    if (!activeStep.fromNodeId) return undefined;
    const hit = edgeGeoms.find((item) => item && item.isActEdge);
    if (hit) return hit.geom;
    const a = nodeMap.get(activeStep.fromNodeId);
    const b = nodeMap.get(activeStep.nodeId);
    if (!a || !b) return undefined;
    return buildEdgeGeometry(a, b, false);
  }, [edgeGeoms, activeStep.fromNodeId, activeStep.nodeId, nodeMap]);

  const activeNode = nodeMap.get(activeStep.nodeId);

  return (
    <section className="viz-root" aria-label={`Interactive Workflow: ${wf.title}`}>
      <div className="viz-header">
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className="tag tag-accent mono">{wf.category}</span>
            <span className="tag mono">Guided walkthrough · Simulated</span>
            <span className="mono tabular" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
              Hop {stepIdx + 1}/{scenario.steps.length} · {cumulativeMs > 0 ? `${cumulativeMs} ms (sim)` : 'Step Trace'}
            </span>
          </div>
          <h3 className="viz-title" style={{ marginTop: '4px' }}>{wf.title}</h3>
          {!compact && <p className="viz-sub">{wf.description}</p>}
        </div>

        {wf.scenarios.length > 1 && (
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {wf.scenarios.map((sc, i) => (
              <button
                key={sc.id}
                type="button"
                className="chip"
                aria-pressed={i === scenarioIdx}
                onClick={() => {
                  setScenarioIdx(i);
                  setStepIdx(0);
                  setPlaying(false);
                }}
              >
                {sc.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '14px', minWidth: 0 }}>
        {/* Animated SVG Workflow Canvas */}
        <div style={{ overflowX: 'auto', minWidth: 0, maxWidth: '100%', border: '1px solid var(--border-hairline)', borderRadius: '16px', background: 'var(--spot-bg)', padding: '8px' }}>
          <svg viewBox="0 0 960 295" style={{ width: '100%', minWidth: compact ? '480px' : '560px', display: 'block' }} role="img" aria-label={scenario.summary}>
            <defs>
              <marker id={arrowId} markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="rgba(255,255,255,0.45)" />
              </marker>
              <marker id={arrowActId} markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                <polygon points="0 0, 8 3, 0 6" fill="#D4F25F" />
              </marker>
            </defs>

            {/* Subtle Blueprint Grid Dots */}
            <pattern id={gridId} width="28" height="28" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1" fill="rgba(255,255,255,0.08)" />
            </pattern>
            <rect width="960" height="295" fill={`url(#${gridId})`} />

            {/* Layer 1: Edge Conduits */}
            {edgeGeoms.map((item) => {
              if (!item) return null;
              const { edge, isActEdge, geom } = item;
              return (
                <path
                  key={`line-${edge.from}-${edge.to}-${edge.label ?? ''}`}
                  d={geom.d}
                  fill="none"
                  stroke={isActEdge ? '#D4F25F' : edge.dashed ? 'rgba(185,173,240,0.45)' : 'rgba(255,255,255,0.3)'}
                  strokeWidth={isActEdge ? 3.2 : 1.75}
                  strokeDasharray={edge.dashed && !isActEdge ? '5 5' : undefined}
                  markerEnd={isActEdge ? `url(#${arrowActId})` : `url(#${arrowId})`}
                />
              );
            })}

            {/* Layer 2: Clickable Architecture Nodes */}
            {scenario.nodes.map((n) => {
              const isAct = activeStep.nodeId === n.id;
              const isVis = visitedSet.has(n.id);
              const z = ZONE_COLORS[n.zone];
              const selectNode = () => {
                const hitIdx = scenario.steps.findIndex((s) => s.nodeId === n.id);
                if (hitIdx >= 0) {
                  setPlaying(false);
                  setStepIdx(hitIdx);
                }
              };
              return (
                <g
                  key={n.id}
                  role="button"
                  tabIndex={0}
                  aria-label={`Jump to ${n.label} (${n.sublabel})`}
                  onClick={selectNode}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      selectNode();
                    }
                  }}
                  style={{ cursor: 'pointer', outline: 'none' }}
                >
                  <rect
                    x={n.x - 74}
                    y={n.y - 31}
                    width="148"
                    height="62"
                    rx="12"
                    fill={isAct ? '#25272C' : '#18191D'}
                    stroke={isAct ? '#D4F25F' : isVis ? z.border : 'rgba(255,255,255,0.22)'}
                    strokeWidth={isAct ? 2.8 : 1.5}
                  />
                  {/* Zone top badge */}
                  <rect x={n.x - 32} y={n.y - 40} width="64" height="16" rx="8" fill={isAct ? '#D4F25F' : z.badge} />
                  <text
                    x={n.x}
                    y={n.y - 29}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize="8.2"
                    fontWeight="700"
                    fill={isAct ? '#141517' : z.ink}
                  >
                    {z.label}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 3}
                    textAnchor="middle"
                    fontFamily="var(--font-display)"
                    fontSize="12"
                    fontWeight="700"
                    fill="#FFFFFF"
                  >
                    {n.label}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + 19}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize="9.2"
                    fill="rgba(255,255,255,0.68)"
                  >
                    {n.sublabel}
                  </text>
                </g>
              );
            })}

            {/* Layer 3: Edge Label Pills (always crisp & unoccluded!) */}
            {edgeGeoms.map((item) => {
              if (!item) return null;
              const { edge, isActEdge, geom } = item;
              const label = edge.label;
              if (!label) return null;
              const pillW = Math.max(40, label.length * 6.2 + 12);
              return (
                <g key={`lbl-${edge.from}-${edge.to}-${label}`} style={{ pointerEvents: 'none' }}>
                  <rect
                    x={geom.lx - pillW / 2}
                    y={geom.ly - 9}
                    width={pillW}
                    height={18}
                    rx={9}
                    fill="#141517"
                    stroke={isActEdge ? '#D4F25F' : 'rgba(255,255,255,0.22)'}
                    strokeWidth={isActEdge ? 1.4 : 0.9}
                  />
                  <text
                    x={geom.lx}
                    y={geom.ly + 3.2}
                    textAnchor="middle"
                    fontFamily="var(--font-mono)"
                    fontSize="9"
                    fontWeight={isActEdge ? '700' : '600'}
                    fill={isActEdge ? '#D4F25F' : 'rgba(255,255,255,0.84)'}
                  >
                    {edge.label}
                  </text>
                </g>
              );
            })}

            {/* Layer 4: Signal Packet animates once per step (no endless idle motion) */}
            {activeEdgeGeom && (
              reducedMotion ? (
                <circle
                  cx={activeEdgeGeom.lx}
                  cy={activeEdgeGeom.ly}
                  r="6"
                  fill="#D4F25F"
                  stroke="#141517"
                  strokeWidth="2"
                />
              ) : (
                <circle r="6.5" fill="#D4F25F" stroke="#141517" strokeWidth="2">
                  <animateMotion
                    key={`${scenario.id}-${stepIdx}`}
                    dur="0.65s"
                    repeatCount="1"
                    fill="freeze"
                    path={activeEdgeGeom.d}
                  />
                </circle>
              )
            )}
          </svg>
        </div>

        {/* Playback Controls */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={stepIdx === 0}
            onClick={() => { setPlaying(false); setStepIdx((s) => Math.max(0, s - 1)); }}
            aria-label="Previous hop"
          >
            <ChevronLeft size={14} /> Prev
          </button>
          <button type="button" className="btn btn-accent btn-sm" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={14} /> : <Play size={14} />}
            {playing ? 'Pause Flow' : 'Play Flow'}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={stepIdx >= scenario.steps.length - 1}
            onClick={() => { setPlaying(false); setStepIdx((s) => Math.min(scenario.steps.length - 1, s + 1)); }}
            aria-label="Next hop"
          >
            Next <ChevronRight size={14} />
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setPlaying(false); setStepIdx(0); }}>
            <RotateCcw size={14} /> Reset
          </button>
          <select className="select" aria-label="Flow playback speed" value={speedMs} onChange={(e) => setSpeedMs(Number(e.target.value))} style={{ width: '104px', padding: '5px 8px', fontSize: '0.78rem' }}>
            <option value={2200}>0.6× Slow</option>
            <option value={1450}>1× Normal</option>
            <option value={800}>2× Fast</option>
          </select>
          <span className="tag tag-accent mono tabular" style={{ marginLeft: 'auto' }}>
            {scenario.badge}
          </span>
        </div>

        {/* Live Step Inspector: Plain English + Exact Payload/State */}
        <div className={compact ? '' : 'split-2'} style={{ display: 'grid', gap: '12px' }}>
          <div className="panel-subtle" style={{ borderLeft: '4px solid var(--accent)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
              <span className="mono" style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
                Step {stepIdx + 1}: {activeNode?.storageType}
              </span>
              {activeStep.statusTag && <span className="tag tag-ok">{activeStep.statusTag}</span>}
            </div>
            <h4 className="display" style={{ fontSize: '1rem', fontWeight: 700 }}>{activeStep.title}</h4>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '4px', lineHeight: 1.55 }}>
              {renderInlineCode(activeStep.explanation)}
            </p>
            {!compact && (
              <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', marginTop: '6px' }}>
                <strong>Why this layer exists:</strong> {renderInlineCode(activeStep.whyHere)}
              </p>
            )}
          </div>

          {!compact && (
            <div className="bento-card-dark" style={{ padding: '14px 16px' }}>
              <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '6px' }}>
                Live Data / State at This Hop
              </div>
              <pre className="code-block" style={{ background: 'transparent', padding: 0, whiteSpace: 'pre-wrap', fontSize: '0.76rem' }}>
                {activeStep.payload}
              </pre>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
