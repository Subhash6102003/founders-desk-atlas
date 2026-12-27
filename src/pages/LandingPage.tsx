import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Code2,
  Compass,
  Cpu,
  Palette,
  Search,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { THEMES, type DemoUser, type ThemeId } from '../types/atlas';
import { ATLAS_COUNTS, SCHOOLS } from '../data';
import { ALL_WORKFLOWS } from '../data/workflows';
import { appendWaitlist, loadWaitlist } from '../lib/storage';
import { navigate } from '../lib/router';
import { BrandMark } from '../components/BrandMark';
import { ArrayMemoryDemo } from '../components/home/ArrayMemoryDemo';

interface LandingPageProps {
  theme: ThemeId;
  demoUser: DemoUser | null;
  onSelectTheme: (t: ThemeId) => void;
  onOpenSearch: () => void;
}

const GOALS = [
  {
    title: 'Get a developer job',
    desc: 'Memory layout, Java basics & OOP, data structures, 16 DSA patterns, and the 30-day SDE-1 sprint.',
    pathId: 'java-dsa-job',
    cta: 'Open Java + DSA path',
  },
  {
    title: 'Build a product',
    desc: 'Git, web & backend patterns, SQL/ACID, caching, queues, Docker, Kubernetes, and security.',
    pathId: 'build-product',
    cta: 'Open Builder path',
  },
  {
    title: 'Grow a business',
    desc: 'Positioning, content & video, SEO/GEO, GA4 vs. Amplitude, founder-led sales, and unit economics.',
    pathId: 'grow-business',
    cta: 'Open Growth path',
  },
];

const LESSON_STEPS = [
  { step: '01', name: 'Why', detail: 'See why the concept exists and what broke before it was invented.' },
  { step: '02', name: 'See it', detail: 'Step through a learner-controlled visual walkthrough — no endless looping motion.' },
  { step: '03', name: 'Build it', detail: 'Read real code examples, trade-offs, and a structured AI prompt.' },
  { step: '04', name: 'Practise it', detail: 'Test your understanding with labs, patterns, and a short quiz.' },
];

export function LandingPage({ theme, demoUser, onSelectTheme, onOpenSearch }: LandingPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [waitlistMsg, setWaitlistMsg] = useState('');
  const [waitlistErr, setWaitlistErr] = useState('');
  const [savedCount, setSavedCount] = useState(() => loadWaitlist().value.length);

  const techSchools = SCHOOLS.filter((s) => s.group === 'Core Tech' || s.group === 'Data & AI');
  const bizSchools = SCHOOLS.filter((s) => s.group === 'Design & Media' || s.group === 'Business & Ops');

  const studios = [
    {
      icon: Compass,
      count: `${ATLAS_COUNTS.schools} Schools · ${ATLAS_COUNTS.nodes} Chapters`,
      title: 'Interactive Roadmaps',
      desc: 'Dependency DAGs, ASCII architecture maps, prerequisites, and the 14-section Java Arrays template.',
      action: () => navigate({ view: 'atlas', nodeId: 'dsa-array' }),
      cta: 'Open Java Arrays',
    },
    {
      icon: Workflow,
      count: `${ALL_WORKFLOWS.length} Flows + Railway Canvas`,
      title: 'System & Request Workflows',
      desc: 'Draggable backend service canvas, hop-by-hop packet flows, GA4 vs. Amplitude matrix, and Stack ↔ Heap tracer.',
      action: () => navigate({ view: 'workflows', wfId: 'system-api' }),
      cta: 'Open Workflows',
    },
    {
      icon: Cpu,
      count: `${ATLAS_COUNTS.labs} Interactive Labs`,
      title: 'Visual Simulators',
      desc: 'Manipulate sorting, RAM, Git DAG, IEEE-754 bits, B-Trees, Kubernetes pods, AI attention, and unit economics.',
      action: () => navigate({ view: 'labs', labId: 'algo-player' }),
      cta: 'Launch Labs',
    },
    {
      icon: Code2,
      count: `${ATLAS_COUNTS.languages} Language Books`,
      title: 'Textbooks & Lineage',
      desc: 'Java WORA/OOP/Collections textbook plus 36 languages, 24 frameworks, data types matrix, and DBMS explorer.',
      action: () => navigate({ view: 'languages', tab: 'languages' }),
      cta: 'Read Java Book',
    },
    {
      icon: CalendarCheck2,
      count: '28 Days · 22 DSA Rows',
      title: '30-Day SDE-1 Sprint',
      desc: 'Daily tracker, Java DSA pattern sheet, 10-question quiz, essays, glossary, and video course notes.',
      action: () => navigate({ view: 'sprint', tab: 'sprint' }),
      cta: 'Open Sprint',
    },
    {
      icon: Sparkles,
      count: `${ATLAS_COUNTS.prompts} Blueprints`,
      title: 'AI Prompt Studio',
      desc: 'Naive vs. engineered prompts with live variables for apps, UI effects, system design, debugging, and growth.',
      action: () => navigate({ view: 'prompts', category: 'All' }),
      cta: 'Open Prompts',
    },
  ];

  const submitWaitlist = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return setWaitlistErr('Enter your name.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return setWaitlistErr('Enter a valid email.');
    setWaitlistErr('');
    const res = appendWaitlist({
      name: name.trim(),
      email: email.trim(),
      focus: 'Home waitlist',
      goal: '',
      createdAt: new Date().toISOString(),
    });
    if (!res.ok) return setWaitlistErr('Could not save locally (browser storage disabled).');
    setSavedCount(res.entries.length);
    setWaitlistMsg('Saved in this browser only — no live email backend is connected yet.');
    setName('');
    setEmail('');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}>
      <a href="#main-content" className="skip-link">Skip to main content</a>

      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          background: 'color-mix(in srgb, var(--bg-canvas) 94%, transparent)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid var(--border-hairline)',
        }}
      >
        <div
          style={{
            maxWidth: '1240px',
            marginInline: 'auto',
            padding: '12px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
            flexWrap: 'wrap',
          }}
        >
          <a href="#/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <BrandMark size={30} />
            <span className="display" style={{ fontWeight: 700, fontSize: '1.06rem', letterSpacing: '-0.025em' }}>
              foundersdesk
            </span>
          </a>

          <nav className="landing-primary-nav" aria-label="Primary">
            <a href="#/" aria-current="page" className="landing-nav-link active">Home</a>
            <button type="button" className="landing-nav-link" onClick={() => navigate({ view: 'home' })}>Overview</button>
            <button type="button" className="landing-nav-link" onClick={() => navigate({ view: 'learn' })}>Learn</button>
            <button type="button" className="landing-nav-link" onClick={() => navigate({ view: 'workflows', wfId: 'system-api' })}>Workflows</button>
            <button type="button" className="landing-nav-link" onClick={() => navigate({ view: 'labs', labId: 'algo-player' })}>Labs</button>
            <button type="button" className="landing-nav-link" onClick={() => navigate({ view: 'progress' })}>My Progress</button>
            <button type="button" className="landing-nav-link" onClick={() => navigate({ view: 'community' })}>Community</button>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <button type="button" className="search-pill landing-search-btn" onClick={onOpenSearch} aria-label="Search topics, labs, code">
              <Search size={15} />
              <span className="search-pill-text">Search...</span>
              <span className="kbd">⌘K</span>
            </button>
            {demoUser ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'home' })}>
                Workspace <ArrowRight size={14} />
              </button>
            ) : (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'auth', mode: 'login' })}>
                Demo Login
              </button>
            )}
          </div>
        </div>
      </header>

      <main id="main-content" style={{ maxWidth: '1240px', marginInline: 'auto', padding: '40px 20px 64px', display: 'flex', flexDirection: 'column', gap: '48px' }}>
        {/* 1. Rethought Motto & Clear Product Thesis */}
        <section style={{ maxWidth: '780px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <p className="eyebrow" style={{ marginBottom: 0 }}>Founder’s Desk · Visual Operating School for Builders</p>
          <h1 className="display" style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.6rem)', fontWeight: 700, lineHeight: 1.06, letterSpacing: '-0.035em' }}>
            See how it works. Build what lasts.
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--ink-secondary)', lineHeight: 1.62, maxWidth: '62ch' }}>
            One visual school for technology and entrepreneurship — learn how memory, Java, DSA, databases, system design, Kubernetes, and AI actually work underneath, alongside the design, content, sales, and finance needed to grow a company.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '6px' }}>
            <button type="button" className="btn btn-accent" onClick={() => navigate({ view: 'home' })}>
              Open Full Workspace <ArrowRight size={16} />
            </button>
            <button type="button" className="btn btn-primary" onClick={() => navigate({ view: 'learn' })}>
              Explore All Learning Modules
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate({ view: 'path', pathId: 'java-dsa-job' })}>
              Start Java + DSA Path
            </button>
          </div>
        </section>

        {/* 2. All 6 Teaching Studios Immediately Accessible */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} aria-label="Everything inside Founder's Desk">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <h2 className="display" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 1.95rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
                What’s inside the school
              </h2>
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
                Every module we built is live and directly reachable — free self-serve maps first, cohorts only when demand earns them.
              </p>
            </div>
          </div>
          <div className="split-3">
            {studios.map((st) => {
              const Icon = st.icon;
              return (
                <article key={st.title} className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <Icon size={18} style={{ color: 'var(--accent-text)' }} />
                    <span className="tag mono tabular">{st.count}</span>
                  </div>
                  <h3 className="display" style={{ fontSize: '1.1rem', fontWeight: 700 }}>{st.title}</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>{st.desc}</p>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ width: 'fit-content', marginTop: 'auto' }}
                    onClick={st.action}
                  >
                    {st.cta} <ArrowRight size={14} />
                  </button>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Working Demo: Array in Memory */}
        <ArrayMemoryDemo />

        {/* 4. Choose your goal */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} aria-label="Choose your goal">
          <h2 className="display" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 1.95rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Choose your goal
          </h2>
          <div className="split-3">
            {GOALS.map((g) => (
              <article key={g.title} className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h3 className="display" style={{ fontSize: '1.15rem', fontWeight: 700 }}>{g.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--ink-secondary)', lineHeight: 1.55 }}>{g.desc}</p>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ width: 'fit-content', marginTop: 'auto' }}
                  onClick={() => navigate({ view: 'path', pathId: g.pathId })}
                >
                  {g.cta} <ArrowRight size={14} />
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* 5. How a lesson works */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} aria-label="How a lesson works">
          <h2 className="display" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 1.95rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
            How a lesson works
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
            {LESSON_STEPS.map((s) => (
              <article key={s.step} className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--accent-text)', fontWeight: 700 }}>{s.step} · {s.name}</span>
                <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', lineHeight: 1.5 }}>{s.detail}</p>
              </article>
            ))}
          </div>
        </section>

        {/* 6. Domain list with honest status labels & 6 themes */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }} aria-label="Domains and honest status">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h2 className="display" style={{ fontSize: 'clamp(1.45rem, 2.4vw, 1.95rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
                Domains &amp; current status
              </h2>
              <p style={{ fontSize: '0.86rem', color: 'var(--ink-muted)', marginTop: '4px' }}>
                All AI-drafted lessons start as <strong>Draft</strong>; only the owner promotes them to <strong>Reviewed</strong>.
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
              <Palette size={14} style={{ color: 'var(--ink-muted)' }} />
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="chip"
                  aria-pressed={theme === t.id}
                  onClick={() => onSelectTheme(t.id)}
                  title={`${t.name} (${t.mode})`}
                >
                  <span className="swatch-dot" style={{ background: t.swatches[1] }} />
                  {t.name}
                  {theme === t.id && <Check size={12} />}
                </button>
              ))}
            </div>
          </div>

          <div className="split-2">
            <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="display" style={{ fontSize: '1.1rem', fontWeight: 700 }}>Technology</h3>
                <span className="tag tag-warn mono">Draft</span>
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {techSchools.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      className="school-nav-item"
                      onClick={() => navigate({ view: 'atlas', nodeId: s.rootNodeId })}
                    >
                      <span><span className="mono" style={{ opacity: 0.6, marginRight: '6px' }}>{s.number}</span>{s.shortTitle}</span>
                      <span className="tag tag-warn mono" style={{ fontSize: '0.62rem' }}>Draft</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 className="display" style={{ fontSize: '1.1rem', fontWeight: 700 }}>Business</h3>
                <span className="tag tag-warn mono">Draft</span>
              </div>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {bizSchools.map((s) => (
                  <li key={s.id}>
                    <button
                      type="button"
                      className="school-nav-item"
                      onClick={() => navigate({ view: 'atlas', nodeId: s.rootNodeId })}
                    >
                      <span><span className="mono" style={{ opacity: 0.6, marginRight: '6px' }}>{s.number}</span>{s.shortTitle}</span>
                      <span className="tag tag-warn mono" style={{ fontSize: '0.62rem' }}>Draft</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 7. Waitlist */}
        <section className="bento-card-dark" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '16px' }} aria-label="Waitlist">
          <div style={{ maxWidth: '58ch' }}>
            <span className="delta-pill" style={{ marginBottom: '8px' }}>Waitlist · Local Demo Form</span>
            <h2 className="display" style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.9rem)', fontWeight: 700 }}>
              Get notified when reviewed tracks launch
            </h2>
            <p style={{ color: 'var(--spot-muted)', fontSize: '0.88rem', marginTop: '6px' }}>
              Email delivery is not connected yet — submissions currently save only on this browser ({savedCount} saved locally).
            </p>
          </div>

          {waitlistMsg && (
            <div className="mono" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--accent)' }} role="status">
              <CheckCircle2 size={16} /> {waitlistMsg}
            </div>
          )}
          {waitlistErr && (
            <div className="mono" style={{ fontSize: '0.8rem', color: '#fca5a5' }} role="alert">{waitlistErr}</div>
          )}

          <form onSubmit={submitWaitlist} style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', alignItems: 'flex-end' }} noValidate>
            <label style={{ flex: '1 1 180px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem', color: 'var(--spot-muted)' }}>
              <span>Name</span>
              <input className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Aarav Mehta" />
            </label>
            <label style={{ flex: '1 1 220px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem', color: 'var(--spot-muted)' }}>
              <span>Email</span>
              <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@domain.com" />
            </label>
            <button type="submit" className="btn btn-accent">
              Join waitlist (local)
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}
