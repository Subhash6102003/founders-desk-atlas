import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  BookOpen,
  Check,
  GraduationCap,
  LayoutGrid,
  Lightbulb,
  LogOut,
  Menu,
  Palette,
  Users,
  X,
} from 'lucide-react';
import { THEMES, type DemoUser, type RouteView, type ThemeId } from '../types/atlas';
import { FOUNDER_LESSONS } from '../data/founderCurriculum';
import { navigate } from '../lib/router';
import { BrandMark } from './BrandMark';

interface LayoutProps {
  route: RouteView;
  theme: ThemeId;
  demoUser: DemoUser | null;
  lessonsDoneCount: number;
  onSelectTheme: (theme: ThemeId) => void;
  onSignOut: () => void;
  children: ReactNode;
}

interface NavItem {
  label: string;
  key: 'overview' | 'learn' | 'idea' | 'teams' | 'community';
  matchViews: RouteView['view'][];
  target: RouteView;
  icon: typeof LayoutGrid;
}

const FOUNDER_NAV: NavItem[] = [
  { label: 'Overview', key: 'overview', matchViews: ['home', 'progress'], target: { view: 'home' }, icon: LayoutGrid },
  { label: 'Learn', key: 'learn', matchViews: ['learn'], target: { view: 'learn' }, icon: BookOpen },
  { label: 'My Idea & Standup', key: 'idea', matchViews: ['idea'], target: { view: 'idea' }, icon: Lightbulb },
  { label: 'Teams & Projects', key: 'teams', matchViews: ['teams'], target: { view: 'teams' }, icon: Users },
  { label: 'Community', key: 'community', matchViews: ['community'], target: { view: 'community' }, icon: GraduationCap },
];

export function Layout({
  route,
  theme,
  demoUser,
  lessonsDoneCount,
  onSelectTheme,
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

      {/* Calm 5-Room Founder's Desk Rail */}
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
          <div className="rail-group">
            <div className="rail-group-label">Founder Workspace</div>
            <div className="rail-nav">
              {FOUNDER_NAV.map((item) => {
                const Icon = item.icon;
                const active = item.matchViews.includes(route.view);
                return (
                  <button
                    key={item.key}
                    type="button"
                    className={`rail-link ${active ? 'active' : ''}`}
                    style={{ minHeight: '42px', padding: '9px 14px' }}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => go(item.target)}
                  >
                    <span className="rail-link-left">
                      <Icon size={17} />
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </nav>

        <section className="rail-promo" aria-label="List Your Project">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <strong className="display" style={{ fontSize: '0.94rem' }}>Need a Team?</strong>
            <BrandMark size={22} />
          </div>
          <p style={{ fontSize: '0.75rem', lineHeight: 1.45, opacity: 0.86 }}>
            List your idea with ₹0/equity, rev share, or paid payout — and set your own test to vet partners.
          </p>
          <button type="button" className="rail-promo-btn" onClick={() => go({ view: 'teams' })}>
            Open Teams &amp; Projects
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
              <span className="topbar-mobile-brand-text">foundersdesk</span>
            </a>

            <div className="topbar-greeting">
              <span className="avatar-pill">
                {(demoUser?.name ?? 'FD').slice(0, 2).toUpperCase()}
              </span>
              <div style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                  {demoUser?.name ?? 'Founder Workspace'}
                </div>
                <div className="mono tabular" style={{ fontSize: '0.68rem', color: 'var(--ink-muted)' }}>
                  {demoUser ? `${demoUser.track} · ` : ''}{lessonsDoneCount}/{FOUNDER_LESSONS.length} skills gained
                </div>
              </div>
            </div>
          </div>

          <div className="topbar-right">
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

            <button
              type="button"
              className="circle-btn"
              onClick={onSignOut}
              title="Sign out back to Landing Page"
              aria-label="Sign out"
            >
              <LogOut size={15} />
            </button>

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
            {FOUNDER_NAV.map((item) => {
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
            <strong>foundersdesk</strong>
            <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>Turn an idea into a company.</span>
          </div>
          <span className="mono" style={{ fontSize: '0.72rem' }}>
            Local browser storage demo · Draft lessons labeled honestly
          </span>
        </footer>
      </div>
    </div>
  );
}
