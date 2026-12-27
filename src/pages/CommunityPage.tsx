import { useState, type FormEvent } from 'react';
import { CheckCircle2, ArrowRight } from 'lucide-react';
import { appendWaitlist, loadWaitlist } from '../lib/storage';
import { ATLAS_COUNTS } from '../data';
import { navigate } from '../lib/router';

/** Set to a free form endpoint (e.g. Formspree / Web3Forms) to receive real sign-ups. Empty = local browser demo only. */
const WAITLIST_ENDPOINT = '';

export function CommunityPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [focus, setFocus] = useState('Tech + Building a Product');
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
      return setError('Could not save locally (browser storage disabled). Try enabling local storage.');
    }
    setSavedCount(result.entries.length);
    setSubmitted(true);
    setName('');
    setEmail('');
    setGoal('');
  };

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      <header className="split-2" style={{ gap: '24px', alignItems: 'center' }}>
        <div>
          <p className="eyebrow">Founder’s Desk · School &amp; Community</p>
          <h1 className="serif" style={{ fontSize: 'clamp(2rem, 3.4vw, 2.8rem)', lineHeight: 1.1 }}>
            Free maps earn trust. Skin in the game finishes the climb.
          </h1>
          <p style={{ color: 'var(--ink-secondary)', marginTop: '14px', lineHeight: 1.65, maxWidth: '58ch' }}>
            YouTube is free — so most people bookmark it and quit on Day 3. Founder’s Desk keeps the visual Atlas, core labs, and roadmaps open so every student can explore, while paid Cohort memberships, video solutions, and creator-collaborated courses turn curiosity into shipped businesses.
          </p>
        </div>

        <figure className="editorial-frame">
          <img src="/images/builder-flywheel.jpg" alt="Architectural compounding flywheel engraving" width={1280} height={720} />
          <figcaption className="editorial-caption">
            <span>FREE ATLAS → COMMUNITY → COURSES</span>
            <span>COHORT 01</span>
          </figcaption>
        </figure>
      </header>

      <section className="split-2">
        <article className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span className="tag">Always Open</span>
          <h2 className="serif" style={{ fontSize: '1.45rem' }}>The Visual Atlas &amp; Labs</h2>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
            <li>• All {ATLAS_COUNTS.schools} recursive roadmaps (Tech, AI, Design, Growth, Ops)</li>
            <li>• All {ATLAS_COUNTS.labs} live interactive visualizers &amp; memory simulators</li>
            <li>• 37-language matrix, lineage map, data types &amp; DBMS guides</li>
            <li>• Core Prompt-to-Outcome recipes with Bad → Good annotations</li>
          </ul>
          <button type="button" className="btn btn-secondary btn-sm" style={{ width: 'fit-content', marginTop: 'auto' }} onClick={() => navigate({ view: 'atlas', nodeId: 'school-cs-dsa' })}>
            Explore Atlas Now <ArrowRight size={14} />
          </button>
        </article>

        <article className="panel" style={{ borderColor: 'var(--accent)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <span className="tag tag-accent">Paid Membership · Demand-Led</span>
          <h2 className="serif" style={{ fontSize: '1.45rem' }}>Cohort 01, Video Solutions &amp; Partner Courses</h2>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
            <li>• Deep video walkthroughs unlocked first for the most-requested nodes</li>
            <li>• Accountability builder community &amp; weekly shipping critiques</li>
            <li>• Plug-in partner courses mapped directly onto roadmap nodes</li>
            <li>• SOPs, pitch deck reviews, RAID templates &amp; launch playbooks</li>
          </ul>
          <span className="mono" style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', marginTop: 'auto' }}>
            {WAITLIST_ENDPOINT
              ? 'Waitlist endpoint configured.'
              : `No backend connected yet — entries saved only on this browser: ${savedCount} (set WAITLIST_ENDPOINT for real sign-ups).`}
          </span>
        </article>
      </section>

      <section className="panel" style={{ maxWidth: '640px' }}>
        <h2 className="serif" style={{ fontSize: '1.4rem', marginBottom: '6px' }}>Reserve Early Access / Propose a Course Collab</h2>
        <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginBottom: '18px' }}>
          Tell us which track you want deep video solutions for first — or share if you want to co-create a course mapped onto Founder’s Desk.
        </p>

        {submitted && (
          <div className="panel-subtle" style={{ marginBottom: '16px', borderLeft: '3px solid var(--ok)', display: 'flex', alignItems: 'center', gap: '10px' }} role="status">
            <CheckCircle2 size={18} style={{ color: 'var(--ok)', flexShrink: 0 }} />
            <span style={{ fontSize: '0.86rem' }}>
              Saved locally in this browser only — live form delivery is not connected yet (UNVERIFIED end-to-end until WAITLIST_ENDPOINT is set).
            </span>
          </div>
        )}

        {error && (
          <div className="panel-subtle" style={{ marginBottom: '16px', borderLeft: '3px solid var(--bad)', fontSize: '0.84rem', color: 'var(--bad)' }} role="alert">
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
            <span>Primary Interest</span>
            <select className="select" value={focus} onChange={(e) => setFocus(e.target.value)}>
              <option>Tech + Building a Product</option>
              <option>DSA, System Design &amp; Kubernetes</option>
              <option>AI, ML, DL, NLP &amp; GenAI Workflows</option>
              <option>Marketing, Sales, Pitching &amp; Reels</option>
              <option>Program Management &amp; Strategy</option>
              <option>Educator / Course Collaboration Partner</option>
            </select>
          </label>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
            <span>Which topic should get video solutions first? (Optional)</span>
            <textarea className="textarea" rows={3} value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="e.g., Java vs C++ memory internals, Kubernetes production debugging, cold outreach..." />
          </label>
          <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
            Save Interest (Local Demo)
          </button>
        </form>
      </section>
    </main>
  );
}
