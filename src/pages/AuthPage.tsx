import { useEffect, useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import type { DemoUser } from '../types/atlas';
import { FOUNDER_LESSONS, FOUNDER_PILLARS } from '../data/founderCurriculum';
import { navigate } from '../lib/router';
import { BrandMark } from '../components/BrandMark';

interface AuthPageProps {
  initialMode: 'login' | 'signup';
  initialTrack?: string;
  gateMessage?: string;
  onAuthenticated: (user: DemoUser) => void;
}

export function AuthPage({ initialMode, initialTrack, gateMessage, onAuthenticated }: AuthPageProps) {
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('builder@foundersdesk.demo');
  const [password, setPassword] = useState('demo1234');
  const [track, setTrack] = useState(initialTrack ?? 'Beginner (Class 10–12 / College)');
  const [error, setError] = useState('');

  useEffect(() => {
    setMode(initialMode);
    setError('');
  }, [initialMode]);

  useEffect(() => {
    if (initialTrack) setTrack(initialTrack);
  }, [initialTrack]);

  const finishAuth = (user: DemoUser) => {
    onAuthenticated(user);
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
      track: initialTrack ?? 'Idea Ready → Launch & Team',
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
            Turn an idea into a company.
          </h1>
          <p style={{ fontSize: '0.94rem', color: 'var(--rail-muted)', lineHeight: 1.6 }}>
            Log in to unlock the 5 business-first learning pillars, your Idea Canvas &amp; Jira-style Daily Standup, the Cohort waitlist, and the Teams &amp; Projects board (₹0/equity, rev share, or paid payout).
          </p>

          <div className="auth-stat-grid">
            {[
              [`${FOUNDER_PILLARS.length}`, 'Focused Business & AI Pillars'],
              [`${FOUNDER_LESSONS.length}`, 'Basics + Essential Advanced'],
              ['Daily', 'Jira-Style Idea Standup Log'],
              ['3-Phase', 'Co-Founder & Team Tests'],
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

          {gateMessage && (
            <div className="panel-subtle" style={{ borderLeft: '4px solid var(--accent)', fontSize: '0.82rem', color: 'var(--ink-secondary)' }} role="status">
              {gateMessage}
            </div>
          )}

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
                  <option>Beginner (Class 10–12 / College)</option>
                  <option>Product / D2C / Food / Beauty Brand</option>
                  <option>Know Tech → Learn Business &amp; Growth</option>
                  <option>Idea Ready → Standup &amp; Recruit Team</option>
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
