import { useState } from 'react';
import { Check, CheckCircle2, Copy, ExternalLink } from 'lucide-react';
import { COMPLIANCE_CHECKS, LEGACY_RESOURCES, TIMEZONE_SLOTS } from '../data/foundersLegacy';
import { loadComplianceChecks, saveComplianceChecks } from '../lib/storage';

export function ResourcesPage() {
  const [checked, setChecked] = useState<string[]>(() => loadComplianceChecks().value);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveComplianceChecks(next);
      return next;
    });
  };

  const copyText = async (id: string, text: string) => {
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
        <p className="eyebrow">Integrated from foundersdesk-web · Free Toolkit</p>
        <h1 className="display" style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
          Creator Briefs, Compliance &amp; Posting Windows
        </h1>
        <p style={{ color: 'var(--ink-muted)', marginTop: '4px', fontSize: '0.9rem' }}>
          Copy-ready post/reel specs, audio loudness standard (-14 LUFS), royalty-free video sources, and persistent pre-publish compliance checks.
        </p>
      </header>

      <section className="split-2">
        {LEGACY_RESOURCES.map((r) => (
          <article key={r.id} className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              <span className="tag">{r.cat}</span>
              <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>{r.badge}</span>
            </header>
            <h2 className="display" style={{ fontSize: '1.08rem', fontWeight: 700 }}>{r.title}</h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>{r.desc}</p>
            {r.body && (
              <>
                <pre className="code-block" style={{ fontSize: '0.74rem', whiteSpace: 'pre-wrap' }}>{r.body}</pre>
                <button type="button" className="btn btn-secondary btn-sm" style={{ width: 'fit-content' }} onClick={() => copyText(r.id, r.body!)}>
                  {copiedId === r.id ? <Check size={13} /> : <Copy size={13} />}
                  {copiedId === r.id ? 'Copied' : 'Copy Template'}
                </button>
              </>
            )}
            {r.url && (
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm" style={{ width: 'fit-content', marginTop: 'auto' }}>
                Open Source <ExternalLink size={13} />
              </a>
            )}
          </article>
        ))}
      </section>

      <section className="split-2">
        <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h2 className="panel-title">Instagram 2026 Compliance Checklist ({checked.length}/{COMPLIANCE_CHECKS.length})</h2>
          {COMPLIANCE_CHECKS.map((item) => {
            const on = checked.includes(item.id);
            return (
              <button key={item.id} type="button" onClick={() => toggle(item.id)} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', textAlign: 'left', padding: '8px 10px', borderRadius: '8px', background: on ? 'var(--ok-soft)' : 'var(--bg-subtle)', fontSize: '0.82rem' }}>
                <CheckCircle2 size={16} style={{ color: on ? 'var(--ok)' : 'var(--border-strong)', flexShrink: 0, marginTop: '2px' }} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </article>

        <article className="bento-card">
          <h2 className="panel-title" style={{ marginBottom: '12px' }}>Global Publishing Windows</h2>
          <div className="directory-table-wrap">
            <table className="data-table" style={{ fontSize: '0.8rem' }}>
              <thead>
                <tr><th>Timezone</th><th>Feed</th><th>X Post</th><th>Reel</th></tr>
              </thead>
              <tbody>
                {TIMEZONE_SLOTS.map((s) => (
                  <tr key={s.zone}>
                    <td><strong>{s.zone}</strong></td>
                    <td className="mono tabular" style={{ whiteSpace: 'nowrap' }}>{s.feed}</td>
                    <td className="mono tabular" style={{ whiteSpace: 'nowrap' }}>{s.xPost}</td>
                    <td className="mono tabular" style={{ whiteSpace: 'nowrap' }}>{s.reel}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </main>
  );
}
