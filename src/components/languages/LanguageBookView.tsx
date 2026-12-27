import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Layers,
  Sparkles,
  Terminal,
  AlertTriangle,
} from 'lucide-react';
import type { LanguageBook } from '../../types/languageBook';
import { loadLanguageBook } from '../../data/languageBooks';
import { renderInlineCode } from '../workflows/WorkflowEngine';

interface LanguageBookViewProps {
  langId: string;
  onBack: () => void;
}

type BookSection =
  | { kind: 'overview' }
  | { kind: 'chapter'; idx: number }
  | { kind: 'oop' }
  | { kind: 'qa' }
  | { kind: 'project' };

export function LanguageBookView({ langId, onBack }: LanguageBookViewProps) {
  const [book, setBook] = useState<LanguageBook | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [section, setSection] = useState<BookSection>({ kind: 'overview' });
  const [openQa, setOpenQa] = useState<number | null>(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setError(null);
    setSection({ kind: 'overview' });
    setOpenQa(0);
    loadLanguageBook(langId)
      .then((res) => {
        if (!alive) return;
        if (!res) setError(`Textbook for "${langId}" could not be found.`);
        setBook(res);
      })
      .catch((err) => {
        if (!alive) return;
        setError(err instanceof Error ? err.message : 'Failed to load language book.');
      })
      .finally(() => {
        if (alive) setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [langId]);

  const copyText = async (key: string, txt: string) => {
    try {
      await navigator.clipboard.writeText(txt);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      setCopiedKey(null);
    }
  };

  if (loading) {
    return (
      <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div className="skeleton" style={{ height: '32px', width: '45%' }} />
        <div className="skeleton" style={{ height: '140px', width: '100%' }} />
        <div className="skeleton" style={{ height: '220px', width: '100%' }} />
      </section>
    );
  }

  if (error || !book) {
    return (
      <section className="state-panel">
        <p style={{ marginBottom: '12px', color: 'var(--bad)' }}>{error ?? 'Language book unavailable.'}</p>
        <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
          <ArrowLeft size={14} /> Back to All 37 Languages
        </button>
      </section>
    );
  }

  // Flat list for smooth Prev / Next navigation across the entire textbook
  const stripMd = (s: string) => s.replace(/`/g, '').replace(/\*\*/g, '');
  const flatSections: { sec: BookSection; label: string }[] = [
    { sec: { kind: 'overview' }, label: 'Origin, Pipeline & Map' },
    ...book.chapters.map((c, idx) => ({ sec: { kind: 'chapter', idx } as BookSection, label: stripMd(c.title) })),
    ...(book.oopDeepDive && book.oopDeepDive.length > 0
      ? [{ sec: { kind: 'oop' } as BookSection, label: 'OOP / Paradigm Deep Dive' }]
      : []),
    { sec: { kind: 'qa' }, label: `Interview Q&A (${book.interviewQuestions.length})` },
    { sec: { kind: 'project' }, label: 'Mini-Project & AI Prompt' },
  ];

  const isSameSec = (a: BookSection, b: BookSection) =>
    a.kind === b.kind && (a.kind !== 'chapter' || (b.kind === 'chapter' && a.idx === b.idx));
  const curIdx = Math.max(0, flatSections.findIndex((f) => isSameSec(f.sec, section)));
  const prevItem = curIdx > 0 ? flatSections[curIdx - 1] : null;
  const nextItem = curIdx < flatSections.length - 1 ? flatSections[curIdx + 1] : null;

  const activeChapter = section.kind === 'chapter' ? book.chapters[section.idx] : null;

  return (
    <section style={{ display: 'flex', flexDirection: 'column', gap: '18px' }} aria-label={`${book.name} Complete Textbook`}>
      {/* Top Book Header */}
      <header className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
          <button type="button" className="btn btn-secondary btn-sm" onClick={onBack}>
            <ArrowLeft size={14} /> All 37 Languages
          </button>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className="tag tag-accent">{book.motto}</span>
            <span className="tag mono">{book.year} · {book.fileExt}</span>
          </div>
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <BookOpen size={24} style={{ color: 'var(--accent-text)' }} />
            <h2 className="display" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
              {book.name} — Complete Interactive Book
            </h2>
          </div>
          <p style={{ marginTop: '6px', fontSize: '0.92rem', color: 'var(--ink-secondary)', maxWidth: '76ch' }}>
            {book.tagline}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
          <div className="progress-track" style={{ flex: 1, minWidth: '180px' }}>
            <div
              className="progress-fill"
              style={{ transform: `scaleX(${(curIdx + 1) / flatSections.length})`, background: 'var(--accent)' }}
            />
          </div>
          <span className="mono tabular" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
            Section {curIdx + 1} / {flatSections.length}
          </span>
        </div>
      </header>

      {/* Main Split: Sticky Book TOC + Chapter Content */}
      <div className="book-layout">
        <aside className="bento-card" style={{ padding: '14px', height: 'fit-content' }} aria-label="Book table of contents">
          <div className="mono" style={{ fontSize: '0.67rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--ink-muted)', padding: '2px 8px 8px' }}>
            Table of Contents
          </div>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {flatSections.map((item) => {
              const active = isSameSec(item.sec, section);
              return (
                <li key={item.label}>
                  <button
                    type="button"
                    className={`school-nav-item ${active ? 'active' : ''}`}
                    style={{ fontSize: '0.78rem', padding: '8px 10px' }}
                    onClick={() => setSection(item.sec)}
                  >
                    <span style={{ textAlign: 'left', lineHeight: 1.3 }}>{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        <article style={{ display: 'flex', flexDirection: 'column', gap: '16px', minWidth: 0 }}>
          {section.kind === 'overview' && (
            <>
              <div className="split-2">
                <div className="bento-card">
                  <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--accent-text)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    Why It Exists
                  </div>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.65 }}>{renderInlineCode(book.originStory)}</p>
                </div>
                <div className="bento-card">
                  <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', textTransform: 'uppercase', marginBottom: '6px' }}>
                    How It Compiles &amp; Runs
                  </div>
                  <p style={{ fontSize: '0.9rem', lineHeight: 1.65 }}>{renderInlineCode(book.executionSummary)}</p>
                  <div className="panel-subtle mono" style={{ marginTop: '10px', fontSize: '0.76rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <span>$ {book.compileRunCmd}</span>
                    <button type="button" className="chip" onClick={() => copyText('cmd', book.compileRunCmd)}>
                      {copiedKey === 'cmd' ? <Check size={12} /> : <Copy size={12} />} {copiedKey === 'cmd' ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="viz-root">
                <div className="viz-header">
                  <div>
                    <span className="tag tag-accent mono"><Terminal size={12} /> Execution ASCII Workflow</span>
                    <h3 className="viz-title" style={{ marginTop: '4px' }}>From Source File to CPU Execution</h3>
                  </div>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => copyText('pipe', book.asciiPipeline)}>
                    {copiedKey === 'pipe' ? <Check size={13} /> : <Copy size={13} />} Copy ASCII
                  </button>
                </div>
                <div className="viz-body">
                  <pre className="code-block" style={{ fontSize: '0.73rem', lineHeight: 1.48 }}>{book.asciiPipeline}</pre>
                </div>
              </div>

              <div className="viz-root">
                <div className="viz-header">
                  <div>
                    <span className="tag mono"><Layers size={12} /> Complete Topic Map</span>
                    <h3 className="viz-title" style={{ marginTop: '4px' }}>{book.name} Learning Roadmap</h3>
                  </div>
                </div>
                <div className="viz-body">
                  <pre className="code-block" style={{ fontSize: '0.73rem', lineHeight: 1.5 }}>{book.topicMapAscii}</pre>
                </div>
              </div>

              <div className="stat-strip">
                <div className="stat-cell"><div className="stat-cell-label">Paradigm</div><div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: '4px' }}>{book.paradigm}</div></div>
                <div className="stat-cell"><div className="stat-cell-label">Type System</div><div style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: '4px' }}>{renderInlineCode(book.typing)}</div></div>
                <div className="stat-cell"><div className="stat-cell-label">Chapters</div><div className="stat-cell-val">{book.chapters.length}</div></div>
              </div>
            </>
          )}

          {activeChapter && (
            <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <header>
                <span className="tag tag-accent mono" style={{ marginBottom: '8px' }}>{activeChapter.badge}</span>
                <h3 className="display" style={{ fontSize: '1.5rem', fontWeight: 700 }}>{stripMd(activeChapter.title)}</h3>
                <p style={{ color: 'var(--ink-secondary)', marginTop: '6px', fontSize: '0.92rem' }}>{renderInlineCode(activeChapter.summary)}</p>
              </header>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.9rem', lineHeight: 1.65 }}>
                {activeChapter.explanation.map((p) => (
                  <p key={p}>{renderInlineCode(p)}</p>
                ))}
              </div>

              {activeChapter.table && (
                <div className="directory-table-wrap">
                  <table className="data-table">
                    <thead>
                      <tr>{activeChapter.table.headers.map((h) => <th key={h}>{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {activeChapter.table.rows.map((row) => (
                        <tr key={row[0]}>
                          {row.map((cell, ci) => (
                            <td key={ci}>{ci === 0 ? <strong>{cell}</strong> : renderInlineCode(cell)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeChapter.asciiDiagram && (
                <pre className="code-block" style={{ fontSize: '0.73rem', lineHeight: 1.5 }}>{activeChapter.asciiDiagram}</pre>
              )}

              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                  <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                    Working {book.name} Code
                  </span>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => copyText(activeChapter.id, activeChapter.code)}>
                    {copiedKey === activeChapter.id ? <Check size={13} /> : <Copy size={13} />}
                    {copiedKey === activeChapter.id ? 'Copied' : 'Copy Code'}
                  </button>
                </div>
                <pre className="code-block">{activeChapter.code}</pre>
              </div>

              {activeChapter.output && (
                <div className="panel-subtle" style={{ borderLeft: `4px solid ${activeChapter.output.startsWith('UNVERIFIED') ? 'var(--warn)' : 'var(--ok)'}` }}>
                  <div className="mono" style={{ fontSize: '0.67rem', color: activeChapter.output.startsWith('UNVERIFIED') ? 'var(--warn)' : 'var(--ink-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>
                    {activeChapter.output.startsWith('UNVERIFIED')
                      ? 'Output · UNVERIFIED (run locally to confirm)'
                      : 'Sample Output · UNVERIFIED (compiler not run in this environment)'}
                  </div>
                  <pre className="mono" style={{ fontSize: '0.78rem', whiteSpace: 'pre-wrap', margin: 0 }}>{activeChapter.output}</pre>
                </div>
              )}

              {activeChapter.pitfalls && activeChapter.pitfalls.length > 0 && (
                <div className="panel-subtle" style={{ borderLeft: '4px solid var(--bad)' }}>
                  <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--bad)', textTransform: 'uppercase', marginBottom: '6px', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <AlertTriangle size={13} /> Common Beginner Traps
                  </div>
                  <ul style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                    {activeChapter.pitfalls.map((p) => <li key={p}>• {renderInlineCode(p)}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}

          {section.kind === 'oop' && book.oopDeepDive && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <header className="bento-card">
                <span className="tag tag-accent mono" style={{ marginBottom: '6px' }}>OOP Deep Dive</span>
                <h3 className="display" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
                  {book.name} Object-Oriented Design — Complete Visual Guide
                </h3>
              </header>
              {book.oopDeepDive.map((card) => (
                <article key={card.concept} className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '8px' }}>
                    <h4 className="display" style={{ fontSize: '1.2rem', fontWeight: 700 }}>{card.concept}</h4>
                    <span className="tag">{stripMd(card.tagline)}</span>
                  </header>
                  <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                    <strong>Real-world analogy:</strong> {renderInlineCode(card.analogy)}
                  </p>
                  <p style={{ fontSize: '0.84rem', color: 'var(--accent-text)' }}>
                    <strong>Rule:</strong> {renderInlineCode(card.keyRule)}
                  </p>
                  <pre className="code-block">{card.code}</pre>
                </article>
              ))}
            </div>
          )}

          {section.kind === 'qa' && (
            <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <h3 className="display" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
                {book.name} Interview &amp; Concept Q&amp;A ({book.interviewQuestions.length})
              </h3>
              {book.interviewQuestions.map((qa, idx) => {
                const open = openQa === idx;
                return (
                  <div key={qa.q} style={{ border: '1px solid var(--border-hairline)', borderRadius: '12px', overflow: 'hidden' }}>
                    <button
                      type="button"
                      onClick={() => setOpenQa(open ? null : idx)}
                      style={{ width: '100%', padding: '14px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', textAlign: 'left', fontWeight: 600, fontSize: '0.9rem', background: open ? 'var(--bg-subtle)' : 'var(--bg-surface)' }}
                    >
                      <span>{renderInlineCode(qa.q)}</span>
                      <ChevronDown size={15} style={{ transform: open ? 'rotate(180deg)' : 'none', flexShrink: 0 }} />
                    </button>
                    {open && (
                      <p style={{ padding: '14px 16px', fontSize: '0.86rem', color: 'var(--ink-secondary)', borderTop: '1px solid var(--border-hairline)', lineHeight: 1.6 }}>
                        {renderInlineCode(qa.a)}
                      </p>
                    )}
                  </div>
                );
              })}
            </section>
          )}

          {section.kind === 'project' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <span className="tag tag-ok mono" style={{ width: 'fit-content' }}>Capstone Mini-Project</span>
                <h3 className="display" style={{ fontSize: '1.4rem', fontWeight: 700 }}>{book.miniProject.title}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--ink-secondary)' }}>{renderInlineCode(book.miniProject.goal)}</p>
                <ol style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.84rem', paddingLeft: '18px', listStyle: 'decimal' }}>
                  {book.miniProject.steps.map((st) => <li key={st}>{renderInlineCode(st)}</li>)}
                </ol>
                <pre className="code-block">{book.miniProject.code}</pre>
              </section>

              <section className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-text)', textTransform: 'uppercase', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                    <Sparkles size={14} /> Production AI Prompt ({book.name})
                  </span>
                  <button type="button" className="btn btn-accent btn-sm" onClick={() => copyText('ai', book.aiPrompt)}>
                    {copiedKey === 'ai' ? <Check size={13} /> : <Copy size={13} />} {copiedKey === 'ai' ? 'Copied' : 'Copy Prompt'}
                  </button>
                </div>
                <div className="prompt-box">{book.aiPrompt}</div>
              </section>
            </div>
          )}

          {/* Bottom Prev / Next Chapter Buttons */}
          <nav className="chapter-pager" aria-label="Book section navigation">
            {prevItem ? (
              <button type="button" className="chapter-pager-btn" onClick={() => setSection(prevItem.sec)}>
                <ArrowLeft size={17} style={{ flexShrink: 0 }} />
                <span>
                  <span className="mono" style={{ display: 'block', fontSize: '0.66rem', color: 'var(--ink-muted)' }}>PREVIOUS</span>
                  <strong style={{ fontSize: '0.9rem' }}>{prevItem.label}</strong>
                </span>
              </button>
            ) : <div style={{ flex: '1 1 220px' }} />}
            {nextItem && (
              <button type="button" className="chapter-pager-btn next" onClick={() => setSection(nextItem.sec)}>
                <span>
                  <span className="mono" style={{ display: 'block', fontSize: '0.66rem', color: 'var(--accent)' }}>NEXT SECTION</span>
                  <strong style={{ fontSize: '0.9rem' }}>{nextItem.label}</strong>
                </span>
                <ArrowRight size={17} style={{ flexShrink: 0 }} />
              </button>
            )}
          </nav>
        </article>
      </div>
    </section>
  );
}
