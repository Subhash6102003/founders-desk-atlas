import { useState } from 'react';
import { GitBranch, GitCommit, GitMerge, RotateCcw } from 'lucide-react';

interface CommitNode {
  id: string;
  branch: 'main' | 'feat';
  col: number;
  parents: string[];
  msg: string;
}

export function GitBranchingLab() {
  const [commits, setCommits] = useState<CommitNode[]>([
    { id: 'c1', branch: 'main', col: 0, parents: [], msg: 'init' },
    { id: 'c2', branch: 'main', col: 1, parents: ['c1'], msg: 'auth' },
  ]);
  const [hasBranch, setHasBranch] = useState(false);
  const [merged, setMerged] = useState(false);
  const [note, setNote] = useState('A Git branch is just a lightweight pointer to a commit hash inside a DAG.');

  const reset = () => {
    setCommits([
      { id: 'c1', branch: 'main', col: 0, parents: [], msg: 'init' },
      { id: 'c2', branch: 'main', col: 1, parents: ['c1'], msg: 'auth' },
    ]);
    setHasBranch(false);
    setMerged(false);
    setNote('Reset to 2 commits on main.');
  };

  const commitOn = (branch: 'main' | 'feat') => {
    if (commits.length >= 9) return setNote('Demo DAG full — Reset to replay.');
    const prevBranch = [...commits].reverse().find((c) => c.branch === branch);
    const parent = prevBranch ?? commits[commits.length - 1];
    const nextCol = Math.max(...commits.map((c) => c.col)) + 1;
    const id = `c${commits.length + 1}`;
    setCommits([...commits, { id, branch, col: nextCol, parents: [parent.id], msg: branch === 'main' ? 'fix' : 'ui' }]);
    setNote(`git commit on ${branch}: created ${id} pointing back to parent ${parent.id}.`);
  };

  const createBranch = () => {
    if (hasBranch) return;
    const tip = commits[commits.length - 1];
    setHasBranch(true);
    setCommits([...commits, { id: `c${commits.length + 1}`, branch: 'feat', col: tip.col + 1, parents: [tip.id], msg: 'feat' }]);
    setNote(`git checkout -b feat && git commit: diverged new branch pointer from ${tip.id}!`);
  };

  const mergeFeat = () => {
    if (!hasBranch || merged) return;
    const lastMain = [...commits].reverse().find((c) => c.branch === 'main')!;
    const lastFeat = [...commits].reverse().find((c) => c.branch === 'feat')!;
    const nextCol = Math.max(...commits.map((c) => c.col)) + 1;
    setCommits([
      ...commits,
      { id: `c${commits.length + 1}`, branch: 'main', col: nextCol, parents: [lastMain.id, lastFeat.id], msg: 'merge' },
    ]);
    setMerged(true);
    setNote(`git merge feat: created merge commit pointing to BOTH ${lastMain.id} and ${lastFeat.id}. History preserved!`);
  };

  const pos = (c: CommitNode) => ({
    x: 60 + c.col * 78,
    y: c.branch === 'main' ? 75 : 155,
  });

  return (
    <section className="viz-root" aria-label="Git Branching DAG Visualizer">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">Git Commit DAG &amp; Branch/Merge Visualizer</h3>
          <p className="viz-sub">See commits as immutable snapshots linked backward to parent hashes.</p>
        </div>
        <div className="viz-controls" style={{ marginBottom: 0 }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => commitOn('main')}>
            <GitCommit size={13} /> Commit main
          </button>
          <button type="button" className="btn btn-secondary btn-sm" onClick={hasBranch ? () => commitOn('feat') : createBranch}>
            <GitBranch size={13} /> {hasBranch ? 'Commit feat' : 'Branch feat'}
          </button>
          <button type="button" className="btn btn-accent btn-sm" disabled={!hasBranch || merged} onClick={mergeFeat}>
            <GitMerge size={13} /> Merge feat → main
          </button>
          <button type="button" className="btn btn-ghost btn-sm" onClick={reset}>
            <RotateCcw size={13} />
          </button>
        </div>
      </div>

      <div className="viz-body">
        <div style={{ overflowX: 'auto', border: '1px solid var(--border-hairline)', borderRadius: '14px', background: 'var(--bg-subtle)' }}>
          <svg viewBox={`0 0 ${Math.max(560, commits.length * 88 + 90)} 215`} style={{ width: '100%', minWidth: '520px', display: 'block' }}>
            {commits.flatMap((c) =>
              c.parents.map((pid) => {
                const p = commits.find((x) => x.id === pid);
                if (!p) return null;
                const from = pos(p);
                const to = pos(c);
                return (
                  <path
                    key={`${pid}-${c.id}`}
                    d={`M ${from.x} ${from.y} C ${(from.x + to.x) / 2} ${from.y}, ${(from.x + to.x) / 2} ${to.y}, ${to.x} ${to.y}`}
                    fill="none"
                    stroke={c.branch === 'feat' ? 'var(--accent-secondary)' : 'var(--ink-primary)'}
                    strokeWidth="2.5"
                  />
                );
              })
            )}
            {commits.map((c) => {
              const pt = pos(c);
              return (
                <g key={c.id}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={18}
                    fill={c.msg === 'merge' ? 'var(--accent)' : c.branch === 'feat' ? 'var(--accent-secondary)' : 'var(--spot-bg)'}
                    stroke="var(--bg-surface)"
                    strokeWidth="2.5"
                  />
                  <text x={pt.x} y={pt.y + 4} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fontWeight="700" fill={c.msg === 'merge' || c.branch === 'feat' ? '#141517' : '#FFFFFF'}>
                    {c.id}
                  </text>
                  <text x={pt.x} y={pt.y + 32} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="9.5" fill="var(--ink-muted)">
                    {c.msg}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
        <p className="panel-subtle mono" style={{ marginTop: '12px', fontSize: '0.79rem', color: 'var(--ink-secondary)' }}>
          {note}
        </p>
      </div>
    </section>
  );
}
