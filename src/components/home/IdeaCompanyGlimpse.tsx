import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from 'lucide-react';

interface GlimpseStep {
  title: string;
  sentence: string;
  nodes: { label: string; sub: string; state: 'idle' | 'active' | 'done' }[];
  caption: string;
}

const BUSINESS_STEPS: GlimpseStep[] = [
  {
    title: '1. Spot one painful everyday problem',
    sentence: 'Instead of guessing a cool app name, talk to 5 real people and write down the exact chore they hate doing.',
    nodes: [
      { label: 'Problem', sub: 'Real pain found', state: 'active' },
      { label: 'Simple Offer', sub: 'Pending', state: 'idle' },
      { label: 'First Users', sub: 'Pending', state: 'idle' },
      { label: 'Revenue', sub: 'Pending', state: 'idle' },
    ],
    caption: 'Rule: Never spend months building before someone confirms the problem is real.',
  },
  {
    title: '2. Turn it into a tiny testable offer',
    sentence: 'Write one clear sentence explaining who it helps, what changes, and build only the smallest version needed to prove it.',
    nodes: [
      { label: 'Problem', sub: 'Verified by 5 talks', state: 'done' },
      { label: 'Simple Offer', sub: '1-page promise', state: 'active' },
      { label: 'First Users', sub: 'Pending', state: 'idle' },
      { label: 'Revenue', sub: 'Pending', state: 'idle' },
    ],
    caption: 'A simple landing page or WhatsApp pilot beats an unfinished 6-month product.',
  },
  {
    title: '3. Share it where those people already look',
    sentence: 'Post short honest explanations and reach out directly to bring your first 10 people to try it and give feedback.',
    nodes: [
      { label: 'Problem', sub: 'Verified', state: 'done' },
      { label: 'Simple Offer', sub: 'Live MVP', state: 'done' },
      { label: 'First Users', sub: '10 testers', state: 'active' },
      { label: 'Revenue', sub: 'Pending', state: 'idle' },
    ],
    caption: 'Content + direct outreach gets real users long before paid ads make sense.',
  },
  {
    title: '4. Ask for payment and learn from every "no"',
    sentence: 'Charging even a small price proves people truly value the fix and turns your idea into a real business.',
    nodes: [
      { label: 'Problem', sub: 'Verified', state: 'done' },
      { label: 'Simple Offer', sub: 'Improved', state: 'done' },
      { label: 'First Users', sub: '10 testers', state: 'done' },
      { label: 'Revenue', sub: 'First paid buyers', state: 'active' },
    ],
    caption: 'Paying customers tell you what to build next — and what to skip.',
  },
];

const TECH_STEPS: GlimpseStep[] = [
  {
    title: '1. List your idea & zero-cash budget honestly',
    sentence: 'State what you are building, what proof you have (e.g., 20 customer chats), and that cash budget is ₹0 — offering equity or revenue share.',
    nodes: [
      { label: 'List Project', sub: '₹0 · Equity / Share', state: 'active' },
      { label: 'Phase 1', sub: 'Waiting', state: 'idle' },
      { label: 'Phase 2', sub: 'Waiting', state: 'idle' },
      { label: 'Partner', sub: 'Waiting', state: 'idle' },
    ],
    caption: 'Clear expectations attract serious builders and repel mismatched freelancers.',
  },
  {
    title: '2. Applicants pass basic qualification',
    sentence: 'Candidates show a completed pillar or one real link proving they can actually handle the role before taking your time.',
    nodes: [
      { label: 'List Project', sub: 'Live in Teams', state: 'done' },
      { label: 'Phase 1', sub: 'Skill proof checked', state: 'active' },
      { label: 'Phase 2', sub: 'Waiting', state: 'idle' },
      { label: 'Partner', sub: 'Waiting', state: 'idle' },
    ],
    caption: 'No endless random DMs — qualification filters out noise first.',
  },
  {
    title: '3. Give a small team-defined practical test',
    sentence: 'You set a short 2–4 hour test tailored to your real business (e.g., outline checkout flow or write a 3-post launch plan).',
    nodes: [
      { label: 'List Project', sub: 'Live in Teams', state: 'done' },
      { label: 'Phase 1', sub: 'Passed', state: 'done' },
      { label: 'Phase 2', sub: 'Practical test sent', state: 'active' },
      { label: 'Partner', sub: 'Waiting', state: 'idle' },
    ],
    caption: 'Real work shows execution quality 10× faster than a resume.',
  },
  {
    title: '4. Align on vesting, ownership & milestones',
    sentence: 'Before building starts, agree in writing on roles, weekly hours, domain ownership, and equity vesting or future payout milestones.',
    nodes: [
      { label: 'List Project', sub: 'Live in Teams', state: 'done' },
      { label: 'Phase 1', sub: 'Passed', state: 'done' },
      { label: 'Phase 2', sub: 'Test verified', state: 'done' },
      { label: 'Partner', sub: 'Team formed', state: 'active' },
    ],
    caption: 'You focus on brand, sales & customers while your partner handles build.',
  },
];

/** Plain-language interactive preview for the public Landing Page (Section 6 visual rules). */
export function IdeaCompanyGlimpse() {
  const [mode, setMode] = useState<'business' | 'tech'>('business');
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = mode === 'business' ? BUSINESS_STEPS : TECH_STEPS;
  const step = steps[stepIdx];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStepIdx((s) => Math.min(steps.length - 1, s + 1)), 2200);
    return () => window.clearTimeout(id);
  }, [playing, stepIdx, steps.length]);

  const switchMode = (next: 'business' | 'tech') => {
    setMode(next);
    setStepIdx(0);
    setPlaying(false);
  };

  return (
    <div className="viz-root" aria-label="Interactive lesson preview">
      <div className="viz-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
            <span className="tag tag-accent mono">Interactive preview</span>
            <span className="tag mono">Guided walkthrough</span>
            <span className="mono tabular" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
              Step {stepIdx + 1} / {steps.length}
            </span>
          </div>
          <h3 className="viz-title">
            {mode === 'business' ? 'From an idea to your first paying users' : 'Hiring a tech team on a ₹0 / equity budget'}
          </h3>
        </div>

        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }} role="tablist" aria-label="Preview topic">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'business'}
            aria-pressed={mode === 'business'}
            className="chip"
            onClick={() => switchMode('business')}
          >
            Business Example
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'tech'}
            aria-pressed={mode === 'tech'}
            className="chip"
            onClick={() => switchMode('tech')}
          >
            Hiring a Team
          </button>
        </div>
      </div>

      <div className="viz-body" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div className="split-2" style={{ alignItems: 'center' }}>
          {/* Visual Flow Stage */}
          <div className="glimpse-stage">
            <div className="glimpse-node-row">
              {step.nodes.map((n, i) => (
                <div key={n.label} className={`glimpse-node state-${n.state}`}>
                  <span className="mono tabular" style={{ fontSize: '0.62rem', opacity: 0.68 }}>0{i + 1}</span>
                  <strong style={{ fontSize: '0.9rem' }}>{n.label}</strong>
                  <span style={{ fontSize: '0.72rem', opacity: 0.8 }}>{n.sub}</span>
                </div>
              ))}
            </div>
            <div className="mono" style={{ fontSize: '0.72rem', color: '#d4f25f', textAlign: 'center', lineHeight: 1.45 }}>
              {step.caption}
            </div>
            <div className="mono" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', fontSize: '0.64rem', color: 'rgba(255,255,255,0.72)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '3px', border: '2px solid #d4f25f' }} /> Current step
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '3px', border: '2px solid #34d399' }} /> Completed
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <span style={{ width: '9px', height: '9px', borderRadius: '3px', border: '2px solid rgba(255,255,255,0.28)' }} /> Up next
              </span>
            </div>
          </div>

          {/* Plain-English Explanation + Controls */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <div className="panel-subtle" style={{ borderLeft: '4px solid var(--accent)' }}>
              <h4 className="display" style={{ fontSize: '1.08rem', fontWeight: 700 }}>{step.title}</h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--ink-secondary)', marginTop: '6px', lineHeight: 1.55 }}>
                {step.sentence}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="group" aria-label="Preview controls">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={stepIdx === 0}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((s) => Math.max(0, s - 1));
                }}
              >
                <ChevronLeft size={14} /> Back
              </button>
              <button
                type="button"
                className="btn btn-accent btn-sm"
                onClick={() => {
                  if (stepIdx >= steps.length - 1 && !playing) {
                    setStepIdx(0);
                    setPlaying(true);
                  } else {
                    setPlaying((p) => !p);
                  }
                }}
              >
                {playing ? <Pause size={14} /> : <Play size={14} />}
                {playing ? 'Pause' : 'Play'}
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={stepIdx >= steps.length - 1}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx((s) => Math.min(steps.length - 1, s + 1));
                }}
              >
                Next <ChevronRight size={14} />
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(0);
                }}
              >
                <RotateCcw size={14} /> Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
