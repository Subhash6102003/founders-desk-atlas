import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Copy,
  ExternalLink,
  GitBranch,
  Layers,
  LayoutGrid,
  Network,
} from 'lucide-react';
import type { DepthLevel } from '../types/atlas';
import {
  SCHOOLS,
  getAllOrderedNodes,
  getBreadcrumbs,
  getNodeById,
  getOrderedSchoolNodes,
  getSchoolById,
  getSchoolStats,
} from '../data';
import { DEEP_LESSONS } from '../data/deepLessons';
import { getWorkflowForNode } from '../data/workflows';
import { navigate } from '../lib/router';
import { LabRenderer } from '../components/labs/LabRenderer';
import { RoadmapCanvas } from '../components/atlas/RoadmapCanvas';
import { WorkflowEngine, renderInlineCode } from '../components/workflows/WorkflowEngine';
import { RailwayBackendCanvas } from '../components/workflows/RailwayBackendCanvas';
import { ToolDecisionMatrix } from '../components/workflows/ToolDecisionMatrix';
import { NodeAsciiDiagram } from '../components/workflows/NodeAsciiDiagram';
import { StructuredTopicView } from '../components/topic/StructuredTopicView';
import { TOPIC_SPECS } from '../data/topics';

function getComparisonForNode(nodeId: string): string | null {
  if (nodeId === 'mkt-analytics-stack' || nodeId === 'mkt-lifecycle' || nodeId === 'mkt-paid-ads' || nodeId === 'mkt-seo') return 'ga4-vs-amplitude';
  if (nodeId === 'dsa-array' || nodeId === 'dsa-linked-list' || nodeId === 'dsa-hashmap' || nodeId === 'dsa-linear') return 'array-vs-list-vs-hash';
  if (nodeId === 'sys-caching' || nodeId === 'sys-rate-limiting') return 'redis-vs-memcached';
  if (nodeId === 'sys-queues') return 'kafka-vs-bullmq';
  if (nodeId === 'sys-kubernetes' || nodeId === 'sys-hosting-docker' || nodeId === 'sys-docker' || nodeId === 'sys-aws-cloud') return 'railway-vs-k8s';
  if (nodeId.includes('dbms') || nodeId === 'dsa-btree' || nodeId === 'sys-sharding') return 'postgres-vs-mongo';
  if (nodeId.includes('api') || nodeId === 'sys-proxy-lb-gateway') return 'rest-vs-graphql-vs-grpc';
  if (nodeId.includes('mobile') || nodeId.includes('flutter') || nodeId.includes('kotlin') || nodeId.includes('swift')) return 'native-vs-flutter-vs-rn';
  if (nodeId.includes('next') || nodeId.includes('react') || nodeId.includes('web-render')) return 'next-vs-vite-spa';
  if (nodeId === 'sys-scaling' || nodeId === 'school-sysdesign') return 'monolith-vs-micro';
  return null;
}

function prefersRailwayCanvas(nodeId: string): boolean {
  return (
    nodeId === 'school-sysdesign' ||
    nodeId === 'sys-scaling' ||
    nodeId === 'sys-hosting-docker' ||
    nodeId === 'sys-kubernetes' ||
    nodeId === 'sys-aws-cloud' ||
    nodeId === 'sys-proxy-lb-gateway'
  );
}

interface AtlasPageProps {
  nodeId: string | null;
  depth: DepthLevel;
  onChangeDepth: (d: DepthLevel) => void;
  completedSet: ReadonlySet<string>;
  onToggleComplete: (id: string) => void;
}

export function AtlasPage({
  nodeId,
  depth,
  onChangeDepth,
  completedSet,
  onToggleComplete,
}: AtlasPageProps) {
  const [promptTab, setPromptTab] = useState<'good' | 'bad'>('good');
  const [viewMode, setViewMode] = useState<'canvas' | 'cards'>('canvas');
  const [wfView, setWfView] = useState<'railway' | 'packet'>('railway');
  const [codeTabIdx, setCodeTabIdx] = useState(0);
  const [openQaIdx, setOpenQaIdx] = useState<number | null>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeNode = getNodeById(nodeId ?? SCHOOLS[0].rootNodeId);
  const [expandedSchoolId, setExpandedSchoolId] = useState<string>(activeNode?.schoolId ?? SCHOOLS[0].id);

  useEffect(() => {
    if (activeNode?.schoolId) {
      setExpandedSchoolId(activeNode.schoolId);
      setWfView(prefersRailwayCanvas(activeNode.id) ? 'railway' : 'packet');
    }
  }, [activeNode?.id, activeNode?.schoolId]);

  const allOrdered = useMemo(() => getAllOrderedNodes(), []);
  const schoolOrdered = useMemo(
    () => (activeNode ? getOrderedSchoolNodes(activeNode.schoolId) : []),
    [activeNode]
  );

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      setCopiedKey(null);
    }
  };

  if (!activeNode) {
    return (
      <main className="page-pad">
        <section className="state-panel">
          <h1 className="display" style={{ fontSize: '1.5rem', marginBottom: '8px' }}>
            Roadmap node not found
          </h1>
          <p style={{ color: 'var(--ink-secondary)', marginBottom: '16px', fontSize: '0.9rem' }}>
            The requested node ID <code>{nodeId}</code> does not exist in the knowledge graph.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => navigate({ view: 'atlas', nodeId: 'school-cs-dsa' })}>
            <ArrowLeft size={15} /> Go to CS &amp; DSA Root
          </button>
        </section>
      </main>
    );
  }

  const school = getSchoolById(activeNode.schoolId);
  const breadcrumbs = getBreadcrumbs(activeNode.id);
  const children = activeNode.children.map((id) => getNodeById(id)).filter((n): n is NonNullable<typeof n> => Boolean(n));
  const prereqs = activeNode.prerequisites.map((id) => getNodeById(id)).filter((n): n is NonNullable<typeof n> => Boolean(n));
  const related = activeNode.relatedIds.map((id) => getNodeById(id)).filter((n): n is NonNullable<typeof n> => Boolean(n));
  const isDone = completedSet.has(activeNode.id);
  const deep = DEEP_LESSONS[activeNode.id];
  const multiLang = deep?.multiLangCode ?? [];
  const activeCode = multiLang[Math.min(codeTabIdx, Math.max(0, multiLang.length - 1))];
  const globalIdx = allOrdered.findIndex((n) => n.id === activeNode.id);
  const prevNode = globalIdx > 0 ? allOrdered[globalIdx - 1] : null;
  const nextNode = globalIdx >= 0 && globalIdx < allOrdered.length - 1 ? allOrdered[globalIdx + 1] : null;
  const schoolIdx = schoolOrdered.findIndex((item) => item.node.id === activeNode.id);
  const matchedComparisonId = getComparisonForNode(activeNode.id);
  const structuredSpec = TOPIC_SPECS[activeNode.id];

  const goNode = (id: string) => {
    setCodeTabIdx(0);
    setOpenQaIdx(0);
    navigate({ view: 'atlas', nodeId: id });
  };

  return (
    <main>
      <div className="atlas-toolbar">
        <nav className="breadcrumbs" aria-label="Roadmap breadcrumb">
          <button type="button" className="crumb-btn" onClick={() => navigate({ view: 'home' })}>
            Overview
          </button>
          {breadcrumbs.map((crumb, i) => (
            <span key={crumb.id} style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
              <ChevronRight size={13} style={{ color: 'var(--ink-muted)' }} />
              <button
                type="button"
                className={`crumb-btn ${i === breadcrumbs.length - 1 ? 'current' : ''}`}
                onClick={() => {
                  setCodeTabIdx(0);
                  navigate({ view: 'atlas', nodeId: crumb.id });
                }}
              >
                {crumb.shortTitle ?? crumb.title}
              </button>
            </span>
          ))}
        </nav>

        {!structuredSpec && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>Depth:</span>
            {(['explorer', 'builder', 'engineer'] as DepthLevel[]).map((d) => (
              <button
                key={d}
                type="button"
                className="chip"
                aria-pressed={depth === d}
                onClick={() => onChangeDepth(d)}
                style={{ textTransform: 'capitalize' }}
              >
                {d}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="atlas-workspace">
        <aside className="atlas-sidebar" aria-label="Schools and Chapters Navigator">
          <div className="mono" style={{ fontSize: '0.67rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--ink-muted)', padding: '2px 10px 8px' }}>
            14 Schools · {allOrdered.length} Chapters
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            {SCHOOLS.map((s) => {
              const st = getSchoolStats(s.id, completedSet);
              const active = s.id === activeNode.schoolId;
              const isExpanded = expandedSchoolId === s.id;
              const chapters = isExpanded ? getOrderedSchoolNodes(s.id) : [];
              return (
                <li key={s.id}>
                  <button
                    type="button"
                    className={`school-nav-item ${active ? 'active' : ''}`}
                    aria-expanded={isExpanded}
                    onClick={() => {
                      if (isExpanded && active) {
                        setExpandedSchoolId('');
                      } else {
                        setExpandedSchoolId(s.id);
                        if (!active) goNode(s.rootNodeId);
                      }
                    }}
                  >
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      <ChevronRight size={13} style={{ transform: isExpanded ? 'rotate(90deg)' : 'none', transition: 'transform 150ms var(--ease-native)', flexShrink: 0, opacity: 0.7 }} />
                      <span className="mono" style={{ opacity: 0.65, fontSize: '0.7rem' }}>{s.number}</span>
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{s.shortTitle}</span>
                    </span>
                    <span className="mono tabular" style={{ fontSize: '0.68rem', opacity: 0.72, flexShrink: 0 }}>
                      {st.done}/{st.total}
                    </span>
                  </button>

                  {isExpanded && chapters.length > 0 && (
                    <ul className="chapter-tree" aria-label={`${s.shortTitle} chapters`}>
                      {chapters.map(({ node: ch, depth: chDepth }, chIdx) => {
                        const chActive = ch.id === activeNode.id;
                        const chDone = completedSet.has(ch.id);
                        return (
                          <li key={ch.id}>
                            <button
                              type="button"
                              className={`chapter-item ${chActive ? 'active' : ''}`}
                              style={{ paddingLeft: `${8 + Math.min(chDepth, 3) * 10}px` }}
                              aria-current={chActive ? 'page' : undefined}
                              onClick={() => goNode(ch.id)}
                            >
                              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', minWidth: 0 }}>
                                <span className="mono tabular" style={{ fontSize: '0.62rem', opacity: 0.55, flexShrink: 0 }}>
                                  {chIdx + 1}.
                                </span>
                                <span className="chapter-item-title">{ch.shortTitle ?? ch.title}</span>
                              </span>
                              {chDone && <CheckCircle2 size={12} style={{ color: 'var(--ok)', flexShrink: 0 }} />}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </aside>

        {structuredSpec ? (
          <StructuredTopicView
            node={activeNode}
            school={school}
            spec={structuredSpec}
            isDone={isDone}
            onToggleComplete={onToggleComplete}
            onGoNode={goNode}
            fallbackPrev={prevNode}
            fallbackNext={nextNode}
          />
        ) : (
        <article className="atlas-main">
          {/* Header Card */}
          <header className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ maxWidth: '72ch', minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  <span className="tag tag-accent" style={{ textTransform: 'uppercase' }}>{activeNode.tier}</span>
                  <span
                    className={`tag mono ${activeNode.status === 'Reviewed' ? 'tag-ok' : activeNode.status === 'Planned' ? '' : 'tag-warn'}`}
                    title="Only the owner sets Reviewed"
                  >
                    {activeNode.status ?? 'Draft'}
                  </span>
                  {school && (
                    <span className="tag tabular">
                      {school.number} · {school.shortTitle} · Ch {schoolIdx + 1}/{schoolOrdered.length}
                    </span>
                  )}
                  {activeNode.complexity && <span className="tag mono">{activeNode.complexity}</span>}
                  {deep && <span className="tag tag-ok">Deep Lesson</span>}
                </div>
                <h1 className="display" style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.25rem)', fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.025em' }}>
                  {activeNode.title}
                </h1>
                <p style={{ marginTop: '10px', fontSize: '0.96rem', color: 'var(--ink-secondary)', lineHeight: 1.6 }}>
                  {activeNode.summary}
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <button type="button" className="btn btn-secondary btn-sm" disabled={!prevNode} onClick={() => prevNode && goNode(prevNode.id)}>
                  <ArrowLeft size={14} /> Prev
                </button>
                <button type="button" className={`btn btn-sm ${isDone ? 'btn-accent' : 'btn-primary'}`} onClick={() => onToggleComplete(activeNode.id)}>
                  <CheckCircle2 size={15} />
                  {isDone ? 'Mastered' : 'Mark Understood'}
                </button>
                {nextNode && (
                  <button type="button" className={`btn btn-sm ${isDone ? 'btn-primary' : 'btn-secondary'}`} onClick={() => goNode(nextNode.id)}>
                    Next Chapter <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>

            {schoolOrdered.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div className="progress-track" style={{ flex: 1 }}>
                  <div
                    className="progress-fill"
                    style={{
                      transform: `scaleX(${Math.max(0.03, (schoolIdx + 1) / schoolOrdered.length)})`,
                      background: 'var(--accent)',
                    }}
                  />
                </div>
                <span className="mono tabular" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', flexShrink: 0 }}>
                  {schoolIdx + 1} of {schoolOrdered.length} in {school?.shortTitle}
                </span>
              </div>
            )}
          </header>

          {/* 1. Why It Exists vs What Broke */}
          <section className="split-2">
            <div className="bento-card">
              <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--accent-text)', marginBottom: '6px' }}>
                Why It Exists
              </div>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{renderInlineCode(activeNode.whyItExists)}</p>
            </div>
            <div className="bento-card">
              <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--warn)', marginBottom: '6px' }}>
                What Broke Before It
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)', lineHeight: 1.6 }}>{renderInlineCode(activeNode.beforeItBroke)}</p>
            </div>
          </section>

          {/* Depth Lens */}
          <section className="panel-subtle" style={{ borderLeft: '4px solid var(--accent)' }}>
            <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '4px' }}>
              {depth === 'explorer' ? 'Explorer Intuition (No Jargon)' : depth === 'engineer' ? 'Engineer Production Lens' : 'Builder Lens (Intuition + Scale)'}
            </div>
            <p style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>
              {renderInlineCode(
                depth === 'explorer'
                  ? activeNode.explorerNote
                  : depth === 'engineer'
                  ? activeNode.engineerNote
                  : `${activeNode.explorerNote} — In production: ${activeNode.engineerNote}`
              )}
            </p>
          </section>

          {/* 1b. Topic-Specific Visual Workflow (22 distinct SVGs; Railway ONLY on multi-service cloud nodes!) */}
          <section style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {prefersRailwayCanvas(activeNode.id) ? (
              <>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <span className="mono" style={{ fontSize: '0.72rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--ink-muted)' }}>
                    Backend Infrastructure Canvas
                  </span>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button type="button" className="chip" aria-pressed={wfView === 'railway'} onClick={() => setWfView('railway')}>
                      Railway Service Canvas
                    </button>
                    <button type="button" className="chip" aria-pressed={wfView === 'packet'} onClick={() => setWfView('packet')}>
                      Hop-by-Hop Packet Flow
                    </button>
                  </div>
                </div>
                {wfView === 'railway' ? (
                  <RailwayBackendCanvas />
                ) : (
                  <WorkflowEngine workflowId={getWorkflowForNode(activeNode.id, activeNode.schoolId)} />
                )}
              </>
            ) : (
              <WorkflowEngine workflowId={getWorkflowForNode(activeNode.id, activeNode.schoolId)} />
            )}

            {/* Unique Per-Node ASCII Blueprint Diagram (all 129 chapters!) */}
            <NodeAsciiDiagram nodeId={activeNode.id} title={activeNode.title} />
          </section>

          {/* 1c. Contextual "Why X, Not Y?" Tool & DSA Decision Matrix */}
          {matchedComparisonId && (
            <section>
              <ToolDecisionMatrix defaultId={matchedComparisonId} />
            </section>
          )}

          {/* 2. Interactive Visual Roadmap Canvas (roadmap.sh / NeetCode DAG style!) */}
          <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="panel-header" style={{ marginBottom: 0 }}>
              <h2 className="display" style={{ fontSize: '1.15rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Layers size={17} /> Dependency Map &amp; Sub-Roadmap
              </h2>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button type="button" className="chip" aria-pressed={viewMode === 'canvas'} onClick={() => setViewMode('canvas')}>
                  <Network size={13} /> Visual Graph
                </button>
                <button type="button" className="chip" aria-pressed={viewMode === 'cards'} onClick={() => setViewMode('cards')}>
                  <LayoutGrid size={13} /> Cards
                </button>
              </div>
            </div>

            {viewMode === 'canvas' ? (
              <RoadmapCanvas
                currentNode={activeNode}
                prereqs={prereqs}
                childrenNodes={children}
                completedSet={completedSet}
                onSelect={(id) => {
                  setCodeTabIdx(0);
                  navigate({ view: 'atlas', nodeId: id });
                }}
              />
            ) : children.length === 0 ? (
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                You reached an atomic endpoint — master the deep walkthrough and visualizer below!
              </p>
            ) : (
              <div className="child-grid">
                {children.map((child) => (
                  <button
                    key={child.id}
                    type="button"
                    className="child-node-card"
                    onClick={() => navigate({ view: 'atlas', nodeId: child.id })}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                      <span className="tag" style={{ textTransform: 'uppercase' }}>{child.tier}</span>
                      {completedSet.has(child.id) && <CheckCircle2 size={15} style={{ color: 'var(--ok)' }} />}
                    </div>
                    <strong style={{ fontSize: '0.92rem' }}>{child.title}</strong>
                    <span style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
                      {child.summary.slice(0, 105)}{child.summary.length > 105 ? '…' : ''}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>

          {/* 3. Deep 4-Step Walkthrough + Real-World Production Case + Misconceptions */}
          {deep && (
            <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <h2 className="display" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                Step-by-Step Deep Walkthrough
              </h2>
              <div className="split-2">
                {deep.walkthrough.map((step) => (
                  <article key={step.title} className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <h3 style={{ fontSize: '0.92rem', fontWeight: 700 }}>{step.title}</h3>
                    <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>{renderInlineCode(step.detail)}</p>
                    {step.visualCue && (
                      <code className="tag tag-accent" style={{ width: 'fit-content', marginTop: '4px' }}>{step.visualCue}</code>
                    )}
                  </article>
                ))}
              </div>

              <div className="split-2">
                <div className="bento-card-dark" style={{ padding: '18px' }}>
                  <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--accent)', marginBottom: '4px' }}>
                    Used in Production
                  </div>
                  <strong style={{ display: 'block', marginBottom: '6px', fontSize: '0.95rem' }}>{deep.realWorldCase.system}</strong>
                  <p style={{ fontSize: '0.84rem', color: 'var(--spot-muted)', lineHeight: 1.55 }}>{deep.realWorldCase.howItUsesIt}</p>
                </div>

                <div className="panel-subtle" style={{ borderLeft: '4px solid var(--bad)' }}>
                  <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--bad)', marginBottom: '6px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <AlertCircle size={13} /> Common Misconceptions
                  </div>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                    {deep.misconceptions.map((m) => <li key={m}>• {m}</li>)}
                  </ul>
                </div>
              </div>
            </section>
          )}

          {/* 4. Interactive Lab */}
          {activeNode.vizId && (
            <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="panel-header" style={{ marginBottom: 0 }}>
                <h2 className="display" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Interactive Simulation</h2>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate({ view: 'labs', labId: activeNode.vizId! })}>
                  Full Screen Lab <ArrowRight size={14} />
                </button>
              </div>
              <LabRenderer vizId={activeNode.vizId} />
            </section>
          )}

          {/* 5. Multi-Language Code Tabs OR Single Snippet + AI Prompt */}
          {(activeCode || activeNode.codeSample || activeNode.prompt) && (
            <section className={(activeCode || activeNode.codeSample) && activeNode.prompt ? 'split-2' : ''}>
              {activeCode ? (
                <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div className="panel-header" style={{ marginBottom: 0 }}>
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {multiLang.map((c, idx) => (
                        <button key={c.language} type="button" className="chip" aria-pressed={idx === codeTabIdx} onClick={() => setCodeTabIdx(idx)}>
                          {c.language}
                        </button>
                      ))}
                    </div>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleCopy('multi', activeCode.snippet)}>
                      {copiedKey === 'multi' ? <Check size={13} /> : <Copy size={13} />}
                      {copiedKey === 'multi' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <div className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{activeCode.label}</div>
                  <pre className="code-block">{activeCode.snippet}</pre>
                </div>
              ) : activeNode.codeSample ? (
                <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div className="panel-header" style={{ marginBottom: 0 }}>
                    <div>
                      <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>Code Reference</div>
                      <h3 className="panel-title">{activeNode.codeSample.label}</h3>
                    </div>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => handleCopy('code', activeNode.codeSample!.snippet)}>
                      {copiedKey === 'code' ? <Check size={13} /> : <Copy size={13} />}
                      {copiedKey === 'code' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                  <pre className="code-block">{activeNode.codeSample.snippet}</pre>
                </div>
              ) : null}

              {activeNode.prompt && (
                <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div className="panel-header" style={{ marginBottom: 0 }}>
                    <div>
                      <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--accent-text)' }}>AI Execution Prompt</div>
                      <h3 className="panel-title">{activeNode.prompt.title}</h3>
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button type="button" className="chip" aria-pressed={promptTab === 'good'} onClick={() => setPromptTab('good')}>Engineered</button>
                      <button type="button" className="chip" aria-pressed={promptTab === 'bad'} onClick={() => setPromptTab('bad')}>Naive</button>
                    </div>
                  </div>
                  <div className={`prompt-box ${promptTab === 'bad' ? 'bad' : ''}`}>
                    {promptTab === 'good' ? activeNode.prompt.goodPrompt : activeNode.prompt.badPrompt}
                  </div>
                  {promptTab === 'good' && (
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
                      {activeNode.prompt.whyItWorks.map((r) => <li key={r}>• {r}</li>)}
                    </ul>
                  )}
                  <button type="button" className="btn btn-accent btn-sm" style={{ width: 'fit-content' }} onClick={() => handleCopy('prompt', activeNode.prompt!.goodPrompt)}>
                    {copiedKey === 'prompt' ? <Check size={13} /> : <Copy size={13} />}
                    {copiedKey === 'prompt' ? 'Prompt Copied' : 'Copy Prompt'}
                  </button>
                </div>
              )}
            </section>
          )}

          {/* 6. Comparison Table */}
          {activeNode.comparison && (
            <section className="directory-table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Dimension</th>
                    <th>{activeNode.comparison.leftLabel}</th>
                    <th>{activeNode.comparison.rightLabel}</th>
                  </tr>
                </thead>
                <tbody>
                  {activeNode.comparison.rows.map((r) => (
                    <tr key={r.dimension}>
                      <td><strong>{r.dimension}</strong></td>
                      <td>{r.left}</td>
                      <td>{r.right}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          )}

          {/* 7. Expandable Interview & Founder Q&A */}
          {deep && deep.qa.length > 0 && (
            <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h2 className="display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>Diagnostic Interview &amp; Builder Q&amp;A</h2>
              {deep.qa.map((item, idx) => {
                const open = openQaIdx === idx;
                return (
                  <div key={item.question} style={{ border: '1px solid var(--border-hairline)', borderRadius: '12px', overflow: 'hidden' }}>
                    <button
                      type="button"
                      onClick={() => setOpenQaIdx(open ? null : idx)}
                      style={{ width: '100%', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', textAlign: 'left', fontWeight: 600, fontSize: '0.88rem', background: open ? 'var(--bg-subtle)' : 'var(--bg-surface)' }}
                    >
                      <span>{item.question}</span>
                      <ChevronDown size={15} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 160ms var(--ease-native)', flexShrink: 0 }} />
                    </button>
                    {open && (
                      <p style={{ padding: '12px 14px', fontSize: '0.84rem', color: 'var(--ink-secondary)', borderTop: '1px solid var(--border-hairline)', lineHeight: 1.55 }}>
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </section>
          )}

          {/* 8. Cross-Links & Resources */}
          <section className="split-2">
            <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h3 className="panel-title" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <GitBranch size={16} /> Related Across Schools
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {related.map((r) => (
                  <button key={r.id} type="button" className="chip" onClick={() => navigate({ view: 'atlas', nodeId: r.id })}>
                    {r.shortTitle ?? r.title} →
                  </button>
                ))}
                {related.length === 0 && <span style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>No additional lateral links.</span>}
              </div>
            </div>

            <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h3 className="panel-title">Official Docs &amp; Course Slot</h3>
              {activeNode.resources.map((r) => (
                <a key={r.url} href={r.url} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.84rem', padding: '7px 10px', border: '1px solid var(--border-hairline)', borderRadius: '8px' }}>
                  <span>{r.title}</span>
                  <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    {r.kind} <ExternalLink size={12} />
                  </span>
                </a>
              ))}
              {activeNode.courseSlot && (
                <div className="panel-subtle">
                  <strong style={{ fontSize: '0.82rem' }}>{activeNode.courseSlot.label}</strong>
                  <p style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: '2px' }}>{activeNode.courseSlot.summary}</p>
                </div>
              )}
            </div>
          </section>

          {/* 9. Sequential Chapter Pagination Footer (Every Node -> Next Chapter!) */}
          <nav className="chapter-pager" aria-label="Chapter pagination">
            {prevNode ? (
              <button type="button" className="chapter-pager-btn" onClick={() => goNode(prevNode.id)}>
                <ArrowLeft size={18} style={{ flexShrink: 0 }} />
                <span style={{ minWidth: 0 }}>
                  <span className="mono" style={{ display: 'block', fontSize: '0.66rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                    Previous Chapter
                  </span>
                  <strong style={{ display: 'block', fontSize: '0.92rem' }}>{prevNode.shortTitle ?? prevNode.title}</strong>
                </span>
              </button>
            ) : (
              <div style={{ flex: '1 1 220px' }} />
            )}

            {nextNode && (
              <button
                type="button"
                className="chapter-pager-btn next"
                onClick={() => {
                  if (!isDone) onToggleComplete(activeNode.id);
                  goNode(nextNode.id);
                }}
              >
                <span style={{ minWidth: 0 }}>
                  <span className="mono" style={{ display: 'block', fontSize: '0.66rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
                    {isDone ? 'Next Chapter' : 'Mark Mastered & Continue'}
                  </span>
                  <strong style={{ display: 'block', fontSize: '0.92rem' }}>{nextNode.shortTitle ?? nextNode.title}</strong>
                </span>
                <ArrowRight size={18} style={{ flexShrink: 0 }} />
              </button>
            )}
          </nav>
        </article>
        )}
      </div>
    </main>
  );
}
