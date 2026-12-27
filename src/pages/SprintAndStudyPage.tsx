import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown } from 'lucide-react';
import {
  ESSAY_TOPICS,
  GLOSSARY_TERMS,
  JAVA_DSA_22_TABLE,
  SPRINT_DAYS,
  STUDY_QUIZ,
  TARGET_COMPANIES,
  VIDEO_COURSES,
} from '../data/sprintAndStudy';
import { loadSprintDays, saveSprintDays } from '../lib/storage';
import { navigate } from '../lib/router';

interface SprintAndStudyPageProps {
  tab: 'sprint' | 'dsa-table' | 'quiz' | 'glossary' | 'videos';
}

export function SprintAndStudyPage({ tab }: SprintAndStudyPageProps) {
  const [doneIds, setDoneIds] = useState<string[]>(() => loadSprintDays().value);
  const [weekFilter, setWeekFilter] = useState<0 | 1 | 2 | 3 | 4>(0);
  const [openQuiz, setOpenQuiz] = useState<number | null>(0);
  const [glossaryQuery, setGlossaryQuery] = useState('');

  const doneSet = useMemo(() => new Set(doneIds), [doneIds]);
  const toggleDay = (id: string) => {
    setDoneIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveSprintDays(next);
      return next;
    });
  };

  const visibleDays = weekFilter === 0 ? SPRINT_DAYS : SPRINT_DAYS.filter((d) => d.week === weekFilter);
  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY_TERMS;
    return GLOSSARY_TERMS.filter((g) => `${g.term} ${g.def}`.toLowerCase().includes(q));
  }, [glossaryQuery]);

  return (
    <main className="page-pad" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <header>
        <p className="eyebrow">NotebookLM Vault · Integrated Study Hub</p>
        <h1 className="display" style={{ fontSize: 'clamp(1.7rem, 2.8vw, 2.25rem)', fontWeight: 700, letterSpacing: '-0.025em' }}>
          30-Day SDE-1 Sprint, DSA Table &amp; Study Vault
        </h1>
        <p style={{ color: 'var(--ink-muted)', marginTop: '4px', fontSize: '0.9rem', maxWidth: '68ch' }}>
          Pulled directly from your 69-source NotebookLM: 28-day interview sprint, 22-row Java DSA table, 10-question quiz, 5 essays, {GLOSSARY_TERMS.length}-term A–Z glossary, and 11 curated video course summaries.
        </p>
      </header>

      <div className="tab-bar" role="tablist" aria-label="Study Hub sections">
        {(
          [
            ['sprint', `30-Day Sprint (${doneIds.length}/28)`],
            ['dsa-table', '22-Row Java DSA'],
            ['quiz', 'Quiz & Essays'],
            ['glossary', `Glossary (${GLOSSARY_TERMS.length})`],
            ['videos', `Videos (${VIDEO_COURSES.length})`],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            className="tab-btn"
            aria-selected={tab === id}
            onClick={() => navigate({ view: 'sprint', tab: id })}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'sprint' && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div className="bento-card split-2" style={{ alignItems: 'center' }}>
            <div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', marginBottom: '6px' }}>
                DAILY 5-HOUR RULE SPLIT
              </div>
              <div style={{ display: 'flex', height: '14px', borderRadius: '99px', overflow: 'hidden', gap: '2px', marginBottom: '8px' }}>
                <div style={{ width: '30%', background: 'var(--accent)' }} title="1.5h Concept Learning" />
                <div style={{ width: '50%', background: 'var(--accent-secondary)' }} title="2.5h Coding Problems" />
                <div style={{ width: '20%', background: 'var(--ink-primary)' }} title="1h Review & Explain" />
              </div>
              <div className="mono" style={{ fontSize: '0.72rem', display: 'flex', gap: '14px', flexWrap: 'wrap', color: 'var(--ink-secondary)' }}>
                <span>1.5h Concept</span><span>2.5h Coding (20m cap)</span><span>1h Review</span>
              </div>
            </div>
            <div>
              <div className="mono" style={{ fontSize: '0.7rem', color: 'var(--ink-muted)', marginBottom: '6px' }}>TARGET COMPANIES</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {TARGET_COMPANIES.map((c) => <span key={c} className="tag">{c}</span>)}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {([0, 1, 2, 3, 4] as const).map((w) => (
              <button key={w} type="button" className="chip" aria-pressed={weekFilter === w} onClick={() => setWeekFilter(w)}>
                {w === 0 ? 'All 28 Days' : `Week ${w}`}
              </button>
            ))}
          </div>

          <div className="directory-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Done</th>
                  <th>Day</th>
                  <th>Topic</th>
                  <th>Problems / Drills</th>
                  <th>Deliverable</th>
                </tr>
              </thead>
              <tbody>
                {visibleDays.map((d) => {
                  const checked = doneSet.has(d.id);
                  return (
                    <tr key={d.id} className="clickable" onClick={() => toggleDay(d.id)} style={{ opacity: checked ? 0.72 : 1 }}>
                      <td>
                        <CheckCircle2 size={18} style={{ color: checked ? 'var(--ok)' : 'var(--border-strong)' }} />
                      </td>
                      <td className="mono tabular"><strong>D{String(d.day).padStart(2, '0')}</strong> <span style={{ color: 'var(--ink-muted)' }}>W{d.week}</span></td>
                      <td><strong>{d.topic}</strong></td>
                      <td className="mono" style={{ fontSize: '0.78rem' }}>{d.problems}</td>
                      <td style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>{d.deliverable}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {tab === 'dsa-table' && (
        <div className="directory-table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Definition</th>
                <th>Complexity</th>
                <th>Key Ops</th>
                <th>Applications</th>
                <th>Java Impl</th>
              </tr>
            </thead>
            <tbody>
              {JAVA_DSA_22_TABLE.map((r) => (
                <tr key={r.topic}>
                  <td><strong>{r.topic}</strong></td>
                  <td style={{ fontSize: '0.82rem' }}>{r.definition}</td>
                  <td className="mono tabular" style={{ fontSize: '0.75rem' }}>{r.timeComplexity}</td>
                  <td className="mono" style={{ fontSize: '0.74rem' }}>{r.ops}</td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)' }}>{r.applications}</td>
                  <td className="mono" style={{ fontSize: '0.74rem' }}>{r.javaImpl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'quiz' && (
        <section className="split-2" style={{ alignItems: 'start' }}>
          <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="panel-title">10-Question DS, ML &amp; Android Quiz</h2>
            {STUDY_QUIZ.map((item, idx) => {
              const open = openQuiz === idx;
              return (
                <div key={item.q} style={{ border: '1px solid var(--border-hairline)', borderRadius: '10px', overflow: 'hidden' }}>
                  <button
                    type="button"
                    onClick={() => setOpenQuiz(open ? null : idx)}
                    style={{ width: '100%', padding: '11px 13px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', textAlign: 'left', fontWeight: 600, fontSize: '0.84rem', background: open ? 'var(--bg-subtle)' : 'var(--bg-surface)' }}
                  >
                    <span>{idx + 1}. {item.q}</span>
                    <ChevronDown size={14} style={{ transform: open ? 'rotate(180deg)' : 'none', flexShrink: 0 }} />
                  </button>
                  {open && (
                    <p style={{ padding: '11px 13px', fontSize: '0.82rem', color: 'var(--ink-secondary)', borderTop: '1px solid var(--border-hairline)' }}>
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <h2 className="panel-title">5 Long-Form Essay Prompts</h2>
            {ESSAY_TOPICS.map((e) => (
              <article key={e.title} className="panel-subtle">
                <strong style={{ fontSize: '0.88rem' }}>{e.title}</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', marginTop: '4px' }}>{e.focus}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === 'glossary' && (
        <section style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <input
            type="search"
            className="input"
            placeholder="Filter terms (e.g. SMOTE, PCA, VIF, Data Leakage)..."
            value={glossaryQuery}
            onChange={(e) => setGlossaryQuery(e.target.value)}
            style={{ maxWidth: '380px' }}
          />
          <div className="child-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))' }}>
            {filteredGlossary.map((g) => (
              <article key={g.term} className="bento-card" style={{ padding: '16px' }}>
                <strong className="display" style={{ fontSize: '0.95rem' }}>{g.term}</strong>
                <p style={{ fontSize: '0.8rem', color: 'var(--ink-secondary)', marginTop: '4px' }}>{g.def}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {tab === 'videos' && (
        <section className="child-grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {VIDEO_COURSES.map((v) => (
            <article key={v.title} className="bento-card" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                {v.tags.map((t) => <span key={t} className="tag tag-accent">{t}</span>)}
              </div>
              <h3 className="display" style={{ fontSize: '1rem', fontWeight: 700, lineHeight: 1.3 }}>{v.title}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--ink-secondary)' }}>{v.summary}</p>
              <span className="mono" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', marginTop: 'auto' }}>
                Indexed from your NotebookLM sources (transcript-backed)
              </span>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}
