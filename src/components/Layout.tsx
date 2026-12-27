import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  CalendarCheck2,
  Check,
  Code2,
  Compass,
  Cpu,
  FolderKanban,
  GraduationCap,
  Home,
  LayoutGrid,
  LineChart,
  LogOut,
  Menu,
  Newspaper,
  Palette,
  Search,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { THEMES, type DemoUser, type RouteView, type ThemeId } from '../types/atlas';
import { ATLAS_COUNTS } from '../data';
import { ALL_WORKFLOWS } from '../data/workflows';
import { navigate } from '../lib/router';
import { BrandMark } from './BrandMark';

interface LayoutProps {
  route: RouteView;
  theme: ThemeId;
  demoUser: DemoUser | null;
  completedCount: number;
  onSelectTheme: (theme: ThemeId) => void;
  onOpenSearch: () => void;
  onSignOut: () => void;
  children: ReactNode;
}

interface NavDef {
  label: string;
  key: string;
  matchViews: RouteView['view'][];
  target: RouteView;
  icon: typeof Home;
  badge?: number;
}

interface NavGroup {
  heading: string;
  items: NavDef[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    heading: 'Start Here',
    items: [
      { label: 'Overview', key: 'home', matchViews: ['home'], target: { view: 'home' }, icon: LayoutGrid },
      { label: 'Learn & Paths', key: 'learn', matchViews: ['learn', 'path'], target: { view: 'learn' }, icon: Compass },
      { label: 'Roadmaps', key: 'atlas', matchViews: ['atlas'], target: { view: 'atlas', nodeId: 'school-cs-dsa' }, icon: Home, badge: ATLAS_COUNTS.schools },
    ],
  },
  {
    heading: 'Teaching Studios',
    items: [
      { label: 'Workflows', key: 'workflows', matchViews: ['workflows'], target: { view: 'workflows', wfId: 'system-api' }, icon: Workflow, badge: ALL_WORKFLOWS.length },
      { label: 'Visual Labs', key: 'labs', matchViews: ['labs'], target: { view: 'labs', labId: 'algo-player' }, icon: Cpu, badge: ATLAS_COUNTS.labs },
      { label: 'Languages', key: 'languages', matchViews: ['languages'], target: { view: 'languages', tab: 'languages' }, icon: Code2, badge: ATLAS_COUNTS.languages },
      { label: '30-Day Sprint', key: 'sprint', matchViews: ['sprint'], target: { view: 'sprint', tab: 'sprint' }, icon: CalendarCheck2, badge: 28 },
      { label: 'Prompt Studio', key: 'prompts', matchViews: ['prompts'], target: { view: 'prompts', category: 'All' }, icon: Sparkles, badge: ATLAS_COUNTS.prompts },
    ],
  },
  {
    heading: 'Builder Hub',
    items: [
      { label: 'My Progress', key: 'progress', matchViews: ['progress'], target: { view: 'progress' }, icon: LineChart },
      { label: 'Dispatches', key: 'dispatches', matchViews: ['dispatches'], target: { view: 'dispatches' }, icon: Newspaper },
      { label: 'Toolkit', key: 'resources', matchViews: ['resources'], target: { view: 'resources' }, icon: FolderKanban },
      { label: 'Community', key: 'community', matchViews: ['community'], target: { view: 'community' }, icon: GraduationCap },
    ],
  },
];

const FLAT_NAV: NavDef[] = NAV_GROUPS.flatMap((g) => g.items);

export function Layout({
  route,
  theme,
  demoUser,
  completedCount,
  onSelectTheme,
  onOpenSearch,
  onSignOut,
  children,
}: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const themeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!themeOpen) return;
    const onClick = (e: MouseEvent) => {
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) {
        setThemeOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setThemeOpen(false);
    };
    window.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('mousedown', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [themeOpen]);

  const currentTheme = THEMES.find((t) => t.id === theme) ?? THEMES[0];
  const go = (target: RouteView) => {
    setMobileOpen(false);
    navigate(target);
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Left Contrast Navigation Rail — All Teaching Studios Restored */}
      <aside className="sidebar-rail" aria-label="Workspace Navigation">
        <a
          href="#/"
          className="rail-brand"
          onClick={(e) => {
            e.preventDefault();
            go({ view: 'landing' });
          }}
        >
          <BrandMark size={28} />
          <span className="rail-brand-text">foundersdesk</span>
        </a>

        <nav className="rail-nav-groups" aria-label="Primary">
          {NAV_GROUPS.map((group) => (
            <div key={group.heading} className="rail-group">
              <div className="rail-group-label">{group.heading}</div>
              <div className="rail-nav">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = item.matchViews.includes(route.view);
                  return (
                    <button
                      key={item.key}
                      type="button"
                      className={`rail-link ${active ? 'active' : ''}`}
                      aria-current={active ? 'page' : undefined}
                      onClick={() => go(item.target)}
                    >
                      <span className="rail-link-left">
                        <Icon size={16} />
                        {item.label}
                      </span>
                      {item.badge !== undefined && <span className="rail-count">{item.badge}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <section className="rail-promo" aria-label="Cohort 01 Membership">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong className="display" style={{ fontSize: '0.92rem' }}>Founder School</strong>
            <BrandMark size={22} />
          </div>
          <p style={{ fontSize: '0.73rem', lineHeight: 1.4, opacity: 0.85 }}>
            See how it works. Build what lasts. Deep cohorts mapped onto every node.
          </p>
          <button type="button" className="rail-promo-btn" onClick={() => go({ view: 'community' })}>
            Join Cohort 01
          </button>
        </section>
      </aside>

      {/* Rounded Workspace Surface */}
      <div className="workspace-frame">
        <header className="topbar">
          <div className="topbar-left">
            <a
              href="#/"
              className="topbar-mobile-brand"
              onClick={(e) => {
                e.preventDefault();
                go({ view: 'landing' });
              }}
            >
              <BrandMark size={26} />
              <span className="topbar-mobile-brand-text">Founder’s Desk</span>
            </a>

            <div className="topbar-greeting">
              <span className="avatar-pill">
                {(demoUser?.name ?? 'FD').slice(0, 2).toUpperCase()}
              </span>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  {demoUser?.name ?? 'Builder Workspace'}
                </div>
                <div className="mono tabular" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                  {demoUser ? `${demoUser.track} · ` : ''}{completedCount}/{ATLAS_COUNTS.nodes} mastered
                </div>
              </div>
            </div>
          </div>

          <div className="topbar-right">
            <button type="button" className="search-pill" onClick={onOpenSearch} aria-label="Search Atlas">
              <Search size={15} />
              <span className="search-pill-text">Search topics, labs, code...</span>
              <span className="kbd">⌘K</span>
            </button>

            {/* 6-Theme Switcher (3 Light + 3 Dark) */}
            <div ref={themeRef} style={{ position: 'relative' }}>
              <button
                type="button"
                className="theme-btn"
                aria-expanded={themeOpen}
                aria-haspopup="menu"
                onClick={() => setThemeOpen((v) => !v)}
              >
                <Palette size={15} />
                <span className="search-pill-text">{currentTheme.name}</span>
                <span className="swatch-row">
                  <span className="swatch-dot" style={{ background: currentTheme.swatches[1] }} />
                  <span className="swatch-dot" style={{ background: currentTheme.swatches[2] }} />
                </span>
              </button>

              {themeOpen && (
                <div className="theme-popover" role="menu" aria-label="Choose color theme">
                  <div className="mono" style={{ fontSize: '0.66rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--ink-muted)', padding: '2px 8px 6px' }}>
                    Light Themes (3)
                  </div>
                  {THEMES.filter((t) => t.mode === 'light').map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="menuitem"
                      className={`theme-option ${theme === t.id ? 'active' : ''}`}
                      onClick={() => {
                        onSelectTheme(t.id);
                        setThemeOpen(false);
                      }}
                    >
                      <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span>{t.name}</span>
                        <span style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', fontWeight: 400 }}>{t.note}</span>
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <span className="swatch-row">
                          {t.swatches.map((hex) => (
                            <span key={hex} className="swatch-dot" style={{ background: hex }} />
                          ))}
                        </span>
                        {theme === t.id && <Check size={14} />}
                      </span>
                    </button>
                  ))}

                  <div className="mono" style={{ fontSize: '0.66rem', textTransform: 'uppercase', letterSpacing: '0.07em', color: 'var(--ink-muted)', padding: '10px 8px 6px', marginTop: '4px', borderTop: '1px solid var(--border-hairline)' }}>
                    Dark Themes (3)
                  </div>
                  {THEMES.filter((t) => t.mode === 'dark').map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      role="menuitem"
                      className={`theme-option ${theme === t.id ? 'active' : ''}`}
                      onClick={() => {
                        onSelectTheme(t.id);
                        setThemeOpen(false);
                      }}
                    >
                      <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span>{t.name}</span>
                        <span style={{ fontSize: '0.68rem', color: 'var(--ink-muted)', fontWeight: 400 }}>{t.note}</span>
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                        <span className="swatch-row">
                          {t.swatches.map((hex) => (
                            <span key={hex} className="swatch-dot" style={{ background: hex }} />
                          ))}
                        </span>
                        {theme === t.id && <Check size={14} />}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {demoUser ? (
              <button
                type="button"
                className="circle-btn"
                onClick={onSignOut}
                title="Sign out back to Landing Page"
                aria-label="Sign out"
              >
                <LogOut size={15} />
              </button>
            ) : (
              <button type="button" className="btn btn-primary btn-sm" onClick={() => navigate({ view: 'auth', mode: 'login' })}>
                Login
              </button>
            )}

            <button
              type="button"
              className="circle-btn mobile-menu-btn"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </header>

        {mobileOpen && (
          <nav className="mobile-nav-drawer" aria-label="Mobile Navigation">
            {FLAT_NAV.map((item) => {
              const Icon = item.icon;
              const active = item.matchViews.includes(route.view);
              return (
                <button
                  key={item.key}
                  type="button"
                  className={`rail-link ${active ? 'active' : ''}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => go(item.target)}
                >
                  <span className="rail-link-left">
                    <Icon size={15} />
                    {item.label}
                  </span>
                  {item.badge !== undefined && <span className="rail-count">{item.badge}</span>}
                </button>
              );
            })}
          </nav>
        )}

        <div id="main-content" tabIndex={-1} style={{ outline: 'none', minWidth: 0 }}>
          {children}
        </div>

        <footer className="workspace-footer">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <strong>Founder’s Desk</strong>
            <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>See how it works. Build what lasts.</span>
            <button type="button" className="crumb-btn" onClick={() => go({ view: 'landing' })}>Landing</button>
            <button type="button" className="crumb-btn" onClick={() => go({ view: 'learn' })}>Learn &amp; Paths</button>
            <button type="button" className="crumb-btn" onClick={() => go({ view: 'progress' })}>My Progress</button>
            <button type="button" className="crumb-btn" onClick={() => go({ view: 'community' })}>Community</button>
          </div>
          <span className="mono" style={{ fontSize: '0.72rem' }}>
            Draft &amp; UNVERIFIED outputs labeled · Local browser storage
          </span>
        </footer>
      </div>
    </div>
  );
}
