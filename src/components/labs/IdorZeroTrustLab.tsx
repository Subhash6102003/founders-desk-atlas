import { useState } from 'react';
import { ShieldAlert, ShieldCheck } from 'lucide-react';

export function IdorZeroTrustLab() {
  const [invoiceId, setInvoiceId] = useState<'1001' | '1002'>('1002');
  const [enforceOwnership, setEnforceOwnership] = useState(false);
  const [securityModel, setSecurityModel] = useState<'perimeter' | 'zerotrust'>('perimeter');

  const isOwn = invoiceId === '1001';
  const leaked = !isOwn && !enforceOwnership;

  return (
    <section className="viz-root" aria-label="IDOR Ownership and Zero Trust Lab">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">IDOR API Sandbox &amp; Zero Trust Simulator (OWASP 2025)</h3>
          <p className="viz-sub">Logged in as Student A (`user_id: 42`). Change the requested invoice ID and toggle server ownership verification.</p>
        </div>
      </div>

      <div className="viz-body split-2">
        <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' }}>
            <span className="mono" style={{ fontSize: '0.78rem' }}>GET /api/invoices/</span>
            <button type="button" className="chip" aria-pressed={invoiceId === '1001'} onClick={() => setInvoiceId('1001')}>1001 (Mine)</button>
            <button type="button" className="chip" aria-pressed={invoiceId === '1002'} onClick={() => setInvoiceId('1002')}>1002 (Other User!)</button>
            <button type="button" className={`btn btn-sm ${enforceOwnership ? 'btn-accent' : 'btn-secondary'}`} onClick={() => setEnforceOwnership((v) => !v)}>
              {enforceOwnership ? <ShieldCheck size={13} /> : <ShieldAlert size={13} />}
              {enforceOwnership ? 'Check ON' : 'Insecure'}
            </button>
          </div>
          <pre className="code-block" style={{ borderLeft: `4px solid ${leaked ? 'var(--bad)' : 'var(--ok)'}` }}>
            {leaked
              ? `HTTP 200 OK  <-- BREACH (IDOR)!\n{ "invoice": 1002, "owner": "user_99",\n  "email": "victim@company.in", "paid": 49000 }`
              : isOwn
              ? `HTTP 200 OK\n{ "invoice": 1001, "owner": "user_42",\n  "plan": "Cohort 01", "paid": 1999 }`
              : `HTTP 403 Forbidden\n{ "error": "Object ownership check failed:\n  WHERE id = $1 AND user_id = $2" }`}
          </pre>
        </div>

        <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <strong className="panel-title">Stolen Employee Account Blast Radius</strong>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button type="button" className="chip" aria-pressed={securityModel === 'perimeter'} onClick={() => setSecurityModel('perimeter')}>Castle Perimeter</button>
              <button type="button" className="chip" aria-pressed={securityModel === 'zerotrust'} onClick={() => setSecurityModel('zerotrust')}>Zero Trust</button>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px', fontSize: '0.78rem' }}>
            {[
              ['Internal Docs', securityModel === 'perimeter' ? 'EXPOSED' : 'MFA + Device'],
              ['Billing DB', securityModel === 'perimeter' ? 'EXPOSED' : 'BLOCKED'],
              ['Prod K8s Admin', securityModel === 'perimeter' ? 'EXPOSED' : 'BLOCKED'],
            ].map(([sys, state]) => (
              <div key={sys} style={{ padding: '10px', borderRadius: '8px', border: `1px solid ${state === 'EXPOSED' ? 'var(--bad)' : 'var(--ok)'}`, background: state === 'EXPOSED' ? 'var(--bad-soft)' : 'var(--ok-soft)', textAlign: 'center' }}>
                <strong style={{ display: 'block', marginBottom: '2px' }}>{sys}</strong>
                <span className="mono" style={{ fontSize: '0.68rem', color: state === 'EXPOSED' ? 'var(--bad)' : 'var(--ok)' }}>{state}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
            NIST Zero Trust never trusts network location alone — verify identity, device posture, and least-privilege scope per request.
          </p>
        </div>
      </div>
    </section>
  );
}
