import { useState } from 'react';
import { ShieldCheck, ShieldAlert } from 'lucide-react';

const TLS_STEPS = [
  { step: '1. ClientHello', detail: 'Browser sends supported TLS 1.3 cipher suites, random nonce, and ephemeral X25519 key share.' },
  { step: '2. ServerHello + Cert', detail: 'Server responds with its key share, signed X.509 certificate, and Finished MAC — keys derived in 1-RTT!' },
  { step: '3. Verify & Derive', detail: 'Client checks CA chain + hostname match; both sides now hold matching symmetric AEAD session keys (AES-GCM / ChaCha20).' },
  { step: '4. Encrypted Stream', detail: 'HTTP requests, cookies, and payloads flow encrypted + authenticated with Forward Secrecy (ephemeral keys discarded).' },
];

export function SecurityAuthLab() {
  const [attack, setAttack] = useState<'sqli' | 'xss'>('sqli');
  const [defended, setDefended] = useState(false);
  const [tlsStep, setTlsStep] = useState(0);

  return (
    <section className="viz-root" aria-label="Security Attack-Defense and TLS Lab">
      <div className="viz-header">
        <div>
          <h3 className="viz-title">OWASP Attack ↔ Defense & TLS 1.3 Handshake</h3>
          <p className="viz-sub">Toggle vulnerable vs. parameterized code to see why mixing data and instructions breaks trust boundaries.</p>
        </div>
        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          <button type="button" className="chip" aria-pressed={attack === 'sqli'} onClick={() => setAttack('sqli')}>SQL Injection</button>
          <button type="button" className="chip" aria-pressed={attack === 'xss'} onClick={() => setAttack('xss')}>XSS</button>
          <button type="button" className={`btn btn-sm ${defended ? 'btn-primary' : 'btn-secondary'}`} onClick={() => setDefended((v) => !v)}>
            {defended ? <ShieldCheck size={14} /> : <ShieldAlert size={14} />}
            {defended ? 'Defense ON' : 'Vulnerable'}
          </button>
        </div>
      </div>

      <div className="viz-body split-2">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="mono" style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
            Attacker Input: <code>{attack === 'sqli' ? `' OR '1'='1` : `<img src=x onerror="stealCookie()">`}</code>
          </div>
          <pre className="code-block" style={{ borderLeft: `3px solid ${defended ? 'var(--ok)' : 'var(--bad)'}` }}>
            {attack === 'sqli'
              ? defended
                ? `// SAFE: Parameterized query binds data separately\nconst user = await db.query(\n  "SELECT id, role FROM users WHERE email = $1",\n  [userInput] // treated STRICTLY as literal text\n);`
                : `// VULNERABLE: String concatenation merges SQL + input\nconst sql = "SELECT id, role FROM users WHERE email = '" \n  + "' OR '1'='1" + "'"; // returns ALL rows & bypasses login!`
              : defended
              ? `// SAFE: Text node escaping + strict CSP + HttpOnly cookie\nreturn <p>{userComment}</p>; // React escapes HTML entities\n// Header: Content-Security-Policy: script-src 'self'`
              : `// VULNERABLE: Raw HTML injection executes attacker JS\nel.innerHTML = userComment;\n// Runs attacker script on every visitor's browser!`}
          </pre>
          <p className={`tag ${defended ? 'tag-ok' : 'tag-bad'}`} style={{ width: 'fit-content' }}>
            {defended
              ? 'Result: Payload neutralized — treated strictly as inert data.'
              : attack === 'sqli'
              ? 'Result: Auth bypassed! Full user table exposed.'
              : 'Result: Arbitrary JS executed inside victim session!'}
          </p>
        </div>

        <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <h4 className="panel-title">TLS 1.3 Handshake (1-RTT Key Exchange)</h4>
          <ol style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {TLS_STEPS.map((s, idx) => (
              <li key={s.step}>
                <button
                  type="button"
                  onClick={() => setTlsStep(idx)}
                  className={`school-nav-item ${tlsStep === idx ? 'active' : ''}`}
                  style={{ border: '1px solid var(--border-hairline)', flexDirection: 'column', alignItems: 'flex-start', padding: '8px 10px' }}
                >
                  <strong className="mono" style={{ fontSize: '0.8rem' }}>{s.step}</strong>
                  {tlsStep === idx && (
                    <span style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)', marginTop: '3px', fontWeight: 400 }}>
                      {s.detail}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
