import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Database,
  ExternalLink,
  RotateCcw,
} from 'lucide-react';
import type { AtlasNode, School } from '../../types/atlas';
import type { TopicSpec } from '../../types/topicTemplate';
import { getNodeById } from '../../data';
import { ArrayMemoryDemo } from '../home/ArrayMemoryDemo';
import { renderInlineCode } from '../workflows/WorkflowEngine';

interface StructuredTopicViewProps {
  node: AtlasNode;
  school?: School;
  spec: TopicSpec;
  isDone: boolean;
  onToggleComplete: (id: string) => void;
  onGoNode: (id: string) => void;
  fallbackPrev: AtlasNode | null;
  fallbackNext: AtlasNode | null;
}

/**
 * Canonical 14-section Topic Template (Master Build Prompt §7).
 * Renders every required section in strict order with honest Draft/UNVERIFIED labels.
 */
export function StructuredTopicView({
  node,
  school,
  spec,
  isDone,
  onToggleComplete,
  onGoNode,
  fallbackPrev,
  fallbackNext,
}: StructuredTopicViewProps) {
  const [tierIdx, setTierIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setTierIdx(0);
    setSelectedAnswers({});
    setQuizSubmitted(false);
    setCopiedKey(null);
  }, [spec.nodeId]);

  const prereqNodes = node.prerequisites
    .map((id) => getNodeById(id))
    .filter((n): n is NonNullable<typeof n> => Boolean(n));

  const prevNode = (spec.prevNodeId ? getNodeById(spec.prevNodeId) : null) ?? fallbackPrev;
  const nextNode = (spec.nextNodeId ? getNodeById(spec.nextNodeId) : null) ?? fallbackNext;
  const fullCode = spec.code.lines.map((l) => l.code).join('\n');
  const activeTier = spec.progression[Math.min(tierIdx, spec.progression.length - 1)];

  const quizScore = spec.quiz.reduce(
    (sum, q) => sum + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0),
    0
  );
  const allAnswered = spec.quiz.every((q) => selectedAnswers[q.id] !== undefined);

  const copyText = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      setCopiedKey(null);
    }
  };

  return (
    <article className="atlas-main">
      {/* Header + 1. What it is, in two sentences */}
      <header className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '72ch', minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '10px' }}>
              <span className="tag tag-accent mono">Topic Template · 14 Sections</span>
              <span
                className={`tag mono ${node.status === 'Reviewed' ? 'tag-ok' : node.status === 'Planned' ? '' : 'tag-warn'}`}
                title="Only the owner sets Reviewed"
              >
                {node.status ?? 'Draft'}
              </span>
              {school && (
                <span className="tag">
                  {school.number} · {school.shortTitle}
                </span>
              )}
              {node.complexity && <span className="tag mono">{node.complexity}</span>}
            </div>
            <h1 className="display" style={{ fontSize: 'clamp(1.7rem, 2.9vw, 2.3rem)', fontWeight: 700, lineHeight: 1.12, letterSpacing: '-0.025em' }}>
              {node.title}
            </h1>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
            <button type="button" className="btn btn-secondary btn-sm" disabled={!prevNode} onClick={() => prevNode && onGoNode(prevNode.id)}>
              <ArrowLeft size={14} /> Prev
            </button>
            <button type="button" className={`btn btn-sm ${isDone ? 'btn-accent' : 'btn-primary'}`} onClick={() => onToggleComplete(node.id)}>
              <CheckCircle2 size={15} />
              {isDone ? 'Mastered' : 'Mark Understood'}
            </button>
            {nextNode && (
              <button type="button" className={`btn btn-sm ${isDone ? 'btn-primary' : 'btn-secondary'}`} onClick={() => onGoNode(nextNode.id)}>
                Next <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>

        {/* §1 What it is, in two sentences */}
        <section aria-labelledby="sec-1" className="panel-subtle" style={{ borderLeft: '4px solid var(--accent)' }}>
          <div id="sec-1" className="topic-section-num">01 · What it is</div>
          <p style={{ fontSize: '0.96rem', lineHeight: 1.62, marginTop: '4px' }}>
            {spec.whatItIs[0]} {spec.whatItIs[1]}
          </p>
        </section>
      </header>

      {/* §2 Why it exists & what broke before it */}
      <section aria-labelledby="sec-2" className="split-2">
        <div className="bento-card">
          <div id="sec-2" className="topic-section-num" style={{ color: 'var(--accent-text)' }}>
            02 · Why it exists
          </div>
          <p style={{ fontSize: '0.91rem', lineHeight: 1.6, marginTop: '6px' }}>{renderInlineCode(spec.whyItExists)}</p>
        </div>
        <div className="bento-card">
          <div className="topic-section-num" style={{ color: 'var(--warn)' }}>
            What broke before it
          </div>
          <p style={{ fontSize: '0.91rem', color: 'var(--ink-secondary)', lineHeight: 1.6, marginTop: '6px' }}>
            {renderInlineCode(spec.whatBrokeBefore)}
          </p>
        </div>
      </section>

      {/* §3 Prerequisites */}
      <section aria-labelledby="sec-3" className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h2 id="sec-3" className="topic-heading">
          <span className="topic-section-num">03</span> Prerequisites
        </h2>
        {prereqNodes.length > 0 ? (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {prereqNodes.map((p) => (
              <button key={p.id} type="button" className="chip" onClick={() => onGoNode(p.id)}>
                {p.title} →
              </button>
            ))}
          </div>
        ) : (
          <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>No prior topics required — start right here.</p>
        )}
      </section>

      {/* §4 Visual walkthrough (Section 6 compliant interactive demo) */}
      <section aria-labelledby="sec-4" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div id="sec-4" className="topic-section-num" style={{ paddingLeft: '4px' }}>
          04 · Visual walkthrough
        </div>
        {spec.visualKind === 'array-memory' && <ArrayMemoryDemo />}
      </section>

      {/* §5 How it works inside */}
      <section aria-labelledby="sec-5" className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 id="sec-5" className="topic-heading">
          <span className="topic-section-num">05</span> How it works inside
        </h2>
        <div className="split-2">
          {spec.howItWorksInside.map((item) => (
            <div key={item.heading} className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <h3 style={{ fontSize: '0.94rem', fontWeight: 700 }}>{renderInlineCode(item.heading)}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', lineHeight: 1.58 }}>
                {renderInlineCode(item.detail)}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* §6 Code, line-by-line explanation & output status */}
      <section aria-labelledby="sec-6" className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="panel-header" style={{ marginBottom: 0 }}>
          <div>
            <h2 id="sec-6" className="topic-heading">
              <span className="topic-section-num">06</span> Code, line-by-line &amp; output
            </h2>
            <p className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
              {spec.code.filename} · {spec.code.language} · Run: <code>{spec.code.runCommand}</code>
            </p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => copyText('code', fullCode)}>
            {copiedKey === 'code' ? <Check size={13} /> : <Copy size={13} />}
            {copiedKey === 'code' ? 'Copied' : 'Copy Code'}
          </button>
        </div>

        <pre className="code-block">{fullCode}</pre>

        <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '6px', borderLeft: `4px solid ${spec.code.outputVerified ? 'var(--ok)' : 'var(--warn)'}` }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <span className={`tag mono ${spec.code.outputVerified ? 'tag-ok' : 'tag-warn'}`}>
              {spec.code.outputVerified ? 'Verified Output' : 'UNVERIFIED'}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>
              {renderInlineCode(spec.code.outputStatusNote)}
            </span>
          </div>
          <pre className="code-block" style={{ marginTop: '4px' }}>{spec.code.expectedOutput}</pre>
        </div>

        <div className="directory-table-wrap">
          <table className="data-table topic-line-table">
            <thead>
              <tr>
                <th>Line</th>
                <th>Code</th>
                <th>What it does</th>
              </tr>
            </thead>
            <tbody>
              {spec.code.lines
                .filter((l) => l.code.trim().length > 0)
                .map((l) => (
                  <tr key={l.line}>
                    <td className="mono tabular" style={{ color: 'var(--ink-muted)', whiteSpace: 'nowrap' }}>
                      {l.line}
                    </td>
                    <td>
                      <code className="mono" style={{ fontSize: '0.76rem', overflowWrap: 'anywhere' }}>
                        {l.code.trim()}
                      </code>
                    </td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                      {renderInlineCode(l.explanation)}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* §7 Memory and binary view */}
      <section aria-labelledby="sec-7" className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 id="sec-7" className="topic-heading">
          <span className="topic-section-num">07</span> Memory and binary view
        </h2>
        <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
          {renderInlineCode(spec.memoryAndBinary.layoutNote)}
        </p>

        <div className="panel-subtle">
          <div className="mono" style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>
            Stack → Heap Pointer
          </div>
          <p style={{ fontSize: '0.85rem', marginTop: '4px' }}>{renderInlineCode(spec.memoryAndBinary.stackRef)}</p>
        </div>

        <div className="memory-strip" role="list" aria-label="Heap object byte layout">
          {spec.memoryAndBinary.segments.map((seg) => (
            <div key={seg.label} role="listitem" className={`memory-seg seg-${seg.accent}`}>
              <div className="mono tabular" style={{ fontSize: '0.68rem', opacity: 0.78 }}>{seg.range} · {seg.bytesLabel}</div>
              <strong style={{ fontSize: '0.9rem' }}>{seg.label}</strong>
              <span style={{ fontSize: '0.76rem', opacity: 0.85 }}>{renderInlineCode(seg.role)}</span>
            </div>
          ))}
        </div>

        <p style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', lineHeight: 1.5 }}>
          {renderInlineCode(spec.memoryAndBinary.binaryNote)}
        </p>

        <div className="directory-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Slot</th>
                <th>Address</th>
                <th>Dec</th>
                <th>Hex</th>
                <th>32-bit Binary (MSB → LSB)</th>
                <th>Note</th>
              </tr>
            </thead>
            <tbody>
              {spec.memoryAndBinary.binaryRows.map((row) => (
                <tr key={row.index}>
                  <td className="mono">{row.index}</td>
                  <td className="mono tabular" style={{ whiteSpace: 'nowrap', color: 'var(--ink-muted)' }}>{row.addressSim}</td>
                  <td className="mono tabular"><strong>{row.decimal}</strong></td>
                  <td className="mono tabular" style={{ whiteSpace: 'nowrap' }}>{row.hex}</td>
                  <td className="mono binary-bits">{row.bits32}</td>
                  <td style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* §8 How the data is stored in a database */}
      <section aria-labelledby="sec-8" className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <h2 id="sec-8" className="topic-heading">
          <span className="topic-section-num">08</span> <Database size={16} /> How the data is stored in a database
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', lineHeight: 1.58 }}>
          {renderInlineCode(spec.databaseStorage.summary)}
        </p>
        <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--warn)' }}>
          {spec.databaseStorage.sqlVerifiedNote}
        </div>
        <pre className="code-block">{spec.databaseStorage.sqlExample}</pre>
        <div className="split-2">
          <div className="panel-subtle">
            <h3 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>Use a normalized child table when</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              {spec.databaseStorage.whenNormalizedTable.map((x) => <li key={x}>• {renderInlineCode(x)}</li>)}
            </ul>
          </div>
          <div className="panel-subtle">
            <h3 style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: '6px' }}>Use an SQL array column when</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
              {spec.databaseStorage.whenArrayColumn.map((x) => <li key={x}>• {renderInlineCode(x)}</li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* §9 Trade-offs and alternatives */}
      <section aria-labelledby="sec-9" className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 id="sec-9" className="topic-heading">
          <span className="topic-section-num">09</span> Trade-offs and alternatives
        </h2>
        <div className="directory-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Structure</th>
                <th>Size</th>
                <th>Access</th>
                <th>Memory note</th>
                <th>Best when</th>
                <th>Avoid when</th>
              </tr>
            </thead>
            <tbody>
              {spec.tradeOffs.map((row) => (
                <tr key={row.option}>
                  <td className="mono"><strong>{row.option}</strong></td>
                  <td style={{ fontSize: '0.8rem' }}>{renderInlineCode(row.sizeBehavior)}</td>
                  <td style={{ fontSize: '0.8rem' }}>{renderInlineCode(row.randomAccess)}</td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{renderInlineCode(row.memoryNote)}</td>
                  <td style={{ fontSize: '0.8rem' }}>{renderInlineCode(row.bestWhen)}</td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{renderInlineCode(row.avoidWhen)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* §10 Common mistakes */}
      <section aria-labelledby="sec-10" className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <h2 id="sec-10" className="topic-heading">
          <span className="topic-section-num">10</span> <AlertTriangle size={16} style={{ color: 'var(--warn)' }} /> Common mistakes
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {spec.commonMistakes.map((m) => (
            <div key={m.title} className="panel-subtle" style={{ borderLeft: '4px solid var(--bad)', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <strong style={{ fontSize: '0.9rem' }}>{renderInlineCode(m.title)}</strong>
              <div className="split-2" style={{ gap: '8px' }}>
                <div style={{ fontSize: '0.78rem' }}>
                  <span className="mono" style={{ color: 'var(--bad)', display: 'block', fontSize: '0.66rem', textTransform: 'uppercase' }}>Wrong</span>
                  <code className="mono" style={{ overflowWrap: 'anywhere' }}>{m.wrong}</code>
                </div>
                <div style={{ fontSize: '0.78rem' }}>
                  <span className="mono" style={{ color: 'var(--ok)', display: 'block', fontSize: '0.66rem', textTransform: 'uppercase' }}>Fix</span>
                  <code className="mono" style={{ overflowWrap: 'anywhere' }}>{m.fix}</code>
                </div>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>{renderInlineCode(m.whyItFails)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* §11 Basics first, then advanced */}
      <section aria-labelledby="sec-11" className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div className="panel-header" style={{ marginBottom: 0 }}>
          <h2 id="sec-11" className="topic-heading">
            <span className="topic-section-num">11</span> Basics first, then advanced
          </h2>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }} role="tablist" aria-label="Skill tier">
            {spec.progression.map((t, idx) => (
              <button
                key={t.level}
                type="button"
                role="tab"
                aria-selected={idx === tierIdx}
                className="chip"
                aria-pressed={idx === tierIdx}
                onClick={() => setTierIdx(idx)}
              >
                {t.level}
              </button>
            ))}
          </div>
        </div>
        {activeTier && (
          <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <strong style={{ fontSize: '0.94rem' }}>{activeTier.level}: {activeTier.summary}</strong>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.86rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
              {activeTier.points.map((pt) => (
                <li key={pt}>• {renderInlineCode(pt)}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* §12 Practice, then a short quiz */}
      <section aria-labelledby="sec-12" className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <h2 id="sec-12" className="topic-heading">
          <span className="topic-section-num">12</span> Practice, then a short quiz
        </h2>

        <div className="split-3" style={{ gap: '12px' }}>
          {spec.practice.map((item) => (
            <div key={item.title} className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span className={`tag mono ${item.level === 'Easy' ? 'tag-ok' : item.level === 'Hard' ? 'tag-warn' : ''}`} style={{ width: 'fit-content' }}>
                {item.level}
              </span>
              <strong style={{ fontSize: '0.9rem' }}>{renderInlineCode(item.title)}</strong>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>{renderInlineCode(item.prompt)}</p>
              <p style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', marginTop: 'auto', paddingTop: '6px' }}>
                <strong>Hint:</strong> {renderInlineCode(item.hint)}
              </p>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>Short Quiz ({spec.quiz.length} questions)</h3>
            {quizSubmitted && (
              <span className="tag tag-accent mono tabular">
                Score: {quizScore} / {spec.quiz.length}
              </span>
            )}
          </div>

          {spec.quiz.map((q, qIdx) => {
            const chosen = selectedAnswers[q.id];
            return (
              <fieldset key={q.id} className="panel-subtle" style={{ border: '1px solid var(--border-hairline)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <legend style={{ fontWeight: 600, fontSize: '0.88rem', padding: '0 4px' }}>
                  {qIdx + 1}. {renderInlineCode(q.question)}
                </legend>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {q.options.map((opt, optIdx) => {
                    const isPicked = chosen === optIdx;
                    const isCorrect = optIdx === q.correctIndex;
                    const stateClass = quizSubmitted
                      ? isCorrect
                        ? 'correct'
                        : isPicked
                        ? 'wrong'
                        : ''
                      : isPicked
                      ? 'selected'
                      : '';
                    return (
                      <button
                        key={opt}
                        type="button"
                        className={`quiz-option ${stateClass}`}
                        aria-pressed={isPicked}
                        onClick={() => {
                          if (!quizSubmitted) {
                            setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                          }
                        }}
                      >
                        <span className="mono" style={{ opacity: 0.65 }}>{String.fromCharCode(65 + optIdx)}.</span>
                        <span>{renderInlineCode(opt)}</span>
                      </button>
                    );
                  })}
                </div>
                {quizSubmitted && (
                  <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', paddingTop: '4px' }}>
                    {renderInlineCode(q.explanation)}
                  </p>
                )}
              </fieldset>
            );
          })}

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={!allAnswered || quizSubmitted}
              onClick={() => setQuizSubmitted(true)}
            >
              Check Answers
            </button>
            {(quizSubmitted || Object.keys(selectedAnswers).length > 0) && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setSelectedAnswers({});
                  setQuizSubmitted(false);
                }}
              >
                <RotateCcw size={13} /> Reset Quiz
              </button>
            )}
          </div>
        </div>
      </section>

      {/* §13 Previous and next topic */}
      <nav aria-label="Previous and next topic" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div className="topic-section-num" style={{ paddingLeft: '4px' }}>13 · Previous and next topic</div>
        <div className="chapter-pager">
          {prevNode ? (
            <button type="button" className="chapter-pager-btn" onClick={() => onGoNode(prevNode.id)}>
              <ArrowLeft size={18} style={{ flexShrink: 0 }} />
              <span style={{ minWidth: 0 }}>
                <span className="mono" style={{ display: 'block', fontSize: '0.66rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                  Previous Topic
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
                if (!isDone) onToggleComplete(node.id);
                onGoNode(nextNode.id);
              }}
            >
              <span style={{ minWidth: 0 }}>
                <span className="mono" style={{ display: 'block', fontSize: '0.66rem', color: 'var(--accent)', textTransform: 'uppercase' }}>
                  {isDone ? 'Next Topic' : 'Mark Mastered & Next'}
                </span>
                <strong style={{ display: 'block', fontSize: '0.92rem' }}>{nextNode.shortTitle ?? nextNode.title}</strong>
              </span>
              <ArrowRight size={18} style={{ flexShrink: 0 }} />
            </button>
          )}
        </div>
      </nav>

      {/* §14 Sources and last-reviewed date */}
      <footer aria-labelledby="sec-14" className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
          <h2 id="sec-14" className="topic-heading">
            <span className="topic-section-num">14</span> Sources and last-reviewed date
          </h2>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className={`tag mono ${node.status === 'Reviewed' ? 'tag-ok' : 'tag-warn'}`}>
              Status: {node.status ?? 'Draft'}
            </span>
            <span className="tag mono">Last reviewed: {node.lastReviewed ?? spec.lastReviewed}</span>
          </div>
        </div>
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {spec.sources.map((src) => (
            <li key={src.url}>
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '12px',
                  padding: '9px 12px',
                  border: '1px solid var(--border-hairline)',
                  borderRadius: '10px',
                  fontSize: '0.84rem',
                }}
              >
                <span style={{ minWidth: 0 }}>
                  <strong style={{ display: 'block' }}>{src.title}</strong>
                  <span style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>{src.note}</span>
                </span>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                  {src.kind} <ExternalLink size={12} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </footer>
    </article>
  );
}
