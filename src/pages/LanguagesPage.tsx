import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Check, Copy, ExternalLink } from 'lucide-react';
import { FRAMEWORKS, LANGUAGES } from '../data';
import { LANGUAGE_BOOK_META } from '../data/languageBooks';
import { navigate } from '../lib/router';
import { DataTypesLab } from '../components/labs/DataTypesLab';
import { DbmsAcidLab } from '../components/labs/DbmsAcidLab';
import { LanguageBookView } from '../components/languages/LanguageBookView';
import type { LanguageSpec } from '../types/atlas';

interface LanguagesPageProps {
  tab: 'languages' | 'lineage' | 'frameworks' | 'datatypes' | 'dbms';
}

const LINEAGE_POS: Record<string, { x: number; y: number }> = {
  fortran: { x: 80, y: 40 },
  lisp: { x: 80, y: 120 },
  cobol: { x: 80, y: 200 },
  c: { x: 80, y: 280 },
  prolog: { x: 80, y: 360 },
  smalltalk: { x: 240, y: 110 },
  ml: { x: 240, y: 190 },
  scheme: { x: 240, y: 40 },
  cpp: { x: 240, y: 270 },
  'objective-c': { x: 240, y: 335 },
  matlab: { x: 240, y: 390 },
  perl: { x: 240, y: 445 },
  erlang: { x: 420, y: 360 },
  haskell: { x: 420, y: 190 },
  ocaml: { x: 420, y: 120 },
  python: { x: 420, y: 45 },
  java: { x: 420, y: 255 },
  php: { x: 420, y: 425 },
  ruby: { x: 420, y: 485 },
  javascript: { x: 600, y: 60 },
  csharp: { x: 600, y: 225 },
  scala: { x: 600, y: 165 },
  go: { x: 600, y: 300 },
  rust: { x: 600, y: 365 },
  elixir: { x: 600, y: 425 },
  typescript: { x: 780, y: 60 },
  kotlin: { x: 780, y: 200 },
  swift: { x: 780, y: 280 },
  dart: { x: 780, y: 130 },
  zig: { x: 780, y: 365 },
  julia: { x: 780, y: 430 },
  solidity: { x: 780, y: 485 },
};

export function LanguagesPage({ tab }: LanguagesPageProps) {
  const [query, setQuery] = useState('');
  const [catFilter, setCatFilter] = useState('All');
  const [fwLayer, setFwLayer] = useState('All');
  const [selectedLang, setSelectedLang] = useState<LanguageSpec>(LANGUAGES.find((l) => l.id === 'java') ?? LANGUAGES[0]);
  const [activeBookId, setActiveBookId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredLangs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LANGUAGES.filter((l) => {
      if (catFilter !== 'All' && l.category !== catFilter) return false;
      if (!q) return true;
      return `${l.name} ${l.creator} ${l.whyItExists} ${l.bestFor.join(' ')}`.toLowerCase().includes(q);
    });
  }, [query, catFilter]);

  const filteredFws = useMemo(() => {
    const q = query.trim().toLowerCase();
    return FRAMEWORKS.filter((fw) => {
      if (fwLayer !== 'All' && fw.layer !== fwLayer) return false;
      if (!q) return true;
      return `${fw.name} ${fw.language} ${fw.whyItExists} ${fw.idealFor}`.toLowerCase().includes(q);
    });
  }, [query, fwLayer]);

  const copyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 1500);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <header>
        <p className="eyebrow">Worldwide Reference Matrix</p>
        <h1 className="serif" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', lineHeight: 1.12 }}>
          Languages, Frameworks, Data Types &amp; DBMS
        </h1>
        <p style={{ color: 'var(--ink-secondary)', marginTop: '6px', maxWidth: '66ch', fontSize: '0.94rem' }}>
          {LANGUAGES.length} essential &amp; historical languages across 3 tiers (plus family lineage map), {FRAMEWORKS.length} web/mobile/desktop/infra frameworks (Kotlin, Swift, Flutter, Tauri, React, Next, Vue, Node, Express, Laravel, K8s…), data types, and DBMS storage engines.
        </p>
      </header>

      <div className="tab-bar" role="tablist" aria-label="Reference sections">
        {(
          [
            ['languages', `Languages (${LANGUAGES.length})`],
            ['lineage', 'Lineage Family Tree'],
            ['frameworks', `Frameworks & Platforms (${FRAMEWORKS.length})`],
            ['datatypes', 'Data Types'],
            ['dbms', 'DBMS & ACID'],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            className="tab-btn"
            aria-selected={tab === id}
            onClick={() => navigate({ view: 'languages', tab: id })}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'datatypes' && <DataTypesLab />}
      {tab === 'dbms' && <DbmsAcidLab />}

      {tab === 'lineage' && (
        <section className="viz-root" aria-label="Programming Language Lineage Map">
          <div className="viz-header">
            <div>
              <h2 className="viz-title">Language Lineage Graph (Who Influenced Whom)</h2>
              <p className="viz-sub">Showing 32 lineage-connected languages (excludes standalone SQL, Bash, Assembly, Lua &amp; R). Click any node to inspect.</p>
            </div>
          </div>
          <div className="viz-body" style={{ overflowX: 'auto' }}>
            <svg viewBox="0 0 880 520" style={{ width: '100%', minWidth: '680px', border: '1px solid var(--border-hairline)', borderRadius: '6px', background: 'var(--bg-canvas)' }}>
              {LANGUAGES.flatMap((lang) => {
                const to = LINEAGE_POS[lang.id];
                if (!to) return [];
                return lang.influencedBy.map((parentId) => {
                  const from = LINEAGE_POS[parentId];
                  if (!from) return null;
                  const hi = selectedLang.id === lang.id || selectedLang.id === parentId;
                  return (
                    <line
                      key={`${parentId}->${lang.id}`}
                      x1={from.x + 42}
                      y1={from.y}
                      x2={to.x - 42}
                      y2={to.y}
                      stroke={hi ? 'var(--accent)' : 'var(--border-strong)'}
                      strokeWidth={hi ? 2 : 1}
                      strokeOpacity={hi ? 1 : 0.55}
                    />
                  );
                });
              })}
              {LANGUAGES.map((lang) => {
                const pos = LINEAGE_POS[lang.id];
                if (!pos) return null;
                const active = selectedLang.id === lang.id;
                return (
                  <g key={lang.id} onClick={() => setSelectedLang(lang)} style={{ cursor: 'pointer' }}>
                    <rect
                      x={pos.x - 44}
                      y={pos.y - 14}
                      width={88}
                      height={28}
                      rx={5}
                      fill={active ? 'var(--accent)' : 'var(--bg-surface)'}
                      stroke={active ? 'var(--accent)' : 'var(--border-strong)'}
                      strokeWidth="1.2"
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 4}
                      textAnchor="middle"
                      fontFamily="var(--font-mono)"
                      fontSize="10"
                      fontWeight={active ? 600 : 500}
                      fill={active ? '#FFFFFF' : 'var(--ink-primary)'}
                    >
                      {lang.name.split(' ')[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
            <div className="panel-subtle" style={{ marginTop: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <div>
                <strong className="serif" style={{ fontSize: '1.1rem' }}>{selectedLang.name} ({selectedLang.year})</strong>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', marginTop: '3px' }}>
                  {selectedLang.whyItExists} — Memory: <code>{selectedLang.memoryModel}</code>
                </p>
              </div>
              {selectedLang.nodeId && (
                <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'atlas', nodeId: selectedLang.nodeId! })}>
                  Open Deep Node <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {tab === 'languages' && activeBookId && (
        <LanguageBookView langId={activeBookId} onBack={() => setActiveBookId(null)} />
      )}

      {tab === 'languages' && !activeBookId && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {['All', 'Systems', 'Backend & Cloud', 'Web & Scripting', 'Mobile & Desktop', 'Data & Math', 'Functional & Historic'].map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={catFilter === c} onClick={() => setCatFilter(c)}>
                  {c}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="input"
              placeholder="Search Go, Kotlin, Swift, Rust, COBOL..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ maxWidth: '280px' }}
            />
          </div>

          <div className="split-2" style={{ alignItems: 'start' }}>
            <div className="directory-table-wrap" style={{ maxHeight: '620px', overflowY: 'auto' }}>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Language</th>
                    <th>Tier</th>
                    <th>Execution</th>
                    <th>Memory</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLangs.length === 0 ? (
                    <tr>
                      <td colSpan={4} style={{ textAlign: 'center', padding: '24px' }}>
                        No languages match "{query}".
                      </td>
                    </tr>
                  ) : (
                    filteredLangs.map((l) => (
                      <tr
                        key={l.id}
                        className="clickable"
                        onClick={() => setSelectedLang(l)}
                        style={{ background: selectedLang.id === l.id ? 'var(--accent-soft)' : undefined }}
                      >
                        <td>
                          <strong>{l.name}</strong>
                          <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>{l.year} · {l.category}</div>
                        </td>
                        <td><span className={`tag ${l.tier === 1 ? 'tag-accent' : ''}`}>T{l.tier}</span></td>
                        <td style={{ fontSize: '0.8rem' }}>{l.execution}</td>
                        <td style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{l.memoryModel}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <article className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '12px', position: 'sticky', top: '80px' }}>
              <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
                <div>
                  <h2 className="serif" style={{ fontSize: '1.5rem' }}>{selectedLang.name}</h2>
                  <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                    {selectedLang.year} · {selectedLang.creator} · {selectedLang.typing}
                  </span>
                </div>
                <span className="tag tag-accent">Tier {selectedLang.tier}</span>
              </header>

              <p style={{ fontSize: '0.9rem', color: 'var(--ink-primary)' }}>
                <strong>Why It Exists:</strong> {selectedLang.whyItExists}
              </p>

              <div className="panel-subtle" style={{ fontSize: '0.82rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <div><strong>Memory:</strong> {selectedLang.memoryModel}</div>
                <div><strong>Concurrency:</strong> {selectedLang.concurrency}</div>
                <div><strong>Best For:</strong> {selectedLang.bestFor.join(', ')}</div>
                <div><strong>Avoid For:</strong> {selectedLang.avoidFor.join(', ')}</div>
              </div>

              <pre className="code-block">{selectedLang.helloSnippet}</pre>

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span className="mono" style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--accent)' }}>Single AI Prompt</span>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => copyPrompt(selectedLang.id, selectedLang.aiPrompt)}>
                    {copiedId === selectedLang.id ? <Check size={13} /> : <Copy size={13} />}
                    {copiedId === selectedLang.id ? 'Copied' : 'Copy'}
                  </button>
                </div>
                <div className="prompt-box">{selectedLang.aiPrompt}</div>
              </div>

              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '4px' }}>
                <button
                  type="button"
                  className="btn btn-accent btn-sm"
                  onClick={() => setActiveBookId(selectedLang.id)}
                >
                  <BookOpen size={14} /> Open Full {selectedLang.name.split(' ')[0]} Book
                  {LANGUAGE_BOOK_META[selectedLang.id] ? ` (${LANGUAGE_BOOK_META[selectedLang.id].badge})` : ''}
                </button>
                {selectedLang.nodeId && (
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'atlas', nodeId: selectedLang.nodeId! })}>
                    Deep Atlas Node <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </article>
          </div>
        </section>
      )}

      {tab === 'frameworks' && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {['All', 'Frontend', 'Full-Stack Web', 'Backend', 'Mobile', 'Desktop', 'Infra & Ops', 'Data & AI'].map((layer) => (
                <button key={layer} type="button" className="chip" aria-pressed={fwLayer === layer} onClick={() => setFwLayer(layer)}>
                  {layer}
                </button>
              ))}
            </div>
            <input
              type="search"
              className="input"
              placeholder="Filter React, Laravel, Flutter, K8s"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{ maxWidth: '300px' }}
            />
          </div>

          <div className="child-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
            {filteredFws.map((fw) => (
              <article key={fw.id} className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                  <div>
                    <h3 className="serif" style={{ fontSize: '1.15rem' }}>{fw.name}</h3>
                    <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{fw.language}</span>
                  </div>
                  <span className="tag">{fw.layer}</span>
                </header>
                <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{fw.whyItExists}</p>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>
                  <strong style={{ color: 'var(--ok)' }}>Ideal:</strong> {fw.idealFor}
                  <br />
                  <strong style={{ color: 'var(--warn)' }}>Trade-off:</strong> {fw.tradeOff}
                </p>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: 'auto', paddingTop: '6px' }}>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => copyPrompt(fw.id, fw.aiPrompt)}>
                    {copiedId === fw.id ? <Check size={12} /> : <Copy size={12} />}
                    {copiedId === fw.id ? 'Copied' : 'Copy Prompt'}
                  </button>
                  <a href={fw.officialUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                    Docs <ExternalLink size={12} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
