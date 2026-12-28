import { useState, type FormEvent } from 'react';
import { CheckCircle2, ChevronDown, Plus, Trash2, X } from 'lucide-react';
import type { CompModel, FounderIdea, IdeaStage, ProjectListing, TeamApplication } from '../types/atlas';
import { STARTER_PROJECT_LISTINGS } from '../data/founderStarterTeams';

interface TeamsProjectsPageProps {
  idea: FounderIdea | null;
  customListings: ProjectListing[];
  onSaveCustomListings: (items: ProjectListing[]) => void;
  applications: TeamApplication[];
  onSaveApplications: (apps: TeamApplication[]) => void;
  defaultUserName: string;
}

const COMP_MODELS: CompModel[] = [
  'Zero Budget / Equity',
  'Partner / Rev Share',
  'Equity + Payout',
  'Paid Payout',
];
const STAGES: IdeaStage[] = ['Idea', 'Validated', 'Pilot / MVP', 'First Customers', 'Revenue'];
const ROLE_PRESETS = [
  'Tech Team / Developer',
  'Technical Co-founder',
  'Marketing / Growth Partner',
  'Sales Partner',
  'Product / Designer',
  'Operations / Finance',
];

const TERMS_ROWS = [
  ['Zero Budget / Equity', 'Co-founder building long term', '₹0', 'Use written vesting, never lump-sum Day 1'],
  ['Partner / Rev Share', 'Sales or marketing bringing orders', '₹0', 'Tie share to collected net profit'],
  ['Equity + Payout', 'Small cash + long-term builder', 'Low', 'Define milestones and IP ownership clearly'],
  ['Paid Payout', 'Scoped contract or store setup', 'Fixed', 'Own your domain & payment logins first'],
];

/** Room 4: Optional Teams & Projects board. Private ideas are NEVER pre-filled unless the user explicitly clicks import. */
export function TeamsProjectsPage({
  idea,
  customListings,
  onSaveCustomListings,
  applications,
  onSaveApplications,
  defaultUserName,
}: TeamsProjectsPageProps) {
  const [viewTab, setViewTab] = useState<'browse' | 'post' | 'apps'>('browse');
  const [compFilter, setCompFilter] = useState<'All' | CompModel>('All');
  const [applyTarget, setApplyTarget] = useState<ProjectListing | null>(null);

  // Blank by default so private Idea Canvas data never leaks into this form automatically
  const [title, setTitle] = useState('');
  const [bizType, setBizType] = useState('E-commerce / D2C');
  const [stage, setStage] = useState<IdeaStage>('Idea');
  const [compModel, setCompModel] = useState<CompModel>('Zero Budget / Equity');
  const [budgetLabel, setBudgetLabel] = useState('₹0 cash, equity / partner share');
  const [selectedRoles, setSelectedRoles] = useState<string[]>(['Tech Team / Developer']);
  const [summary, setSummary] = useState('');
  const [phase1Qual, setPhase1Qual] = useState('Relevant skill proof or completed lesson pillar.');
  const [phase2Test, setPhase2Test] = useState('');
  const [phase3Fit, setPhase3Fit] = useState('Weekly hours, role clarity, and vesting or payout terms.');
  const [postErr, setPostErr] = useState('');
  const [postMsg, setPostMsg] = useState('');

  // Apply modal state
  const [applicantName, setApplicantName] = useState(defaultUserName);
  const [roleApplied, setRoleApplied] = useState('');
  const [qualNote, setQualNote] = useState('');
  const [testResponse, setTestResponse] = useState('');
  const [fitNote, setFitNote] = useState('');
  const [applyErr, setApplyErr] = useState('');
  const [applyMsg, setApplyMsg] = useState('');

  const allListings = [...customListings, ...STARTER_PROJECT_LISTINGS];
  const visibleListings =
    compFilter === 'All' ? allListings : allListings.filter((l) => l.compModel === compFilter);

  const toggleRole = (role: string) => {
    setSelectedRoles((prev) =>
      prev.includes(role) ? prev.filter((r) => r !== role) : [...prev, role]
    );
  };

  const importFromPrivateIdea = () => {
    if (!idea) return;
    setTitle(idea.name);
    setBizType(idea.businessType);
    setStage(idea.stage);
    setSummary(idea.oneLiner);
  };

  const handlePostProject = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return setPostErr('Enter a project name.');
    if (!summary.trim()) return setPostErr('Write a short project summary.');
    if (selectedRoles.length === 0) return setPostErr('Pick at least one role.');
    if (!phase2Test.trim()) return setPostErr('Add a small Phase 2 test.');
    setPostErr('');

    const item: ProjectListing = {
      id: `proj-${Date.now()}`,
      title: title.trim(),
      businessType: bizType,
      stage,
      budgetLabel: budgetLabel.trim() || compModel,
      compModel,
      rolesNeeded: selectedRoles,
      summary: summary.trim(),
      phase1Qual: phase1Qual.trim(),
      phase2Test: phase2Test.trim(),
      phase3Fit: phase3Fit.trim(),
      ownerLabel: `${defaultUserName} (Saved locally)`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    onSaveCustomListings([item, ...customListings]);
    setTitle('');
    setSummary('');
    setPhase2Test('');
    setPostMsg('Project published locally.');
    setViewTab('browse');
    window.setTimeout(() => setPostMsg(''), 3000);
  };

  const openApply = (listing: ProjectListing) => {
    setApplyTarget(listing);
    setRoleApplied(listing.rolesNeeded[0] ?? 'Partner');
    setQualNote('');
    setTestResponse('');
    setFitNote('');
    setApplyErr('');
    setApplyMsg('');
  };

  const handleApply = (e: FormEvent) => {
    e.preventDefault();
    if (!applyTarget) return;
    if (!applicantName.trim()) return setApplyErr('Enter your name.');
    if (!qualNote.trim()) return setApplyErr('Complete Phase 1.');
    if (!testResponse.trim()) return setApplyErr('Complete Phase 2 test.');
    setApplyErr('');

    const app: TeamApplication = {
      id: `app-${Date.now()}`,
      listingId: applyTarget.id,
      listingTitle: applyTarget.title,
      applicantName: applicantName.trim(),
      roleApplied,
      qualNote: qualNote.trim(),
      testResponse: testResponse.trim(),
      fitNote: fitNote.trim() || 'To discuss on call',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    onSaveApplications([app, ...applications]);
    setApplyMsg('Application saved locally.');
    setApplyTarget(null);
    setViewTab('apps');
  };

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap' }}>
        <div style={{ maxWidth: '62ch' }}>
          <p className="eyebrow">Teams &amp; Projects · Optional</p>
          <h1 className="display" style={{ fontSize: 'clamp(1.75rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
            Find partners or join a project
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: '0.9rem', marginTop: '4px' }}>
            Just here to learn? You never need to post anything here. Use this board only when you want a co-founder, partner, or team.
          </p>
        </div>

        <button type="button" className="btn btn-primary btn-sm" onClick={() => setViewTab('post')}>
          <Plus size={14} /> Post a Project
        </button>
      </header>

      {/* Clean collapsed-by-default light table instead of dark 3-column box */}
      <details className="terms-guide">
        <summary>
          <span>Deal terms reference (equity, rev share, payout)</span>
          <ChevronDown size={16} style={{ color: 'var(--ink-muted)' }} />
        </summary>
        <div className="directory-table-wrap" style={{ border: 0, borderRadius: 0 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Deal Type</th>
                <th>Best For</th>
                <th>Upfront Cash</th>
                <th>Key Rule</th>
              </tr>
            </thead>
            <tbody>
              {TERMS_ROWS.map(([type, best, cash, rule]) => (
                <tr key={type}>
                  <td><strong>{type}</strong></td>
                  <td style={{ color: 'var(--ink-secondary)' }}>{best}</td>
                  <td className="mono">{cash}</td>
                  <td style={{ color: 'var(--ink-secondary)' }}>{rule}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p style={{ padding: '10px 14px', fontSize: '0.76rem', color: 'var(--ink-muted)', borderTop: '1px solid var(--border-hairline)' }}>
            General reference only, not legal advice. Confirm written agreements with a lawyer in your country.
          </p>
        </div>
      </details>

      {postMsg && (
        <div className="panel-subtle" style={{ borderLeft: '3px solid var(--ok)', fontSize: '0.84rem', color: 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: '6px' }} role="status">
          <CheckCircle2 size={15} /> {postMsg}
        </div>
      )}
      {applyMsg && (
        <div className="panel-subtle" style={{ borderLeft: '3px solid var(--ok)', fontSize: '0.84rem', color: 'var(--ok)', display: 'inline-flex', alignItems: 'center', gap: '6px' }} role="status">
          <CheckCircle2 size={15} /> {applyMsg}
        </div>
      )}

      <div className="tab-bar" role="tablist" aria-label="Teams tabs">
        <button type="button" role="tab" className="tab-btn" aria-selected={viewTab === 'browse'} onClick={() => setViewTab('browse')}>
          Open Projects ({allListings.length})
        </button>
        <button type="button" role="tab" className="tab-btn" aria-selected={viewTab === 'post'} onClick={() => setViewTab('post')}>
          Post a Project
        </button>
        <button type="button" role="tab" className="tab-btn" aria-selected={viewTab === 'apps'} onClick={() => setViewTab('apps')}>
          My Applications ({applications.length})
        </button>
      </div>

      {/* TAB 1: BROWSE */}
      {viewTab === 'browse' && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
            {(['All', ...COMP_MODELS] as const).map((m) => (
              <button key={m} type="button" className="chip" aria-pressed={compFilter === m} onClick={() => setCompFilter(m)}>
                {m}
              </button>
            ))}
          </div>

          <div className="split-2" style={{ gap: '14px' }}>
            {visibleListings.map((item) => (
              <article key={item.id} className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', flexWrap: 'wrap' }}>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <span className="tag tag-accent mono">{item.compModel}</span>
                    <span className="tag mono">{item.stage}</span>
                    {item.isIllustrative && <span className="tag tag-warn mono">Sample</span>}
                  </div>
                  {!item.isIllustrative && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      aria-label="Delete listing"
                      onClick={() => onSaveCustomListings(customListings.filter((x) => x.id !== item.id))}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>

                <div>
                  <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>{item.businessType}</span>
                  <h2 className="display" style={{ fontSize: '1.14rem', fontWeight: 700, marginTop: '2px' }}>{item.title}</h2>
                  <p style={{ fontSize: '0.86rem', color: 'var(--ink-secondary)', marginTop: '6px', lineHeight: 1.5 }}>{item.summary}</p>
                </div>

                <div className="directory-table-wrap">
                  <table className="data-table">
                    <tbody>
                      <tr>
                        <td className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', width: '88px' }}>Terms</td>
                        <td style={{ fontSize: '0.82rem', fontWeight: 600 }}>{item.budgetLabel}</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>Roles</td>
                        <td style={{ fontSize: '0.82rem' }}>{item.rolesNeeded.join(', ')}</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>Phase 1</td>
                        <td style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{item.phase1Qual}</td>
                      </tr>
                      <tr>
                        <td className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)' }}>Phase 2</td>
                        <td style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{item.phase2Test}</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  style={{ width: 'fit-content', marginTop: 'auto' }}
                  onClick={() => openApply(item)}
                >
                  Apply &amp; Take Test
                </button>
              </article>
            ))}
          </div>

          <p className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
            Sample listings are illustrative. Your posts and applications stay strictly on this browser until a live backend is connected.
          </p>
        </section>
      )}

      {/* TAB 2: POST PROJECT (explicit opt-in import only!) */}
      {viewTab === 'post' && (
        <form className="bento-card" style={{ maxWidth: '700px', display: 'flex', flexDirection: 'column', gap: '14px' }} onSubmit={handlePostProject} noValidate>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <h2 className="display" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Post a Project</h2>
            {idea && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={importFromPrivateIdea}>
                Copy from my private Idea Canvas
              </button>
            )}
          </div>

          {postErr && (
            <div className="panel-subtle" style={{ borderLeft: '3px solid var(--bad)', fontSize: '0.82rem', color: 'var(--bad)' }} role="alert">{postErr}</div>
          )}

          <div className="split-2" style={{ gap: '10px' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>Project Name</span>
              <input className="input" type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g., Clean Skincare D2C" />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>Stage</span>
              <select className="select" value={stage} onChange={(e) => setStage(e.target.value as IdeaStage)}>
                {STAGES.map((st) => <option key={st}>{st}</option>)}
              </select>
            </label>
          </div>

          <div className="split-2" style={{ gap: '10px' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>Deal Model</span>
              <select className="select" value={compModel} onChange={(e) => setCompModel(e.target.value as CompModel)}>
                {COMP_MODELS.map((m) => <option key={m}>{m}</option>)}
              </select>
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
              <span>Budget Details</span>
              <input className="input" type="text" value={budgetLabel} onChange={(e) => setBudgetLabel(e.target.value)} placeholder="e.g., ₹0 cash, 15% vested equity" />
            </label>
          </div>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
            <span>Category</span>
            <input className="input" type="text" value={bizType} onChange={(e) => setBizType(e.target.value)} placeholder="E-commerce, Food, Beauty, SaaS..." />
          </label>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '0.8rem' }}>Roles Needed</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {ROLE_PRESETS.map((role) => (
                <button key={role} type="button" className="chip" aria-pressed={selectedRoles.includes(role)} onClick={() => toggleRole(role)}>
                  {role}
                </button>
              ))}
            </div>
          </div>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
            <span>Short Summary</span>
            <textarea className="textarea" rows={3} value={summary} onChange={(e) => setSummary(e.target.value)} placeholder="What you are building and what proof exists so far." />
          </label>

          <div className="panel-subtle" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <strong style={{ fontSize: '0.9rem' }}>Applicant Test (set by your team)</strong>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem' }}>
              <span>Phase 1 · Qualification</span>
              <input className="input" type="text" value={phase1Qual} onChange={(e) => setPhase1Qual(e.target.value)} />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem' }}>
              <span>Phase 2 · Practical Task</span>
              <textarea className="textarea" rows={2} value={phase2Test} onChange={(e) => setPhase2Test(e.target.value)} placeholder="e.g., Outline our checkout flow or pitch 3 launch post ideas." />
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.78rem' }}>
              <span>Phase 3 · Fit &amp; Terms</span>
              <input className="input" type="text" value={phase3Fit} onChange={(e) => setPhase3Fit(e.target.value)} />
            </label>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: 'fit-content' }}>
            Publish Listing (Local)
          </button>
        </form>
      )}

      {/* TAB 3: MY APPLICATIONS */}
      {viewTab === 'apps' && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {applications.length === 0 ? (
            <div className="bento-card">
              <p style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>No applications yet.</p>
            </div>
          ) : (
            applications.map((app) => (
              <article key={app.id} className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
                  <strong>{app.listingTitle}</strong>
                  <span className="tag tag-accent mono">{app.roleApplied}</span>
                </div>
                <span className="mono" style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>{app.createdAt} · {app.applicantName}</span>
                <p style={{ fontSize: '0.84rem' }}><strong>Phase 1:</strong> {app.qualNote}</p>
                <p style={{ fontSize: '0.84rem' }}><strong>Phase 2:</strong> {app.testResponse}</p>
                <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}><strong>Phase 3:</strong> {app.fitNote}</p>
              </article>
            ))
          )}
        </section>
      )}

      {/* Apply Modal */}
      {applyTarget && (
        <div className="backdrop" role="dialog" aria-modal="true" aria-labelledby="apply-title">
          <div className="modal-panel" style={{ padding: '22px', gap: '14px', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
              <div>
                <span className="tag tag-accent mono">{applyTarget.compModel}</span>
                <h2 id="apply-title" className="display" style={{ fontSize: '1.22rem', fontWeight: 700, marginTop: '6px' }}>
                  Apply to {applyTarget.title}
                </h2>
              </div>
              <button type="button" className="circle-btn" onClick={() => setApplyTarget(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>

            {applyErr && (
              <div className="panel-subtle" style={{ borderLeft: '3px solid var(--bad)', fontSize: '0.82rem', color: 'var(--bad)' }} role="alert">{applyErr}</div>
            )}

            <form onSubmit={handleApply} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} noValidate>
              <div className="split-2" style={{ gap: '10px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                  <span>Your Name</span>
                  <input className="input" type="text" value={applicantName} onChange={(e) => setApplicantName(e.target.value)} />
                </label>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                  <span>Role</span>
                  <select className="select" value={roleApplied} onChange={(e) => setRoleApplied(e.target.value)}>
                    {applyTarget.rolesNeeded.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </label>
              </div>

              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span><strong>Phase 1:</strong> {applyTarget.phase1Qual}</span>
                <input className="input" type="text" value={qualNote} onChange={(e) => setQualNote(e.target.value)} placeholder="Completed pillar or proof link" />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span><strong>Phase 2:</strong> {applyTarget.phase2Test}</span>
                <textarea className="textarea" rows={3} value={testResponse} onChange={(e) => setTestResponse(e.target.value)} placeholder="Write your response" />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '0.8rem' }}>
                <span><strong>Phase 3:</strong> {applyTarget.phase3Fit}</span>
                <input className="input" type="text" value={fitNote} onChange={(e) => setFitNote(e.target.value)} placeholder="Availability and terms" />
              </label>

              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '6px' }}>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setApplyTarget(null)}>Cancel</button>
                <button type="submit" className="btn btn-primary btn-sm">Submit Application</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
