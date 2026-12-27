import { useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { PROMPT_CATEGORIES, PROMPT_RECIPES } from '../data';
import type { PreviewKind, PromptCategory, PromptRecipe } from '../types/atlas';
import { navigate } from '../lib/router';

interface PromptsPageProps {
  category: PromptCategory | 'All';
}

function renderLivePreview(kind: PreviewKind) {
  switch (kind) {
    case 'command-bar':
      return (
        <div style={{ border: '1px solid var(--border-strong)', borderRadius: '6px', background: 'var(--bg-surface)', padding: '10px', fontFamily: 'var(--font-mono)', fontSize: '0.74rem' }}>
          <div style={{ borderBottom: '1px solid var(--border-hairline)', paddingBottom: '6px', color: 'var(--ink-muted)' }}>⌘K  Search Kubernetes, RAID, Linked List…</div>
          <div style={{ paddingTop: '6px', display: 'flex', justifyContent: 'space-between', color: 'var(--accent)', fontWeight: 600 }}>
            <span>→ Kubernetes Cluster Lab</span><span>Lab</span>
          </div>
          <div style={{ paddingTop: '4px', display: 'flex', justifyContent: 'space-between', color: 'var(--ink-secondary)' }}>
            <span>   RAID Log &amp; Critical Path</span><span>Node</span>
          </div>
        </div>
      );
    case 'pricing-split':
      return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.75rem' }}>
          <div style={{ border: '1px solid var(--border-hairline)', borderRadius: '5px', padding: '8px', background: 'var(--bg-surface)' }}>
            <strong>Open Atlas</strong>
            <div className="mono tabular" style={{ fontSize: '1rem', fontWeight: 600, marginTop: '2px' }}>$0</div>
            <div style={{ color: 'var(--ink-muted)' }}>Map &amp; Core Labs</div>
          </div>
          <div style={{ border: '1.5px solid var(--accent)', borderRadius: '5px', padding: '8px', background: 'var(--accent-soft)' }}>
            <strong>Builder Cohort</strong>
            <div className="mono tabular" style={{ fontSize: '1rem', fontWeight: 600, marginTop: '2px' }}>$19/mo</div>
            <div style={{ color: 'var(--ink-secondary)' }}>Community &amp; Video</div>
          </div>
        </div>
      );
    case 'kpi-strip':
      return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', border: '1px solid var(--border-hairline)', borderRadius: '5px', background: 'var(--bg-surface)' }}>
          {[['QPS', '14.2k'], ['p95', '42 ms'], ['Cache', '94%']].map(([k, v], i) => (
            <div key={k} style={{ padding: '8px', borderRight: i < 2 ? '1px solid var(--border-hairline)' : 0 }}>
              <div className="mono" style={{ fontSize: '0.62rem', color: 'var(--ink-muted)' }}>{k}</div>
              <div className="mono tabular" style={{ fontSize: '0.95rem', fontWeight: 600 }}>{v}</div>
            </div>
          ))}
        </div>
      );
    case 'skeleton-state':
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', padding: '8px', border: '1px solid var(--border-hairline)', borderRadius: '5px', background: 'var(--bg-surface)' }}>
          <div className="skeleton" style={{ height: '10px', width: '58%' }} />
          <div className="skeleton" style={{ height: '8px', width: '88%' }} />
          <div className="skeleton" style={{ height: '8px', width: '72%' }} />
        </div>
      );
    case 'mobile-card':
      return (
        <div style={{ maxWidth: '170px', margin: '0 auto', border: '1.5px solid var(--ink-primary)', borderRadius: '10px', padding: '8px', background: 'var(--bg-surface)', fontSize: '0.72rem' }}>
          <div className="mono" style={{ fontSize: '0.6rem', color: 'var(--ink-muted)' }}>Kotlin · Compose M3</div>
          <strong style={{ display: 'block', marginTop: '2px' }}>Daily Streak</strong>
          <div className="mono tabular" style={{ fontSize: '1.2rem', color: 'var(--accent)', fontWeight: 600 }}>21 days</div>
        </div>
      );
    case 'progress-ring':
      return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center' }}>
          <svg width="56" height="56" viewBox="0 0 56 56">
            <circle cx="28" cy="28" r="22" fill="none" stroke="var(--bg-inset)" strokeWidth="6" />
            <circle cx="28" cy="28" r="22" fill="none" stroke="var(--accent)" strokeWidth="6" strokeDasharray="102 138" transform="rotate(-90 28 28)" />
            <text x="28" y="32" textAnchor="middle" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600" fill="var(--ink-primary)">74%</text>
          </svg>
          <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-secondary)' }}>Offline-synced<br />Flutter / SwiftUI</span>
        </div>
      );
    case 'desktop-shell':
      return (
        <div style={{ border: '1px solid var(--border-strong)', borderRadius: '6px', background: 'var(--bg-surface)', overflow: 'hidden', fontSize: '0.7rem' }}>
          <div style={{ display: 'flex', gap: '5px', padding: '5px 8px', background: 'var(--bg-inset)' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '99px', background: 'var(--accent)' }} />
            <span style={{ width: '7px', height: '7px', borderRadius: '99px', background: 'var(--border-strong)' }} />
            <span className="mono" style={{ marginLeft: '6px', fontSize: '0.62rem' }}>vault.app · Tauri (~5 MB)</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '64px 1fr', height: '42px' }}>
            <div style={{ borderRight: '1px solid var(--border-hairline)', background: 'var(--bg-subtle)' }} />
            <div style={{ padding: '6px 8px', fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--ink-secondary)' }}># Local IPC OK</div>
          </div>
        </div>
      );
    case 'architecture-flow':
      return (
        <div className="mono" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '4px', fontSize: '0.66rem', padding: '12px 8px', border: '1px solid var(--border-hairline)', borderRadius: '5px', background: 'var(--bg-surface)' }}>
          <span className="tag">Ingress</span><span>→</span><span className="tag">Service</span><span>→</span><span className="tag tag-accent">Pods (3–12)</span>
        </div>
      );
    case 'memory-blocks':
      return (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px', fontFamily: 'var(--font-mono)', fontSize: '0.66rem' }}>
          {['0x00:14', '0x04:28', '0x08:42', '0x0C:56'].map((slot, i) => (
            <div key={slot} style={{ padding: '6px 4px', textAlign: 'center', border: `1px solid ${i === 2 ? 'var(--accent)' : 'var(--border-hairline)'}`, background: i === 2 ? 'var(--accent-soft)' : 'var(--bg-surface)', borderRadius: '3px' }}>
              {slot}
            </div>
          ))}
        </div>
      );
    case 'data-table':
      return (
        <div style={{ border: '1px solid var(--border-hairline)', borderRadius: '5px', background: 'var(--bg-surface)', padding: '8px', fontSize: '0.72rem', fontFamily: 'var(--font-mono)' }}>
          <div>1. Trigger: Shipped public API</div>
          <div>2. Pain: 6-week onboarding lag</div>
          <div style={{ color: 'var(--accent)' }}>3. Ask: Worth a 2-min look?</div>
        </div>
      );
    case 'reel-hook':
      return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', fontSize: '0.7rem' }}>
          <div style={{ border: '1px solid var(--bad)', background: 'var(--bad-soft)', borderRadius: '5px', padding: '8px' }}>
            <div className="mono" style={{ fontSize: '0.62rem', color: 'var(--bad)' }}>0–3s BAD</div>
            “Hey guys welcome back…”
          </div>
          <div style={{ border: '1px solid var(--ok)', background: 'var(--ok-soft)', borderRadius: '5px', padding: '8px' }}>
            <div className="mono" style={{ fontSize: '0.62rem', color: 'var(--ok)' }}>0–3s HOOK</div>
            “Big-O lied about linked lists.”
          </div>
        </div>
      );
    case 'raid-mini':
      return (
        <div style={{ border: '1px solid var(--border-hairline)', borderRadius: '5px', background: 'var(--bg-surface)', padding: '8px', fontSize: '0.7rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>R: KYC delay &gt;10d</span><span className="tag tag-bad">High</span></div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>D: ToS before billing</span><span className="tag tag-warn">Gate</span></div>
        </div>
      );
  }
}

function PromptCard({ recipe }: { recipe: PromptRecipe }) {
  const [mode, setMode] = useState<'good' | 'bad'>('good');
  const [vars, setVars] = useState<Record<string, string>>(
    Object.fromEntries(recipe.variables.map((v) => [v.key, v.defaultValue]))
  );
  const [copied, setCopied] = useState(false);

  const compiled = recipe.template.replace(/\{\{(\w+)\}\}/g, (_, k: string) => vars[k] ?? k);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(compiled);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <article className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', flexWrap: 'wrap' }}>
        <div>
          <span className="tag" style={{ marginBottom: '6px' }}>{recipe.category}</span>
          <h3 className="serif" style={{ fontSize: '1.2rem' }}>{recipe.title}</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)', marginTop: '2px' }}>{recipe.summary}</p>
        </div>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button type="button" className="chip" aria-pressed={mode === 'good'} onClick={() => setMode('good')}>Engineered</button>
          <button type="button" className="chip" aria-pressed={mode === 'bad'} onClick={() => setMode('bad')}>Naive</button>
        </div>
      </header>

      <div className="panel-subtle" style={{ padding: '12px' }}>
        <div className="mono" style={{ fontSize: '0.66rem', textTransform: 'uppercase', color: 'var(--ink-muted)', marginBottom: '6px' }}>
          Rendered Outcome Preview
        </div>
        {renderLivePreview(recipe.previewKind)}
      </div>

      {mode === 'good' && recipe.variables.length > 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '8px' }}>
          {recipe.variables.map((v) => (
            <label key={v.key} style={{ display: 'flex', flexDirection: 'column', gap: '3px', fontSize: '0.72rem' }} className="mono">
              <span style={{ color: 'var(--ink-muted)' }}>{v.label}</span>
              <input
                type="text"
                className="input"
                value={vars[v.key] ?? ''}
                onChange={(e) => setVars((prev) => ({ ...prev, [v.key]: e.target.value }))}
                style={{ padding: '6px 8px', fontSize: '0.78rem' }}
              />
            </label>
          ))}
        </div>
      )}

      <div className={`prompt-box ${mode === 'bad' ? 'bad' : ''}`} style={{ fontSize: '0.76rem' }}>
        {mode === 'good' ? compiled : recipe.badPrompt}
      </div>

      {mode === 'good' && (
        <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>
          {recipe.annotations.map((a) => (
            <li key={a.clause}>
              <strong style={{ color: 'var(--ink-primary)' }}>{a.clause}:</strong> {a.reason}
            </li>
          ))}
        </ul>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', marginTop: 'auto', paddingTop: '6px', flexWrap: 'wrap' }}>
        <button type="button" className="btn btn-primary btn-sm" onClick={handleCopy}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Prompt Copied' : 'Copy Prompt'}
        </button>
        {recipe.relatedNodeId && (
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate({ view: 'atlas', nodeId: recipe.relatedNodeId! })}>
            Learn Basics <ArrowRight size={13} />
          </button>
        )}
      </div>
    </article>
  );
}

export function PromptsPage({ category }: PromptsPageProps) {
  const filtered = category === 'All' ? PROMPT_RECIPES : PROMPT_RECIPES.filter((r) => r.category === category);

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <header>
        <p className="eyebrow">Prompt-to-Outcome Studio</p>
        <h1 className="serif" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.4rem)', lineHeight: 1.12 }}>
          Want this layout, app, or effect? Copy the exact engineered prompt.
        </h1>
        <p style={{ color: 'var(--ink-secondary)', marginTop: '6px', maxWidth: '66ch', fontSize: '0.94rem' }}>
          Pair first-principles fundamentals with live customizable prompts — toggle between Naive vs. Engineered to see <em>why</em> each constraint eliminates AI slop.
        </p>
      </header>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
        {PROMPT_CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className="chip"
            aria-pressed={category === cat}
            onClick={() => navigate({ view: 'prompts', category: cat })}
          >
            {cat}
          </button>
        ))}
      </div>

      <section className="split-2">
        {filtered.map((recipe) => (
          <PromptCard key={recipe.id} recipe={recipe} />
        ))}
      </section>
    </main>
  );
}
