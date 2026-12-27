import type { AtlasNode } from '../../types/atlas';

interface RoadmapCanvasProps {
  currentNode: AtlasNode;
  prereqs: AtlasNode[];
  childrenNodes: AtlasNode[];
  completedSet: ReadonlySet<string>;
  onSelect: (nodeId: string) => void;
}

export function RoadmapCanvas({
  currentNode,
  prereqs,
  childrenNodes,
  completedSet,
  onSelect,
}: RoadmapCanvasProps) {
  const height = Math.max(260, Math.max(prereqs.length, childrenNodes.length, 1) * 76 + 40);
  const cy = height / 2;

  const colLeftX = 110;
  const colMidX = 410;
  const colRightX = 710;

  const yPos = (idx: number, total: number) => {
    if (total <= 1) return cy;
    const span = Math.min(height - 90, total * 72);
    return cy - span / 2 + (idx * span) / (total - 1);
  };

  return (
    <div style={{ overflowX: 'auto', border: '1px solid var(--border-hairline)', borderRadius: '18px', background: 'var(--bg-subtle)', padding: '10px' }}>
      <svg viewBox={`0 0 840 ${height}`} style={{ width: '100%', minWidth: '540px', display: 'block' }} role="img" aria-label={`Dependency roadmap graph for ${currentNode.title}`}>
        {/* Column headers */}
        <text x={colLeftX} y="22" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--ink-muted)">PREREQUISITES</text>
        <text x={colMidX} y="22" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--ink-muted)">CURRENT NODE</text>
        <text x={colRightX} y="22" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--ink-muted)">SUB-ROADMAP ({childrenNodes.length})</text>

        {/* Curves from prereqs -> current */}
        {prereqs.map((p, i) => {
          const py = yPos(i, prereqs.length);
          return (
            <path
              key={`pre-${p.id}`}
              d={`M ${colLeftX + 88} ${py} C ${colLeftX + 165} ${py}, ${colMidX - 165} ${cy}, ${colMidX - 96} ${cy}`}
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
          );
        })}

        {/* Curves from current -> children */}
        {childrenNodes.map((c, i) => {
          const chy = yPos(i, childrenNodes.length);
          const done = completedSet.has(c.id);
          return (
            <path
              key={`ch-${c.id}`}
              d={`M ${colMidX + 96} ${cy} C ${colMidX + 165} ${cy}, ${colRightX - 165} ${chy}, ${colRightX - 94} ${chy}`}
              fill="none"
              stroke={done ? 'var(--ok)' : 'var(--accent-secondary)'}
              strokeWidth={done ? 2.4 : 2}
            />
          );
        })}

        {/* Prerequisite Nodes */}
        {prereqs.length === 0 ? (
          <g>
            <rect x={colLeftX - 78} y={cy - 20} width={156} height={40} rx={12} fill="transparent" stroke="var(--border-strong)" strokeDasharray="4 3" />
            <text x={colLeftX} y={cy + 4} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--ink-muted)">No prerequisites</text>
          </g>
        ) : (
          prereqs.map((p, i) => {
            const py = yPos(i, prereqs.length);
            const done = completedSet.has(p.id);
            return (
              <g key={p.id} onClick={() => onSelect(p.id)} style={{ cursor: 'pointer' }}>
                <rect x={colLeftX - 88} y={py - 22} width={176} height={44} rx={12} fill="var(--bg-surface)" stroke={done ? 'var(--ok)' : 'var(--border-strong)'} strokeWidth="1.5" />
                <text x={colLeftX} y={py + 4} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600" fill="var(--ink-primary)">
                  {(p.shortTitle ?? p.title).slice(0, 22)}
                </text>
              </g>
            );
          })
        )}

        {/* Active Node */}
        <g>
          <rect x={colMidX - 96} y={cy - 32} width={192} height={64} rx={16} fill="var(--spot-bg)" stroke="var(--accent)" strokeWidth="2.5" />
          <text x={colMidX} y={cy - 8} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9.5" fill="var(--accent)">
            {currentNode.tier.toUpperCase()}
          </text>
          <text x={colMidX} y={cy + 11} textAnchor="middle" fontFamily="var(--font-display)" fontSize="12.5" fontWeight="700" fill="var(--spot-ink)">
            {(currentNode.shortTitle ?? currentNode.title).slice(0, 22)}
          </text>
        </g>

        {/* Child Sub-roadmap Nodes */}
        {childrenNodes.length === 0 ? (
          <g>
            <rect x={colRightX - 84} y={cy - 20} width={168} height={40} rx={12} fill="var(--accent-soft)" stroke="var(--accent-border)" />
            <text x={colRightX} y={cy + 4} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600" fill="var(--accent-text)">Atomic Endpoint</text>
          </g>
        ) : (
          childrenNodes.map((c, i) => {
            const chy = yPos(i, childrenNodes.length);
            const done = completedSet.has(c.id);
            return (
              <g key={c.id} onClick={() => onSelect(c.id)} style={{ cursor: 'pointer' }}>
                <rect x={colRightX - 94} y={chy - 22} width={188} height={44} rx={12} fill={done ? 'var(--ok-soft)' : 'var(--bg-surface)'} stroke={done ? 'var(--ok)' : 'var(--ink-primary)'} strokeWidth="1.5" />
                <text x={colRightX} y={chy + 4} textAnchor="middle" fontFamily="var(--font-sans)" fontSize="11.5" fontWeight="600" fill="var(--ink-primary)">
                  {(c.shortTitle ?? c.title).slice(0, 23)}
                </text>
              </g>
            );
          })
        )}
      </svg>
    </div>
  );
}
