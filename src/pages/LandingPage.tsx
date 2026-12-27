import { useState } from 'react';
import { ArrowRight, Check, Palette, PlayCircle } from 'lucide-react';
import { THEMES, type DemoUser, type ThemeId } from '../types/atlas';
import { ATLAS_COUNTS, SCHOOLS } from '../data';
import { WORKFLOWS, type WorkflowId } from '../data/workflows';
import { navigate } from '../lib/router';
import { BrandMark } from '../components/BrandMark';
import { WorkflowEngine } from '../components/workflows/WorkflowEngine';
import { RailwayBackendCanvas } from '../components/workflows/RailwayBackendCanvas';
import { ToolDecisionMatrix } from '../components/workflows/ToolDecisionMatrix';
import { PythonTutorTracer } from '../components/workflows/PythonTutorTracer';

interface LandingPageProps {
  theme: ThemeId;
  demoUser: DemoUser | null;
  onSelectTheme: (t: ThemeId) => void;
}

export function LandingPage({ theme, demoUser, onSelectTheme }: LandingPageProps) {
  const [featuredWf, setFeaturedWf] = useState<WorkflowId>('system-api');

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-canvas)', color: 'var(--ink-primary)' }}>
      {/* Clean Minimal Top Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 40,
          background: 'color-mix(in srgb, var(--bg-canvas) 92%, transparent)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid var(--border-hairline)',
        }}
      >
        <div
          style={{
            maxWidth: '1320px',
            marginInline: 'auto',
            padding: '12px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            flexWrap: 'wrap',
          }}
        >
          <a href="#/" style={{ display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <BrandMark size={30} />
            <span className="display" style={{ fontWeight: 700, fontSize: '1.08rem', letterSpacing: '-0.025em' }}>
              foundersdesk
            </span>
          </a>

          <nav style={{ display: 'flex', alignItems: 'center', gap: '18px', fontSize: '0.86rem', color: 'var(--ink-secondary)' }} aria-label="Landing">
            <a href="#workflows-demo" onClick={(e) => { e.preventDefault(); document.getElementById('workflows-demo')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Workflows
            </a>
            <a href="#memory-tracer" onClick={(e) => { e.preventDefault(); document.getElementById('memory-tracer')?.scrollIntoView({ behavior: 'smooth' }); }}>
              Code Tracer
            </a>
            <a href="#curriculum-map" onClick={(e) => { e.preventDefault(); document.getElementById('curriculum-map')?.scrollIntoView({ behavior: 'smooth' }); }}>
              18 Subjects
            </a>
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {demoUser ? (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'home' })}>
                Resume Workspace <ArrowRight size={14} />
              </button>
            ) : (
              <>
                <button type="button" className="btn btn-ghost btn-sm" onClick={() => navigate({ view: 'auth', mode: 'login' })}>
                  Log in
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'auth', mode: 'signup' })}>
                  Start Free Demo <ArrowRight size={14} />
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Asymmetrical High-Contrast Hero + Live Moving API Flow */}
      <section style={{ maxWidth: '1320px', marginInline: 'auto', padding: '52px 24px 44px' }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 0.92fr) minmax(0, 1.08fr)',
            gap: '36px',
            alignItems: 'center',
          }}
          className="landing-hero-split"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
            <span className="tag tag-accent mono" style={{ width: 'fit-content' }}>
              VISUAL TECH &amp; FOUNDER SCHOOL · 10 LIVE WORKFLOWS
            </span>
            <h1 className="display" style={{ fontSize: 'clamp(2.25rem, 4.1vw, 3.6rem)', fontWeight: 700, lineHeight: 1.06, letterSpacing: '-0.035em' }}>
              Watch how APIs, memory, Kubernetes, AI, and startups actually move.
            </h1>
            <p style={{ fontSize: '1.05rem', color: 'var(--ink-secondary)', lineHeight: 1.6, maxWidth: '50ch' }}>
              Stop reading flat textbooks. Follow live packets from User Device → DNS → Load Balancer → Server → Redis Cache → PostgreSQL Disk → Back to Screen, trace Java/Python Stack &amp; Heap arrows step by step, and master all 18 tech &amp; founder subjects with exact AI prompts.
            </p>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginTop: '4px' }}>
              <button type="button" className="btn btn-accent" onClick={() => navigate({ view: 'auth', mode: 'signup' })}>
                <PlayCircle size={17} /> Enter Demo Platform
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => navigate({ view: 'auth', mode: 'login' })}>
                Demo Login
              </button>
            </div>
            <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', paddingTop: '14px', borderTop: '1px solid var(--border-hairline)' }}>
              {[
                [`${WORKFLOWS.length}`, 'Animated Workflows'],
                [`${ATLAS_COUNTS.labs}`, 'Interactive Labs'],
                [`${ATLAS_COUNTS.nodes}`, 'Recursive Nodes'],
                ['6', 'Light & Dark Themes'],
              ].map(([val, lbl]) => (
                <div key={lbl}>
                  <div className="display tabular" style={{ fontSize: '1.35rem', fontWeight: 700 }}>{val}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--ink-muted)' }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Live Moving Packet Preview */}
          <WorkflowEngine workflowId="system-api" compact autoPlayInitial />
        </div>
      </section>

      {/* Section 2: Railway-Style Live Backend Infrastructure Canvas */}
      <section id="railway-canvas" style={{ maxWidth: '1320px', marginInline: 'auto', padding: '44px 24px', borderTop: '1px solid var(--border-hairline)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '14px', marginBottom: '18px' }}>
          <div>
            <p className="eyebrow">Railway-Style Backend Workbench</p>
            <h2 className="display" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
              Drag live services, inspect variables &amp; simulate outages
            </h2>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'auth', mode: 'signup' })}>
            Open Full Workspace <ArrowRight size={14} />
          </button>
        </div>
        <RailwayBackendCanvas />
      </section>

      {/* Section 2b: All 10 End-to-End Workflows Interactive Explorer */}
      <section id="workflows-demo" style={{ maxWidth: '1320px', marginInline: 'auto', padding: '44px 24px', borderTop: '1px solid var(--border-hairline)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '14px', marginBottom: '18px' }}>
          <div>
            <p className="eyebrow">Every Concept Explained as a Live Workflow</p>
            <h2 className="display" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
              Explore all 10 animated system &amp; business flows
            </h2>
          </div>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'auth', mode: 'signup' })}>
            Open Full Workspace <ArrowRight size={14} />
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '16px' }}>
          {WORKFLOWS.map((w) => (
            <button key={w.id} type="button" className="chip" aria-pressed={featuredWf === w.id} onClick={() => setFeaturedWf(w.id)}>
              {w.shortTitle}
            </button>
          ))}
        </div>

        <WorkflowEngine workflowId={featuredWf} />
      </section>

      {/* Section 3: Python Tutor Style Execution & Memory Tracer */}
      <section id="memory-tracer" style={{ maxWidth: '1320px', marginInline: 'auto', padding: '44px 24px', borderTop: '1px solid var(--border-hairline)' }}>
        <div style={{ marginBottom: '16px' }}>
          <p className="eyebrow">Code Execution &amp; Memory Visualization</p>
          <h2 className="display" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Step through Java OOP &amp; Python pointers line by line
          </h2>
        </div>
        <PythonTutorTracer />
      </section>

      {/* Section 3b: Why X, Not Y? (GA4 vs. Amplitude & 9 Tech Trade-offs) */}
      <section id="decision-matrix" style={{ maxWidth: '1320px', marginInline: 'auto', padding: '44px 24px', borderTop: '1px solid var(--border-hairline)' }}>
        <div style={{ marginBottom: '16px' }}>
          <p className="eyebrow">Real Architectural &amp; Founder Decisions</p>
          <h2 className="display" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Why Google Analytics vs. Amplitude — and 9 more choices
          </h2>
        </div>
        <ToolDecisionMatrix defaultId="ga4-vs-amplitude" />
      </section>

      {/* Section 4: Contrast — Why Visual Workflows Win */}
      <section style={{ maxWidth: '1320px', marginInline: 'auto', padding: '44px 24px', borderTop: '1px solid var(--border-hairline)' }}>
        <div className="split-3">
          <article className="bento-card">
            <span className="tag" style={{ marginBottom: '8px' }}>Static Docs &amp; Lists</span>
            <h3 className="display" style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '6px' }}>Memorize definitions</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Tells you “Redis is an in-memory store” without showing the packet hitting RAM vs. stalling on SSD pages.
            </p>
          </article>
          <article className="bento-card">
            <span className="tag" style={{ marginBottom: '8px' }}>Random Tutorials</span>
            <h3 className="display" style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '6px' }}>Fragmented rabbit holes</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)' }}>
              Zero connection between DSA, Java OOP, Kubernetes, SQL plans, security checks, and startup revenue math.
            </p>
          </article>
          <article className="bento-card-dark">
            <span className="delta-pill" style={{ marginBottom: '8px' }}>Founder’s Desk</span>
            <h3 className="display" style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '6px' }}>Live Workflows + AI Prompts</h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--spot-muted)' }}>
              See every hop, inspect live payloads &amp; memory addresses, run the 30-Day SDE-1 Sprint, and ship with exact prompts.
            </p>
          </article>
        </div>
      </section>

      {/* Section 5: 18-Subject Curriculum + 6-Theme Strip */}
      <section id="curriculum-map" style={{ maxWidth: '1320px', marginInline: 'auto', padding: '44px 24px', borderTop: '1px solid var(--border-hairline)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '14px', marginBottom: '18px' }}>
          <div>
            <p className="eyebrow">14 Schools · All 18 Subjects Covered</p>
            <h2 className="display" style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.2rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
              Tech depth + complete founder execution
            </h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
            <Palette size={15} style={{ color: 'var(--ink-muted)' }} />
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

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '12px' }}>
          {SCHOOLS.map((s) => (
            <div key={s.id} className="bento-card" style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>{s.number}</span>
                <span className="tag">{s.group}</span>
              </div>
              <strong style={{ fontSize: '0.94rem' }}>{s.shortTitle}</strong>
              <p style={{ fontSize: '0.78rem', color: 'var(--ink-secondary)' }}>{s.tagline}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Final Sign-Up Banner */}
      <section style={{ maxWidth: '1320px', marginInline: 'auto', padding: '16px 24px 64px' }}>
        <div className="bento-card-dark" style={{ padding: '36px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '24px', flexWrap: 'wrap' }}>
          <div style={{ maxWidth: '58ch' }}>
            <span className="delta-pill" style={{ marginBottom: '10px' }}>Instant Demo Access</span>
            <h2 className="display" style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.1rem)', fontWeight: 700, lineHeight: 1.15 }}>
              Ready to step inside Founder’s Desk?
            </h2>
            <p style={{ color: 'var(--spot-muted)', fontSize: '0.92rem', marginTop: '8px' }}>
              Use our instant Demo Login / Sign-Up to enter the full 6-theme workspace, all 10 animated workflows, 23 labs, 30-Day SDE-1 Sprint, Dispatches, and Prompt Studio.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-accent" onClick={() => navigate({ view: 'auth', mode: 'signup' })}>
              Create Demo Account <ArrowRight size={16} />
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => navigate({ view: 'auth', mode: 'login' })}>
              Demo Login
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
