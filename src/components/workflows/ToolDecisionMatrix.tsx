import { useEffect, useState } from 'react';
import { CheckCircle2, Scale, XCircle } from 'lucide-react';
import { TOOL_COMPARISONS } from '../../data/comparisons';
import { renderInlineCode } from './WorkflowEngine';

interface ToolDecisionMatrixProps {
  defaultId?: string;
}

export function ToolDecisionMatrix({ defaultId = 'ga4-vs-amplitude' }: ToolDecisionMatrixProps) {
  const [activeId, setActiveId] = useState(defaultId);
  useEffect(() => {
    setActiveId(defaultId);
  }, [defaultId]);
  const item = TOOL_COMPARISONS.find((c) => c.id === activeId) ?? TOOL_COMPARISONS[0];

  return (
    <section className="viz-root" aria-label="Why X, Not Y Tool Comparison Matrix">
      <div className="viz-header">
        <div style={{ minWidth: 0 }}>
          <span className="tag tag-accent mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', marginBottom: '4px' }}>
            <Scale size={12} /> Why X, Not Y? · Decision Matrix
          </span>
          <h3 className="viz-title">{item.question}</h3>
          <p className="viz-sub">{item.headline}</p>
        </div>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {/* Topic Selector Chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {TOOL_COMPARISONS.map((c) => (
            <button
              key={c.id}
              type="button"
              className="chip"
              aria-pressed={item.id === c.id}
              onClick={() => setActiveId(c.id)}
            >
              {c.shortTitle}
            </button>
          ))}
        </div>

        {/* Side-by-Side Pros / Cons */}
        <div className="split-2">
          <article className="panel-subtle" style={{ borderTop: '3px solid var(--accent)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <h4 className="display" style={{ fontSize: '1.02rem', fontWeight: 700 }}>{item.optionAName}</h4>
              <span className="tag">Option A</span>
            </div>
            <div>
              <div className="mono" style={{ fontSize: '0.67rem', textTransform: 'uppercase', color: 'var(--ok)', marginBottom: '4px' }}>
                Why to pick it
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                {item.whyUseA.map((pt) => (
                  <li key={pt} style={{ display: 'flex', gap: '7px', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--ok)', marginTop: '3px', flexShrink: 0 }} />
                    <span>{renderInlineCode(pt)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mono" style={{ fontSize: '0.67rem', textTransform: 'uppercase', color: 'var(--bad)', marginBottom: '4px' }}>
                Specific reasons NOT to rely on it alone
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                {item.whySkipA.map((pt) => (
                  <li key={pt} style={{ display: 'flex', gap: '7px', alignItems: 'flex-start' }}>
                    <XCircle size={14} style={{ color: 'var(--bad)', marginTop: '3px', flexShrink: 0 }} />
                    <span>{renderInlineCode(pt)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <article className="panel-subtle" style={{ borderTop: '3px solid var(--accent-secondary)', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <h4 className="display" style={{ fontSize: '1.02rem', fontWeight: 700 }}>{item.optionBName}</h4>
              <span className="tag">Option B</span>
            </div>
            <div>
              <div className="mono" style={{ fontSize: '0.67rem', textTransform: 'uppercase', color: 'var(--ok)', marginBottom: '4px' }}>
                Why to pick it
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                {item.whyUseB.map((pt) => (
                  <li key={pt} style={{ display: 'flex', gap: '7px', alignItems: 'flex-start' }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--ok)', marginTop: '3px', flexShrink: 0 }} />
                    <span>{renderInlineCode(pt)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="mono" style={{ fontSize: '0.67rem', textTransform: 'uppercase', color: 'var(--bad)', marginBottom: '4px' }}>
                Specific reasons NOT to pick it prematurely
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
                {item.whySkipB.map((pt) => (
                  <li key={pt} style={{ display: 'flex', gap: '7px', alignItems: 'flex-start' }}>
                    <XCircle size={14} style={{ color: 'var(--bad)', marginTop: '3px', flexShrink: 0 }} />
                    <span>{renderInlineCode(pt)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>

        {/* Comparison Table */}
        <div className="directory-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Dimension</th>
                <th>{item.optionAName}</th>
                <th>{item.optionBName}</th>
              </tr>
            </thead>
            <tbody>
              {item.rows.map((r) => (
                <tr key={r.dimension}>
                  <td><strong>{r.dimension}</strong></td>
                  <td>{r.optionA}</td>
                  <td>{r.optionB}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bonus + Practical Founder Rule */}
        <div className="bento-card-dark" style={{ padding: '16px 18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div className="mono" style={{ fontSize: '0.68rem', textTransform: 'uppercase', color: 'var(--accent)' }}>
            Practical Founder Decision Rule
          </div>
          <p style={{ fontSize: '0.86rem', color: 'var(--spot-ink)', lineHeight: 1.55 }}>{renderInlineCode(item.founderRule)}</p>
          {item.bonusOption && (
            <p style={{ fontSize: '0.78rem', color: 'var(--spot-muted)', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '8px' }}>
              <strong style={{ color: 'var(--accent-secondary)' }}>{item.bonusOption.name}:</strong> {renderInlineCode(item.bonusOption.whenToUse)}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
