import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import type { DemoUser } from '../types/atlas';
import { ATLAS_COUNTS } from '../data';
import { WORKFLOWS } from '../data/workflows';
import { navigate } from '../lib/router';
import { BrandMark } from '../components/BrandMark';

interface AuthPageProps {
  initialMode: 'login' | 'signup';
  onAuthenticated: (user: DemoUser) => void;
}

export function AuthPage({ initialMode, onAuthenticated }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('builder@foundersdesk.demo');
  const [password, setPassword] = useState('demo1234');
  const [track, setTrack] = useState('Full Tech + Founder Stack');
  const [error, setError] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setError('');
  }, [initialMode]);

  const finishAuth = (user: DemoUser) => {
    onAuthenticated(user);
    navigate({ view: 'home' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && !name.trim()) return setError('Enter your name to personalize your demo workspace.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setError('Enter a valid email address.');
    if (password.trim().length < 4) return setError('Demo password must be at least 4 characters.');
    setError('');
    finishAuth({
      name: mode === 'signup' ? name.trim() : email.split('@')[0] || 'Demo Builder',
      email: email.trim(),
      track,
      loggedInAt: new Date().toISOString(),
    });
  };

  const handleInstantDemo = () => {
    finishAuth({
      name: 'Aarav (Demo)',
      email: 'demo@foundersdesk.in',
      track: 'SDE-1 + System Design + Founder',
      loggedInAt: new Date().toISOString(),
    });
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--bg-frame)',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
        padding: '16px',
        gap: '16px',
      }}
      className="auth-split"
    >
      {/* Left Obsidian Brand Showcase */}
      <aside
        style={{
          color: 'var(--rail-ink)',
          padding: '36px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: '24px',
          minWidth: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
          <button
            type="button"
            onClick={() => navigate({ view: 'landing' })}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', color: 'var(--rail-ink)' }}
          >
            <BrandMark size={30} />
            <span className="display" style={{ fontWeight: 700, fontSize: '1.12rem' }}>foundersdesk</span>
          </button>
          <button type="button" className="btn btn-ghost btn-sm" style={{ color: 'var(--rail-muted)' }} onClick={() => navigate({ view: 'landing' })}>
            <ArrowLeft size={14} /> Back to Landing
          </button>
        </div>

        <div style={{ maxWidth: '46ch', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <span className="delta-pill" style={{ width: 'fit-content' }}>Visual Operating School</span>
          <h1 className="display" style={{ fontSize: 'clamp(1.9rem, 3vw, 2.7rem)', fontWeight: 700, lineHeight: 1.08, letterSpacing: '-0.03em' }}>
            Learn every system from RAM byte to global scale.
          </h1>
          <p style={{ fontSize: '0.94rem', color: 'var(--rail-muted)', lineHeight: 1.6 }}>
            Log into the interactive workspace to trace live API/Cache/DB packets, run Java &amp; Python memory visualizations, practice <code>kubectl</code>, follow the 30-Day SDE-1 Sprint, and copy precision AI prompts.
          </p>

          <div className="auth-stat-grid">
            {[
              [`${WORKFLOWS.length}`, 'Animated End-to-End Workflows'],
              [`${ATLAS_COUNTS.labs}`, 'Interactive Labs & Simulators'],
              [`${ATLAS_COUNTS.nodes}`, 'Recursive DAG Nodes'],
              ['6', 'Minimalist Light & Dark Themes'],
            ].map(([val, lbl]) => (
              <div key={lbl} style={{ padding: '14px', borderRadius: '14px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
                <div className="display tabular" style={{ fontSize: '1.45rem', fontWeight: 700, color: 'var(--accent)' }}>{val}</div>
                <div style={{ fontSize: '0.76rem', color: 'var(--rail-muted)' }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.78rem', color: 'var(--rail-muted)' }}>
          <ShieldCheck size={16} style={{ color: 'var(--accent)', flexShrink: 0 }} />
          <span>Demo authentication only: sessions stay strictly in your browser’s <code>localStorage</code> with zero external password upload.</span>
        </div>
      </aside>

      {/* Right Clean Auth Form Card */}
      <main
        style={{
          background: 'var(--bg-canvas)',
          borderRadius: '26px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px 24px',
          minWidth: 0,
        }}
      >
        <div className="bento-card" style={{ width: '100%', maxWidth: '440px', padding: '32px', display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div className="tab-bar" role="tablist" style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr 1fr', marginBottom: 0 }}>
            <button type="button" role="tab" className="tab-btn" aria-selected={mode === 'login'} onClick={() => { setMode('login'); setError(''); window.history.replaceState(null, '', '#/auth/login'); }}>
              Log In
            </button>
            <button type="button" role="tab" className="tab-btn" aria-selected={mode === 'signup'} onClick={() => { setMode('signup'); setError(''); window.history.replaceState(null, '', '#/auth/signup'); }}>
              Sign Up
            </button>
          </div>

          <div>
            <h2 className="display" style={{ fontSize: '1.5rem', fontWeight: 700 }}>
              {mode === 'login' ? 'Welcome back, builder' : 'Create your demo account'}
            </h2>
            <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
              {mode === 'login'
                ? 'Sign in with any demo credentials or skip straight in below.'
                : 'Choose your learning track to launch straight into the Atlas.'}
            </p>
          </div>

          <button type="button" className="btn btn-accent" style={{ width: '100%' }} onClick={handleInstantDemo}>
            <Zap size={16} /> Continue Instantly as Demo Builder
          </button>

          <div className="mono" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.7rem', color: 'var(--ink-muted)' }}>
            <span style={{ flex: 1, height: '1px', background: 'var(--border-hairline)' }} />
            <span>OR {mode === 'login' ? 'DEMO CREDENTIALS' : 'REGISTER LOCALLY'}</span>
            <span style={{ flex: 1, height: '1px', background: 'var(--border-hairline)' }} />
          </div>

          {error && (
            <div className="panel-subtle" style={{ borderLeft: '4px solid var(--bad)', fontSize: '0.8rem', color: 'var(--bad)' }} role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} noValidate>
            {mode === 'signup' && (
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span>Full Name</span>
                <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Priya Sharma" />
              </label>
            )}
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>Email</span>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@foundersdesk.demo" />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>Password (demo only)</span>
              <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
            </label>
            {mode === 'signup' && (
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span>Primary Track</span>
                <select className="select" value={track} onChange={(e) => setTrack(e.target.value)}>
                  <option>Full Tech + Founder Stack</option>
                  <option>30-Day SDE-1 &amp; DSA Sprint</option>
                  <option>System Design, Docker &amp; K8s</option>
                  <option>AI, ML, DL, NLP &amp; RAG</option>
                  <option>Marketing, Sales &amp; Reels</option>
                </select>
              </label>
            )}

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '4px' }}>
              {mode === 'login' ? 'Log In & Open Workspace' : 'Create Demo Account & Enter'}
              <ArrowRight size={15} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
