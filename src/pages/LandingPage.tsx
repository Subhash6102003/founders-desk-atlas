import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, ChevronDown, Lock, Users } from 'lucide-react';
import type { DemoUser } from '../types/atlas';
import { FOUNDER_LESSONS, FOUNDER_PILLARS } from '../data/founderCurriculum';
import { appendWaitlist, loadWaitlist } from '../lib/storage';
import { navigate } from '../lib/router';
import { BrandMark } from '../components/BrandMark';
import { IdeaCompanyGlimpse } from '../components/home/IdeaCompanyGlimpse';

interface LandingPageProps {
  demoUser: DemoUser | null;
  onStartTrack: (trackLabel: string) => void;
}

interface TrackOption {
  id: string;
  label: string;
  audience: string;
  skips: string;
  startsWith: string;
  previewLessons: string[];
  trackValue: string;
}

const TRACK_OPTIONS: TrackOption[] = [
  {
    id: 'beginner',
    label: 'School / College Beginner',
    audience: 'Class 10–12 & first-time founders',
    skips: 'Nothing — starts gently with plain language',
    startsWith: 'Ideation, Marketing, Sales & Finance basics',
    previewLessons: [
      'Real problem vs. cool idea',
      'Talking to 5 buyers before spending money',
      'Writing a clear one-sentence offer',
      'Launch a simple landing page with AI',
    ],
    trackValue: 'Beginner (Class 10–12 / College)',
  },
  {
    id: 'brand-builder',
    label: 'Building a Product / Brand',
    audience: 'E-commerce, food, beauty, hardware or local',
    skips: 'Heavy coding — hire or partner via Teams',
    startsWith: 'Distribution, Margins, Sales & Hiring a Team',
    previewLessons: [
      'D2C, retail & marketplace margin math',
      'Short-form content & customer education',
      'Pricing without guessing too low',
      'Listing your project at ₹0 / equity / rev share',
    ],
    trackValue: 'Product / D2C / Food / Beauty Brand',
  },
  {
    id: 'tech-pro',
    label: 'I Already Know Tech',
    audience: 'Coders & SaaS builders adding business skills',
    skips: 'Basic Tech & AI pillar (auto-skipped!)',
    startsWith: 'Positioning, Marketing, Sales & Finance',
    previewLessons: [
      'Positioning & why copycats fail',
      'Getting your first 100 users without ads',
      'Handling "too expensive" & closing deals',
      'Cash runway & fair equity vesting concepts',
    ],
    trackValue: 'Know Tech → Learn Business & Growth',
  },
  {
    id: 'idea-ready',
    label: 'I Have an Idea, Need a Team',
    audience: 'Ready to validate & recruit partners',
    skips: 'Broad theory until you need it',
    startsWith: 'Idea Canvas, Daily Standup & Project Listing',
    previewLessons: [
      'Freeze your Day-1 Idea Canvas',
      'Log a 60-second Jira-style daily standup',
      'Write a 1-page spec before hiring',
      'Set Phase 1–3 tests for co-founders or tech teams',
    ],
    trackValue: 'Idea Ready → Standup & Recruit Team',
  },
];

const JOURNEY_STEPS = [
  { num: '01', label: 'Idea' },
  { num: '02', label: 'Product & Tech' },
  { num: '03', label: 'Marketing & Content' },
  { num: '04', label: 'Sales & Money' },
  { num: '05', label: 'Team & Scale' },
];

const PILLARS = [
  {
    title: 'Ideation & Business Strategy',
    topics: ['Real problem vs. cool idea', 'Low-cost validation tests', 'Positioning & copycat defense'],
  },
  {
    title: 'Marketing, Content & Distribution',
    topics: ['Customer education & short-form video', 'D2C, retail & marketplace margins', 'CAC vs. repeat customer value (LTV)'],
  },
  {
    title: 'Sales & Pitching',
    topics: ['Discovery calls & objection handling', 'Pricing & repeatable sales pipeline', '10-slide partner & investor pitch'],
  },
  {
    title: 'Finance, Legal & Operations',
    topics: ['Revenue vs. profit vs. cash runway', 'Equity vesting & compliance basics', 'SOPs & daily Jira-style standups'],
  },
  {
    title: 'Basic Tech & AI (Non-Tech)',
    topics: ['Landing page or simple store with AI', 'Owning your domain & payment keys', 'Writing 1-page specs before hiring'],
  },
  {
    title: 'Project Hiring & Co-Founders',
    topics: ['Listing projects at ₹0 / equity / rev share', 'Writing fair Phase 2 practical tests', 'Milestone payouts & ownership rules'],
  },
];

const LESSON_LOOP = [
  { num: '01', title: 'Why', text: 'Understand why the concept exists and what goes wrong without it.' },
  { num: '02', title: 'See it', text: 'Walk through a calm, visual example step by step at your own speed.' },
  { num: '03', title: 'Try it', text: 'Apply the idea directly to your own startup, pitch, or small code demo.' },
  { num: '04', title: 'Build it', text: 'Practice with peers, qualify for startup teams, and ship something real.' },
];

const SAMPLE_TEAMS = [
  {
    role: 'Technical Co-founder',
    stage: 'Early MVP · Illustrative preview',
    need: 'Shipping a student study planner with early pilot feedback. Looking for a builder who owns backend & cloud.',
    gate: 'Phase 1: Tech track check · Phase 2: 48-hr mini API spec · Phase 3: Experience & equity chat',
  },
  {
    role: 'Growth Partner',
    stage: 'First 50 Users · Illustrative preview',
    need: 'Small local-commerce tool seeking a partner to run short-form content, outreach, and early sales calls.',
    gate: 'Phase 1: Marketing basics · Phase 2: 3-post launch plan test · Phase 3: Founder call',
  },
  {
    role: 'Core Product Member',
    stage: 'Idea Validation · Illustrative preview',
    need: 'Building a clinic booking workflow. Needs a designer or generalist comfortable talking directly to customers.',
    gate: 'Phase 1: Product track check · Phase 2: Redesign 1 booking screen · Phase 3: Team trial week',
  },
];

const DAILY_LOOP = [
  { tag: '10 min', title: "Today's 1 Concept", text: 'One visual lesson from the exact track you picked — zero overwhelm.' },
  { tag: 'Action', title: "Today's 1 Small Step", text: 'A concrete task toward your idea, pitch, product, or coding skill.' },
  { tag: 'Honest', title: 'Real Progress Tracking', text: 'Only chapters and milestones you actually finish — zero fake streaks.' },
  { tag: 'Teams', title: 'Cohort & Role Check-ins', text: 'Weekly build updates and open team tests (planned for live cohort).' },
];

const FAQS = [
  {
    q: 'Can a Class 10 or 12 student actually understand this?',
    a: 'Yes. Every subject starts in plain everyday language before moving into deeper technical or financial detail. You do not need a college degree or coding background to begin.',
  },
  {
    q: 'I already know coding — do I have to repeat tech basics?',
    a: 'No. Pick the "I Already Know Tech" track and skip straight into positioning, marketing, content, sales, finance, and pitching.',
  },
  {
    q: 'How does the Co-founder & Team Matching page work?',
    a: 'Inside the platform, teams building real products can post Co-founder, Partner, or Member roles. Applicants pass qualification checks and a team-designed practical test (plus funding/experience review for senior roles) so serious teams get serious partners.',
  },
  {
    q: 'Why do I need to log in to open the full website?',
    a: 'The workspace tracks your chosen starting track, skipped modules, completed chapters, and future cohort/team applications. Right now this uses a free local browser demo account ($0 cost) — no card required and no passwords uploaded.',
  },
  {
    q: 'Is every lesson finished and verified right now?',
    a: 'No — we label lessons honestly inside as Draft or Planned until reviewed by the owner, and unexecuted code samples are marked UNVERIFIED.',
  },
];

export function LandingPage({ demoUser, onStartTrack }: LandingPageProps) {
  const [selectedTrackId, setSelectedTrackId] = useState<string>('beginner');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [waitlistMsg, setWaitlistMsg] = useState('');
  const [waitlistErr, setWaitlistErr] = useState('');
  const [savedCount, setSavedCount] = useState(() => loadWaitlist().value.length);

  const selectedTrack = TRACK_OPTIONS.find((t) => t.id === selectedTrackId) ?? TRACK_OPTIONS[0];

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleJoinTrack = (trackLabel: string) => {
    onStartTrack(trackLabel);
    navigate({ view: 'auth', mode: 'signup' });
  };

  const submitWaitlist = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setWaitlistErr('Enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setWaitlistErr('Enter a valid email.');
    setWaitlistErr('');
    const res = appendWaitlist({
      name: name.trim(),
      email: email.trim(),
      focus: selectedTrack.label,
      goal: 'Founding Cohort',
      createdAt: new Date().toISOString(),
    });
    if (!res.ok) return setWaitlistErr('Could not save locally (browser storage disabled).');
    setSavedCount(res.entries.length);
    setWaitlistMsg('Saved locally on this browser — live email delivery is not connected yet.');
    setName('');
    setEmail('');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      {/* Public Landing Navbar: 5 glimpse links + Auth only (no leaked workspace tabs) */}
      <header className="public-header">
        <div className="public-header-inner">
          <a
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}
          >
            <BrandMark size={30} />
            <span className="display" style={{ fontWeight: 700, fontSize: '1.06rem', letterSpacing: '-0.025em' }}>
              foundersdesk
            </span>
          </a>

          <nav className="public-nav" aria-label="Landing sections">
            <button type="button" className="landing-nav-link" onClick={() => scrollTo('pillars')}>What You Learn</button>
            <button type="button" className="landing-nav-link" onClick={() => scrollTo('tracks')}>Pick Your Track</button>
            <button type="button" className="landing-nav-link" onClick={() => scrollTo('how-it-works')}>How It Works</button>
            <button type="button" className="landing-nav-link" onClick={() => scrollTo('cohort-teams')}>Cohort &amp; Teams</button>
            <button type="button" className="landing-nav-link" onClick={() => scrollTo('faq')}>FAQ</button>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
            {demoUser ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'home' })}>
                Open Workspace <ArrowRight size={14} />
              </button>
            ) : (
              <>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate({ view: 'auth', mode: 'login' })}>
                  Log in
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => handleJoinTrack(selectedTrack.trackValue)}>
                  Join Free
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" className="public-main">
        {/* §1 Hero */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          <div style={{ maxWidth: '760px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <p className="eyebrow" style={{ marginBottom: 0 }}>Founder’s Desk · Business &amp; Tech School</p>
            <h1 className="display" style={{ fontSize: 'clamp(2.35rem, 4.8vw, 3.8rem)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-0.035em' }}>
              Turn an idea into a company.
            </h1>
            <p style={{ fontSize: '1.08rem', color: 'var(--ink-secondary)', lineHeight: 1.62, maxWidth: '58ch' }}>
              A practical school for e-commerce, food, beauty, service, and startup founders. Learn strategy, marketing, sales, finance, and basic AI web building — track daily standups on your idea — and hire tech teams or co-founders on equity, rev share, or payout.
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '4px' }}>
              <button type="button" className="btn btn-accent" onClick={() => handleJoinTrack(selectedTrack.trackValue)}>
                Start Your Journey <ArrowRight size={16} />
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate({ view: 'auth', mode: 'login' })}>
                Log in to Workspace
              </button>
            </div>
          </div>

          {/* Clean Journey Strip */}
          <ol className="journey-strip" aria-label="Founder journey stages">
            {JOURNEY_STEPS.map((st, idx) => (
              <li key={st.num} className="journey-step">
                <span className="mono tabular" style={{ fontSize: '0.68rem', color: 'var(--accent-text)', fontWeight: 700 }}>{st.num}</span>
                <span style={{ fontWeight: 600, fontSize: '0.9rem' }}>{st.label}</span>
                {idx < JOURNEY_STEPS.length - 1 && (
                  <ArrowRight size={13} aria-hidden="true" className="journey-arrow" />
                )}
              </li>
            ))}
          </ol>
        </section>

        {/* §2 "Skip What You Know" Interactive Track Picker */}
        <section id="tracks" className="public-section" aria-labelledby="tracks-heading">
          <div style={{ maxWidth: '64ch' }}>
            <p className="eyebrow">Skip what you already know</p>
            <h2 id="tracks-heading" className="display public-h2">Pick where your journey starts</h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem', marginTop: '6px' }}>
              Whether you are in Class 10, already coding, or sitting on an idea today — choose your profile to preview your path before signing up.
            </p>
          </div>

          <div className="split-2" style={{ gap: '16px', alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }} role="radiogroup" aria-label="Starting profile">
              {TRACK_OPTIONS.map((t) => {
                const active = t.id === selectedTrack.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`track-choice ${active ? 'active' : ''}`}
                    onClick={() => setSelectedTrackId(t.id)}
                  >
                    <strong style={{ fontSize: '0.96rem', display: 'block' }}>{t.label}</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{t.audience}</span>
                  </button>
                );
              })}
            </div>

            <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span className="tag tag-accent mono">Tailored glimpse</span>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <Lock size={12} /> Full track unlocks after login
                </span>
              </div>

              <div className="split-2" style={{ gap: '10px' }}>
                <div className="panel-subtle">
                  <span className="mono" style={{ fontSize: '0.66rem', textTransform: 'uppercase', color: 'var(--ink-muted)' }}>You can skip</span>
                  <p style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: '3px' }}>{selectedTrack.skips}</p>
                </div>
                <div className="panel-subtle">
                  <span className="mono" style={{ fontSize: '0.66rem', textTransform: 'uppercase', color: 'var(--accent-text)' }}>You start with</span>
                  <p style={{ fontSize: '0.84rem', fontWeight: 600, marginTop: '3px' }}>{selectedTrack.startsWith}</p>
                </div>
              </div>

              <ul style={{ display: 'flex', flexDirection: 'column', gap: '7px' }}>
                {selectedTrack.previewLessons.map((lesson, i) => (
                  <li key={lesson} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.86rem', padding: '7px 10px', border: '1px solid var(--border-hairline)', borderRadius: '10px' }}>
                    <span className="mono tabular" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>0{i + 1}</span>
                    <span>{lesson}</span>
                  </li>
                ))}
              </ul>

              <button type="button" className="btn btn-primary" style={{ width: 'fit-content' }} onClick={() => handleJoinTrack(selectedTrack.trackValue)}>
                Start This Track <ArrowRight size={15} />
              </button>
            </article>
          </div>
        </section>

        {/* §3 Interactive Glimpse + How We Teach */}
        <section id="how-it-works" className="public-section" aria-labelledby="how-heading">
          <div style={{ maxWidth: '64ch' }}>
            <p className="eyebrow">How we teach</p>
            <h2 id="how-heading" className="display public-h2">One clear visual before every deep concept</h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem', marginTop: '6px' }}>
              Try one short preview below — switch between launching an offer and hiring a tech team with ₹0 budget.
            </p>
          </div>

          <IdeaCompanyGlimpse />

          <div className="pillar-loop-grid">
            {LESSON_LOOP.map((step) => (
              <article key={step.num} className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-text)', fontWeight: 700 }}>{step.num} · {step.title}</span>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* §4 What You Learn (6 Pillars — Glimpse Only) */}
        <section id="pillars" className="public-section" aria-labelledby="pillars-heading">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
            <div style={{ maxWidth: '62ch' }}>
              <p className="eyebrow">What you learn inside</p>
              <h2 id="pillars-heading" className="display public-h2">Everything needed to build a company</h2>
            </div>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate({ view: 'auth', mode: 'signup' })}>
              <Lock size={13} /> Unlock Full Curriculum
            </button>
          </div>

          <div className="editorial-pillar-grid">
            {PILLARS.map((pillar, idx) => (
              <article key={pillar.title} className="editorial-pillar">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                  <span className="mono tabular" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>0{idx + 1}</span>
                  <span className="mono" style={{ fontSize: '0.66rem', color: 'var(--ink-muted)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    <Lock size={11} /> Inside
                  </span>
                </div>
                <h3 className="display" style={{ fontSize: '1.12rem', fontWeight: 700, marginTop: '6px' }}>{pillar.title}</h3>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '8px', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                  {pillar.topics.map((tp) => <li key={tp}>• {tp}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <p className="mono" style={{ fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
            Waiting inside after login: {FOUNDER_PILLARS.length} focused pillars · {FOUNDER_LESSONS.length} practical lessons (Basics + Essential Advanced) · My Idea &amp; Standup · Teams &amp; Projects board.
          </p>
        </section>

        {/* §5 Cohort & YC-Style Co-Founder / Team Matching */}
        <section id="cohort-teams" className="public-section" aria-labelledby="cohort-heading">
          <div style={{ maxWidth: '66ch' }}>
            <p className="eyebrow">Cohort &amp; venture teams</p>
            <h2 id="cohort-heading" className="display public-h2">Don’t build alone. Find your co-founder or join a team.</h2>
            <p style={{ color: 'var(--ink-secondary)', fontSize: '0.94rem', marginTop: '6px' }}>
              Like a Y Combinator co-founder community built right next to your school: learn with a mindset cohort, or apply to join an active startup team as a Co-founder, Partner, or Core Member.
            </p>
          </div>

          <div className="split-2" style={{ gap: '16px', alignItems: 'stretch' }}>
            <article className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span className="tag tag-warn mono" style={{ width: 'fit-content' }}>Founding Cohort · Waitlist Open</span>
              <h3 className="display" style={{ fontSize: '1.25rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                <Users size={18} style={{ color: 'var(--accent-text)' }} /> Builder Mindset Cohort
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>
                A focused group of learners working through ideas at the same pace — so you stay accountable instead of collecting saved bookmarks.
              </p>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                <li>• Weekly build check-ins and honest feedback</li>
                <li>• Rooms grouped by stage (Beginner · Builder · Launching)</li>
                <li>• Direct peer practice for pitches, sales, and code</li>
              </ul>
              <button type="button" className="btn btn-secondary btn-sm" style={{ width: 'fit-content', marginTop: 'auto' }} onClick={() => scrollTo('waitlist')}>
                Join Cohort Waitlist <ArrowRight size={14} />
              </button>
            </article>

            <article className="bento-card-dark" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span className="delta-pill" style={{ width: 'fit-content' }}>Multi-Phase Qualification · Preview</span>
              <h3 className="display" style={{ fontSize: '1.25rem', fontWeight: 700 }}>
                Co-Founder &amp; Team Matching
              </h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--spot-muted)', lineHeight: 1.55 }}>
                Teams already building can open Partner, Co-founder, or Member seats. Every applicant earns their spot through phases set by the team itself:
              </p>
              <ol className="mono" style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.78rem', color: '#f4f4f5' }}>
                <li><strong style={{ color: 'var(--accent)' }}>Phase 1 · Qualify:</strong> Required track proof or baseline skills</li>
                <li><strong style={{ color: 'var(--accent)' }}>Phase 2 · Team Test:</strong> Practical task designed by the startup team</li>
                <li><strong style={{ color: 'var(--accent)' }}>Phase 3 · Fit &amp; Capital:</strong> Experience, commitment &amp; funding fit</li>
              </ol>
              <p style={{ fontSize: '0.76rem', color: 'var(--spot-muted)', marginTop: 'auto' }}>
                Full Teams &amp; Co-Founder Matching page is planned inside the logged-in community.
              </p>
            </article>
          </div>

          <div className="split-3" style={{ gap: '12px' }}>
            {SAMPLE_TEAMS.map((tm) => (
              <article key={tm.role} className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span className="mono" style={{ fontSize: '0.65rem', color: 'var(--ink-muted)', textTransform: 'uppercase' }}>{tm.stage}</span>
                <strong style={{ fontSize: '0.96rem' }}>{tm.role}</strong>
                <p style={{ fontSize: '0.81rem', color: 'var(--ink-secondary)', lineHeight: 1.48 }}>{tm.need}</p>
                <p className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', marginTop: 'auto', paddingTop: '6px' }}>
                  {tm.gate}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* §6 Daily Return Loop */}
        <section className="public-section" aria-labelledby="daily-heading">
          <div style={{ maxWidth: '60ch' }}>
            <p className="eyebrow">Built for daily momentum</p>
            <h2 id="daily-heading" className="display public-h2">What you see every morning after logging in</h2>
          </div>
          <div className="pillar-loop-grid">
            {DAILY_LOOP.map((item) => (
              <article key={item.title} className="bento-card" style={{ padding: '18px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span className="tag mono" style={{ width: 'fit-content' }}>{item.tag}</span>
                <strong style={{ fontSize: '0.96rem', marginTop: '2px' }}>{item.title}</strong>
                <p style={{ fontSize: '0.83rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* §7 Honest FAQ */}
        <section id="faq" className="public-section" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="display public-h2">Questions people ask first</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: '76ch' }}>
            {FAQS.map((item, idx) => {
              const open = openFaq === idx;
              return (
                <div key={item.q} className="bento-card" style={{ padding: 0, overflow: 'hidden' }}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : idx)}
                    style={{
                      width: '100%',
                      padding: '15px 18px',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '12px',
                      textAlign: 'left',
                      fontWeight: 600,
                      fontSize: '0.92rem',
                    }}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={16} style={{ transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 160ms var(--ease-native)', flexShrink: 0 }} />
                  </button>
                  {open && (
                    <p style={{ padding: '0 18px 16px', fontSize: '0.87rem', color: 'var(--ink-secondary)', lineHeight: 1.58 }}>
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* §8 Closing CTA & Cohort Waitlist */}
        <section id="waitlist" className="bento-card-dark" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '18px' }} aria-label="Join waitlist or create account">
          <div style={{ maxWidth: '60ch', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span className="delta-pill" style={{ width: 'fit-content' }}>Waitlist · Local Browser Demo</span>
            <h2 className="display" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
              Your idea deserves a real starting desk.
            </h2>
            <p style={{ color: 'var(--spot-muted)', fontSize: '0.92rem', lineHeight: 1.55 }}>
              Create your free local demo account to unlock the full workspace now, or leave your name for the founding cohort waitlist (saved in this browser only — {savedCount} saved locally).
            </p>
          </div>

          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-accent" onClick={() => handleJoinTrack(selectedTrack.trackValue)}>
              Create Free Demo Account <ArrowRight size={15} />
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate({ view: 'auth', mode: 'login' })}>
              Log in
            </button>
          </div>

          {waitlistMsg && (
            <div className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--accent)' }} role="status">
              <CheckCircle2 size={16} /> {waitlistMsg}
            </div>
          )}
          {waitlistErr && (
            <div className="mono" style={{ fontSize: '0.8rem', color: '#fca5a5' }} role="alert">{waitlistErr}</div>
          )}

          <form onSubmit={submitWaitlist} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'flex-end', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.12)' }} noValidate>
            <label style={{ flex: '1 1 180px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem', color: 'var(--spot-muted)' }}>
              <span>Name</span>
              <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Aarav Mehta" />
            </label>
            <label style={{ flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem', color: 'var(--spot-muted)' }}>
              <span>Email</span>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@domain.com" />
            </label>
            <button type="submit" className="btn btn-secondary">
              Save Cohort Interest
            </button>
          </form>
        </section>
      </main>

      <footer className="public-footer">
        <div className="public-footer-inner">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <BrandMark size={22} />
            <strong>foundersdesk</strong>
            <span style={{ color: 'var(--ink-muted)', fontSize: '0.8rem' }}>Turn an idea into a company.</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>
            <button type="button" className="crumb-btn" onClick={() => navigate({ view: 'auth', mode: 'login' })}>Log in</button>
            <button type="button" className="crumb-btn" onClick={() => handleJoinTrack(selectedTrack.trackValue)}>Join Free</button>
            <button type="button" className="crumb-btn" onClick={() => scrollTo('faq')}>FAQ</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
