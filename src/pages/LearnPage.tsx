import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CalendarCheck2,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Cpu,
  LayoutGrid,
  Search,
  Sparkles,
  Workflow,
} from 'lucide-react';
import {
  ALL_NODES,
  ATLAS_COUNTS,
  SCHOOLS,
  getOrderedSchoolNodes,
  getSchoolStats,
} from '../data';
import { LEARNING_PATHS } from '../data/paths';
import { TOPIC_SPECS } from '../data/topics';
import { navigate } from '../lib/router';

interface LearnPageProps {
  completedSet: ReadonlySet<string>;
}

/** Full interactive Learning Hub: instant chapter search, teaching studios, paths, and expandable 14-school trees. */
export function LearnPage({ completedSet }: LearnPageProps) {
  const [query, setQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<'All' | 'Technology' | 'Business'>('All');
  const [expandedSchoolId, setExpandedSchoolId] = useState<string>('cs-dsa');

  const techSchools = SCHOOLS.filter((s) => s.group === 'Core Tech' || s.group === 'Data & AI');
  const bizSchools = SCHOOLS.filter((s) => s.group === 'Design & Media' || s.group === 'Business & Ops');

  const searchMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return ALL_NODES.filter((n) =>
      `${n.title} ${n.summary} ${n.tags.join(' ')}`.toLowerCase().includes(q)
    ).slice(0, 12);
  }, [query]);

  const showTech = domainFilter === 'All' || domainFilter === 'Technology';
  const showBiz = domainFilter === 'All' || domainFilter === 'Business';

  const teachingModules = [
    {
      icon: BookOpen,
      badge: '14-Section Flagship',
      title: 'Java Arrays Topic Template',
      desc: 'Memory boxes, HotSpot byte layout, 32-bit binary table, SQL comparison, mistakes, quiz, and official sources.',
      action: () => navigate({ view: 'atlas', nodeId: 'dsa-array' }),
    },
    {
      icon: Code2,
      badge: `${ATLAS_COUNTS.languages} Books`,
      title: 'Java Textbook & Language Atlas',
      desc: '11-chapter Java WORA/OOP/Collections textbook, lineage tree, 24 frameworks, Data Types lab, and DBMS matrix.',
      action: () => navigate({ view: 'languages', tab: 'languages' }),
    },
    {
      icon: Workflow,
      badge: `${ATLAS_COUNTS.workflows} Flows + Canvas`,
      title: 'Railway Canvas & System Workflows',
      desc: 'Drag backend services, simulate outages, step through 22 unique request flows, and inspect Stack ↔ Heap execution.',
      action: () => navigate({ view: 'workflows', wfId: 'system-api' }),
    },
    {
      icon: Cpu,
      badge: `${ATLAS_COUNTS.labs} Simulators`,
      title: 'Interactive Visual Labs',
      desc: 'Algorithms, RAM, Git branching, IEEE-754, B-Trees, Kubernetes, kubectl, AI attention, finance, and growth funnel.',
      action: () => navigate({ view: 'labs', labId: 'algo-player' }),
    },
    {
      icon: CalendarCheck2,
      badge: '28 Days · 22 DSA Rows',
      title: '30-Day SDE-1 Sprint & Vault',
      desc: 'Check off daily Java & DSA milestones, browse the 22-row pattern sheet, take quizzes, and read essays & glossary.',
      action: () => navigate({ view: 'sprint', tab: 'sprint' }),
    },
    {
      icon: Sparkles,
      badge: `${ATLAS_COUNTS.prompts} Recipes`,
      title: 'AI Prompt Studio',
      desc: 'Compare naive vs. engineered prompts with live editable variables across apps, UI, system design, and growth.',
      action: () => navigate({ view: 'prompts', category: 'All' }),
    },
  ];

  const renderSchoolList = (list: typeof SCHOOLS) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
      {list.map((s) => {
        const st = getSchoolStats(s.id, completedSet);
        const expanded = expandedSchoolId === s.id;
        const ordered = expanded ? getOrderedSchoolNodes(s.id) : [];
        return (
          <div key={s.id} className="bento-card" style={{ padding: '14px 16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <button
                type="button"
                aria-expanded={expanded}
                onClick={() => setExpandedSchoolId(expanded ? '' : s.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  textAlign: 'left',
                  flex: '1 1 240px',
                  minWidth: 0,
                }}
              >
                {expanded ? <ChevronDown size={16} style={{ flexShrink: 0 }} /> : <ChevronRight size={16} style={{ flexShrink: 0 }} />}
                <span className="mono tabular" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>{s.number}</span>
                <span style={{ minWidth: 0 }}>
                  <strong style={{ display: 'block', fontSize: '0.96rem' }}>{s.shortTitle}</strong>
                  <span style={{ display: 'block', fontSize: '0.78rem', color: 'var(--ink-muted)' }}>{s.tagline}</span>
                </span>
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                <span className="tag tag-warn mono">Draft</span>
                <span className="mono tabular" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
                  {st.done}/{st.total}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => navigate({ view: 'atlas', nodeId: s.rootNodeId })}
                >
                  Open <ArrowRight size={13} />
                </button>
              </div>
            </div>

            {expanded && ordered.length > 0 && (
              <ul
                aria-label={`${s.shortTitle} chapters`}
                style={{
                  marginTop: '12px',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border-hairline)',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                  gap: '6px',
                }}
              >
                {ordered.map(({ node }, idx) => {
                  const done = completedSet.has(node.id);
                  const hasTemplate = Boolean(TOPIC_SPECS[node.id]);
                  return (
                    <li key={node.id}>
                      <button
                        type="button"
                        className="school-nav-item"
                        style={{
                          width: '100%',
                          border: hasTemplate ? '1px solid var(--accent)' : '1px solid var(--border-hairline)',
                          borderRadius: '10px',
                          background: hasTemplate ? 'var(--accent-soft)' : 'var(--bg-subtle)',
                          padding: '8px 10px',
                          gap: '8px',
                        }}
                        onClick={() => navigate({ view: 'atlas', nodeId: node.id })}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', minWidth: 0 }}>
                          {done ? (
                            <CheckCircle2 size={13} style={{ color: 'var(--ok)', flexShrink: 0 }} />
                          ) : (
                            <span className="mono tabular" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', flexShrink: 0 }}>
                              {idx + 1}.
                            </span>
                          )}
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '0.8rem' }}>
                            {node.shortTitle ?? node.title}
                          </span>
                        </span>
                        {hasTemplate && <span className="tag tag-accent mono" style={{ fontSize: '0.6rem', flexShrink: 0 }}>14-Sec</span>}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ maxWidth: '68ch' }}>
          <p className="eyebrow">Learn &amp; Paths · See how it works. Build what lasts.</p>
          <h1 className="display" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.3rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Full Learning Hub &amp; Curriculum
          </h1>
          <p style={{ color: 'var(--ink-muted)', fontSize: '0.92rem', marginTop: '6px' }}>
            Jump straight into any teaching studio, start a guided path, or expand any of the {ATLAS_COUNTS.schools} schools to browse all {ATLAS_COUNTS.nodes} chapters. Draft lessons remain labeled <strong>Draft</strong> until owner-reviewed.
          </p>
        </div>

        <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate({ view: 'home' })}>
          <LayoutGrid size={14} /> Atlas Overview
        </button>
      </header>

      {/* Instant Curriculum Search */}
      <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} aria-label="Search curriculum">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <label style={{ position: 'relative', flex: '1 1 260px', display: 'flex', alignItems: 'center' }}>
            <Search size={16} style={{ position: 'absolute', left: '12px', color: 'var(--ink-muted)' }} />
            <input
              type="search"
              className="input"
              style={{ width: '100%', paddingLeft: '36px' }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search all ${ATLAS_COUNTS.nodes} chapters (e.g., array, kubernetes, kafka, ga4, java)...`}
              aria-label="Search all chapters"
            />
          </label>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {(['All', 'Technology', 'Business'] as const).map((d) => (
              <button key={d} type="button" className="chip" aria-pressed={domainFilter === d} onClick={() => setDomainFilter(d)}>
                {d}
              </button>
            ))}
          </div>
        </div>

        {query.trim().length > 0 && (
          searchMatches.length > 0 ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '8px' }}>
              {searchMatches.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className="child-node-card"
                  style={{ padding: '12px' }}
                  onClick={() => navigate({ view: 'atlas', nodeId: n.id })}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', gap: '6px' }}>
                    <span className="tag mono">{n.tier}</span>
                    <span className="tag tag-warn mono">{n.status ?? 'Draft'}</span>
                  </div>
                  <strong style={{ fontSize: '0.88rem' }}>{n.title}</strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--ink-secondary)' }}>
                    {n.summary.slice(0, 90)}{n.summary.length > 90 ? '…' : ''}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
              No chapters matched <code>{query}</code>. Try “java”, “array”, “docker”, “sql”, or “sales”.
            </p>
          )
        )}
      </section>

      {/* Flagship Teaching Modules */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} aria-label="Teaching studios">
        <h2 className="display" style={{ fontSize: '1.28rem', fontWeight: 700 }}>Teaching Studios &amp; Flagship Lessons</h2>
        <div className="split-3" style={{ gap: '12px' }}>
          {teachingModules.map((mod) => {
            const Icon = mod.icon;
            return (
              <button key={mod.title} type="button" className="child-node-card" onClick={mod.action}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '8px' }}>
                  <Icon size={17} style={{ color: 'var(--accent-text)' }} />
                  <span className="tag mono">{mod.badge}</span>
                </div>
                <strong style={{ fontSize: '0.96rem' }}>{mod.title}</strong>
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', lineHeight: 1.48 }}>{mod.desc}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Guided Learning Paths */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} aria-label="Guided learning paths">
        <h2 className="display" style={{ fontSize: '1.28rem', fontWeight: 700 }}>Guided Paths</h2>
        <div className="child-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))' }}>
          {LEARNING_PATHS.map((p) => {
            const doneCount = p.nodeIds.filter((id) => completedSet.has(id)).length;
            const pct = p.nodeIds.length > 0 ? doneCount / p.nodeIds.length : 0;
            return (
              <button
                key={p.id}
                type="button"
                className="child-node-card"
                onClick={() => navigate({ view: 'path', pathId: p.id })}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: '8px' }}>
                  <span className="tag">{p.domain}</span>
                  <span className="tag tag-warn mono">{p.status}</span>
                </div>
                <strong style={{ fontSize: '0.98rem' }}>{p.title}</strong>
                <span style={{ fontSize: '0.81rem', color: 'var(--ink-secondary)', lineHeight: 1.45 }}>{p.summary}</span>
                <div style={{ width: '100%', marginTop: 'auto', paddingTop: '8px' }}>
                  <div className="mono tabular" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: 'var(--ink-muted)', marginBottom: '4px' }}>
                    <span>{p.nodeIds.length} {p.nodeIds.length === 1 ? 'step' : 'steps'}</span>
                    <span>{doneCount}/{p.nodeIds.length} done</span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ transform: `scaleX(${pct})` }} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Expandable 14-School Curriculum Tree */}
      {showTech && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} aria-label="Technology domain">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <h2 className="display" style={{ fontSize: '1.28rem', fontWeight: 700 }}>Technology Domain ({techSchools.length} Schools)</h2>
            <span className="tag mono">Click any school to expand chapters</span>
          </div>
          {renderSchoolList(techSchools)}
        </section>
      )}

      {showBiz && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} aria-label="Business domain">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <h2 className="display" style={{ fontSize: '1.28rem', fontWeight: 700 }}>Business Domain ({bizSchools.length} Schools)</h2>
            <span className="tag mono">Click any school to expand chapters</span>
          </div>
          {renderSchoolList(bizSchools)}
        </section>
      )}
    </main>
  );
}
