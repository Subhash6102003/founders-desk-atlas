import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  CalendarCheck2,
  Check,
  Code2,
  Compass,
  Cpu,
  FolderKanban,
  GraduationCap,
  LayoutGrid,
  LogOut,
  Menu,
  Newspaper,
  Palette,
  PlayCircle,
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
  view: RouteView['view'];
  target: RouteView;
  icon: typeof LayoutGrid;
  badge?: number;
}

const NAV_ITEMS: NavDef[] = [
  { label: 'Overview', view: 'home', target: { view: 'home' }, icon: LayoutGrid },
  { label: 'Workflows', view: 'workflows', target: { view: 'workflows', wfId: 'system-api' }, icon: Workflow, badge: ALL_WORKFLOWS.length },
  { label: 'Roadmaps', view: 'atlas', target: { view: 'atlas', nodeId: 'school-cs-dsa' }, icon: Compass, badge: ATLAS_COUNTS.schools },
  { label: 'Visual Labs', view: 'labs', target: { view: 'labs', labId: 'algo-player' }, icon: Cpu, badge: ATLAS_COUNTS.labs },
  { label: '30-Day Sprint', view: 'sprint', target: { view: 'sprint', tab: 'sprint' }, icon: CalendarCheck2 },
  { label: 'Languages', view: 'languages', target: { view: 'languages', tab: 'languages' }, icon: Code2 },
  { label: 'Prompt Studio', view: 'prompts', target: { view: 'prompts', category: 'All' }, icon: Sparkles },
  { label: 'Dispatches', view: 'dispatches', target: { view: 'dispatches' }, icon: Newspaper },
  { label: 'Toolkit', view: 'resources', target: { view: 'resources' }, icon: FolderKanban },
  { label: 'Founder School', view: 'community', target: { view: 'community' }, icon: GraduationCap },
];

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
      {/* Left Contrast Navigation Rail */}
      <aside className="sidebar-rail" aria-label="Workspace Navigation">
        <a
          href="#/"
          className="rail-brand"
          onClick={(e) => {
            e.preventDefault();
            go({ view: 'home' });
          }}
        >
          <BrandMark size={28} />
          <span className="rail-brand-text">foundersdesk</span>
        </a>

        <nav className="rail-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = route.view === item.view;
            return (
              <button
                key={item.view}
                type="button"
                className={`rail-link ${active ? 'active' : ''}`}
                aria-current={active ? 'page' : undefined}
                onClick={() => go(item.target)}
              >
                <span className="rail-link-left">
                  <Icon size={17} />
                  {item.label}
                </span>
                {item.badge !== undefined && <span className="rail-count">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="rail-nav" style={{ marginTop: '8px' }}>
          <span className="mono" style={{ fontSize: '0.64rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--rail-muted)', padding: '0 14px 4px' }}>
            Quick Jump
          </span>
          <button type="button" className="rail-link" onClick={() => go({ view: 'labs', labId: 'algo-player' })}>
            <span className="rail-link-left">
              <PlayCircle size={16} />
              Algorithm Player
            </span>
          </button>
          <button type="button" className="rail-link" onClick={() => go({ view: 'labs', labId: 'system-evolution' })}>
            <span className="rail-link-left">
              <Compass size={16} />
              Scale Evolution
            </span>
          </button>
        </div>

        {/* Minimalist Cohort Promo Card */}
        <section className="rail-promo" aria-label="Cohort 01 Membership">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong className="display" style={{ fontSize: '0.95rem' }}>Founder School</strong>
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <rect x="3" y="3" width="10" height="10" rx="3" fill="#141517" />
              <circle cx="21" cy="8" r="5" fill="#141517" fillOpacity="0.28" />
              <rect x="3" y="16" width="22" height="9" rx="4" fill="#141517" fillOpacity="0.16" />
            </svg>
          </div>
          <p style={{ fontSize: '0.76rem', lineHeight: 1.45, opacity: 0.85 }}>
            Deep video solutions, weekly reviews &amp; partner courses mapped onto every node.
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
                go({ view: 'home' });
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
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.view}
                  type="button"
                  className={`rail-link ${route.view === item.view ? 'active' : ''}`}
                  onClick={() => go(item.target)}
                >
                  <span className="rail-link-left">
                    <Icon size={15} />
                    {item.label}
                  </span>
                </button>
              );
            })}
          </nav>
        )}

        {children}

        <footer className="workspace-footer">
          <span>
            <strong>Founder’s Desk</strong> · Visual CS, System Design, AI &amp; Builder Atlas · 6 Themes (3 Light · 3 Dark)
          </span>
          <span className="mono" style={{ fontSize: '0.72rem' }}>
            All simulator numbers clearly labeled as illustrative models
          </span>
        </footer>
      </div>
    </div>
  );
}
