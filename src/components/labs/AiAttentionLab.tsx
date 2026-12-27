import { useState } from 'react';
import { DonutChart } from './ChartPrimitives';

const TOKENS = ['The', 'founder', 'shipped', 'a', 'fast', 'app', 'because', 'it', 'solved', 'pain'];

const ATTENTION: Record<number, number[]> = {
  0: [0.22, 0.52, 0.08, 0.04, 0.04, 0.04, 0.02, 0.02, 0.01, 0.01],
  1: [0.12, 0.25, 0.34, 0.02, 0.03, 0.14, 0.03, 0.02, 0.03, 0.02],
  2: [0.03, 0.35, 0.14, 0.02, 0.08, 0.28, 0.03, 0.02, 0.03, 0.02],
  3: [0.04, 0.04, 0.08, 0.15, 0.24, 0.38, 0.02, 0.02, 0.02, 0.01],
  4: [0.02, 0.04, 0.10, 0.05, 0.20, 0.50, 0.02, 0.02, 0.03, 0.02],
  5: [0.02, 0.12, 0.22, 0.04, 0.16, 0.20, 0.03, 0.12, 0.05, 0.04],
  6: [0.02, 0.08, 0.22, 0.01, 0.02, 0.10, 0.12, 0.13, 0.18, 0.12],
  7: [0.01, 0.06, 0.08, 0.01, 0.08, 0.56, 0.04, 0.04, 0.08, 0.04],
  8: [0.01, 0.07, 0.06, 0.01, 0.02, 0.14, 0.06, 0.24, 0.12, 0.27],
  9: [0.01, 0.12, 0.04, 0.01, 0.02, 0.18, 0.05, 0.08, 0.34, 0.15],
};

export function AiAttentionLab() {
  const [selectedToken, setSelectedToken] = useState(7); // "it" -> "app"
  const [topK, setTopK] = useState(5);
  const weights = ATTENTION[selectedToken] ?? ATTENTION[0];

  const embedMs = 45;
  const searchMs = 18 + topK * 4;
  const rerankMs = 60 + topK * 14;
  const llmMs = 420 + topK * 85;
  const totalMs = embedMs + searchMs + rerankMs + llmMs;

  return (
    <section className="viz-root" aria-label="AI Hierarchy, Self-Attention and RAG Cost Lab">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">AI ⊃ ML ⊃ DL ⊃ NLP, Self-Attention & RAG Pipeline</h3>
          <p className="viz-sub">Click any token (try "it") to inspect illustrative attention weights and tune RAG Top-K latency.</p>
        </div>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Nested AI Spectrum */}
        <div className="panel-subtle">
          <div className="mono" style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '8px' }}>
            How the Entire AI Spectrum Nests
          </div>
          <div style={{ border: '1px solid var(--border-strong)', borderRadius: '8px', padding: '12px', background: 'var(--bg-canvas)' }}>
            <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 600 }}>AI</span> <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>(Rules, Search, Planning)</span>
            <div style={{ border: '1px solid var(--viz-2)', borderRadius: '6px', padding: '10px', marginTop: '8px', background: 'var(--bg-surface)' }}>
              <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--viz-2)' }}>Machine Learning</span> <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>(Regression, Trees/XGBoost, Clustering, RL)</span>
              <div style={{ border: '1px solid var(--viz-3)', borderRadius: '6px', padding: '10px', marginTop: '8px', background: 'var(--bg-subtle)' }}>
                <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--viz-3)' }}>Deep Learning</span> <span style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>(Neural Nets, Backprop, CNNs, Tensors)</span>
                <div style={{ border: '1px solid var(--accent)', borderRadius: '6px', padding: '10px', marginTop: '8px', background: 'var(--accent-soft)' }}>
                  <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 600, color: 'var(--accent)' }}>NLP / Transformers → GenAI & Agentic Workflows</span>{' '}
                  <span style={{ fontSize: '0.74rem', color: 'var(--ink-secondary)' }}>(Tokens, Attention, LLMs, RAG, Tool Calls, Evals)</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="split-2">
          <div>
            <h4 className="panel-title" style={{ marginBottom: '8px' }}>Interactive Self-Attention ("Click a Token")</h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--ink-muted)', marginBottom: '12px' }}>
              Notice clicking <strong>"it"</strong> allocates ~56% weight to <strong>"app"</strong> — resolving meaning from context dynamically.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
              {TOKENS.map((tok, i) => {
                const isSrc = i === selectedToken;
                const w = weights[i] ?? 0;
                return (
                  <button
                    key={`${tok}-${i}`}
                    type="button"
                    onClick={() => setSelectedToken(i)}
                    style={{
                      padding: '8px 11px',
                      borderRadius: '6px',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.85rem',
                      fontWeight: isSrc || w > 0.25 ? 600 : 400,
                      border: `1.5px solid ${isSrc ? 'var(--ink-primary)' : w > 0.2 ? 'var(--accent)' : 'var(--border-hairline)'}`,
                      background: isSrc
                        ? 'var(--ink-primary)'
                        : `rgba(184, 59, 20, ${Math.min(0.45, w * 0.85)})`,
                      color: isSrc ? 'var(--bg-canvas)' : 'var(--ink-primary)',
                      transition: 'transform 150ms cubic-bezier(0.32,0.72,0,1)',
                    }}
                  >
                    {tok}
                    {!isSrc && (
                      <span style={{ display: 'block', fontSize: '0.62rem', opacity: 0.78 }} className="tabular">
                        {(w * 100).toFixed(0)}%
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <p className="panel-subtle mono" style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
              softmax((Q · Kᵀ) / √dₖ) × V — illustrative attention head for coreference.
            </p>
          </div>

          <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h4 className="panel-title">RAG Request Latency Breakdown (Pie Chart)</h4>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.82rem' }}>
              <span className="mono tabular">Retrieved Chunks (Top-K): <strong>{topK}</strong></span>
              <input type="range" className="range" min={1} max={15} step={1} value={topK} onChange={(e) => setTopK(Number(e.target.value))} />
            </label>
            <DonutChart
              centerValue={`${totalMs}ms`}
              centerLabel="est. total"
              slices={[
                { label: 'Query Embedding', value: embedMs, color: 'var(--viz-2)', detail: `${embedMs} ms` },
                { label: 'Hybrid Search (BM25+Vec)', value: searchMs, color: 'var(--viz-4)', detail: `${searchMs} ms` },
                { label: 'Cross-Encoder Rerank', value: rerankMs, color: 'var(--viz-3)', detail: `${rerankMs} ms` },
                { label: 'LLM Token Generation', value: llmMs, color: 'var(--viz-1)', detail: `${llmMs} ms` },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
