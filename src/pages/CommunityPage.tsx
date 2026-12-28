import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Users } from 'lucide-react';
import { appendWaitlist, loadWaitlist } from '../lib/storage';
import { navigate } from '../lib/router';

/** Set to a free form endpoint (e.g. Formspree / Web3Forms) for live email delivery. Empty = local browser demo only. */
const WAITLIST_ENDPOINT = '';

export function CommunityPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState('Building an E-commerce / D2C / Food Brand');
  const [goal, setGoal] = useState('');
  const [error, setError] = useState('');
  const [savedCount, setSavedCount] = useState(() => loadWaitlist().value.length);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setError('Please enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return setError('Please enter a valid email address.');
    }
    setError('');
    const result = appendWaitlist({
      name: name.trim(),
      email: email.trim(),
      focus,
      goal: goal.trim(),
      createdAt: new Date().toISOString(),
    });
    if (!result.ok) {
      return setError('Could not save locally (browser storage disabled).');
    }
    setSavedCount(result.entries.length);
    setSubmitted(true);
    setName('');
    setEmail('');
    setGoal('');
  };

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <header style={{ maxWidth: '66ch' }}>
        <p className="eyebrow">Community · Founding Cohort</p>
        <h1 className="display" style={{ fontSize: 'clamp(1.85rem, 3vw, 2.45rem)', fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.025em' }}>
          Build alongside people who actually ship.
        </h1>
        <p style={{ color: 'var(--ink-secondary)', marginTop: '10px', lineHeight: 1.6 }}>
          Free playbooks help you start; a focused cohort of like-minded founders keeps you moving when motivation drops. No fake member counts — Cohort 01 is currently in waitlist stage.
        </p>
      </header>

      <section className="split-3">
        <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span className="tag mono" style={{ width: 'fit-content' }}>Room 01</span>
          <h2 className="display" style={{ fontSize: '1.12rem', fontWeight: 700 }}>Beginners (Class 10–12+)</h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
            For students and first-timers learning business basics, speaking to customers, and launching tiny first pilots.
          </p>
        </article>
        <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span className="tag tag-accent mono" style={{ width: 'fit-content' }}>Room 02</span>
          <h2 className="display" style={{ fontSize: '1.12rem', fontWeight: 700 }}>Active Builders</h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
            Weekly standup reviews, customer education feedback, pricing teardowns, and marketing experiments for D2C, food, beauty, and service brands.
          </p>
        </article>
        <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span className="tag tag-warn mono" style={{ width: 'fit-content' }}>Room 03</span>
          <h2 className="display" style={{ fontSize: '1.12rem', fontWeight: 700 }}>Co-Founders &amp; Hiring</h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>
            Connect directly with people looking for equity partners, rev-share collaborators, or milestone tech teams.
          </p>
          <button type="button" className="btn btn-secondary btn-sm" style={{ width: 'fit-content', marginTop: 'auto' }} onClick={() => navigate({ view: 'teams' })}>
            <Users size={14} /> Open Teams &amp; Projects <ArrowRight size={13} />
          </button>
        </article>
      </section>

      <section className="bento-card" style={{ maxWidth: '660px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
        <div>
          <h2 className="display" style={{ fontSize: '1.35rem', fontWeight: 700 }}>Join Founding Cohort 01 Waitlist</h2>
          <p style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
            {WAITLIST_ENDPOINT
              ? 'Waitlist endpoint configured.'
              : `No live email backend connected yet — entries save only on this browser (${savedCount} saved locally).`}
          </p>
        </div>

        {submitted && (
          <div className="panel-subtle" style={{ borderLeft: '4px solid var(--ok)', display: 'flex', alignItems: 'center', gap: '10px' }} role="status">
            <CheckCircle2 size={18} style={{ color: 'var(--ok)', flexShrink: 0 }} />
            <span style={{ fontSize: '0.85rem' }}>
              Saved locally on this browser — live form delivery is not connected yet.
            </span>
          </div>
        )}

        {error && (
          <div className="panel-subtle" style={{ borderLeft: '4px solid var(--bad)', fontSize: '0.84rem', color: 'var(--bad)' }} role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }} noValidate>
          <div className="split-2" style={{ gap: '12px' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>Your Name</span>
              <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Aarav Mehta" />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>Email Address</span>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@domain.com" />
            </label>
          </div>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
            <span>What are you working on?</span>
            <select className="select" value={focus} onChange={(e) => setFocus(e.target.value)}>
              <option>Building an E-commerce / D2C / Food Brand</option>
              <option>Beauty, Consumer or Hardware Product</option>
              <option>Agency, Service or Local Business</option>
              <option>SaaS / Digital Startup (Looking for Partners)</option>
              <option>Class 10–12 / College Student Exploring</option>
              <option>Mentor / Course Collaborator</option>
            </select>
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
            <span>Which skill gap hurts most right now? (Optional)</span>
            <textarea className="textarea" rows={3} value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="e.g., closing first 10 buyers, pricing, finding a technical partner on zero budget..." />
          </label>
          <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
            Save Interest (Local Demo)
          </button>
        </form>
      </section>
    </main>
  );
}
