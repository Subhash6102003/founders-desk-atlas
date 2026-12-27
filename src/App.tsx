import { useCallback, useEffect, useMemo, useState } from 'react';
import type { DemoUser, DepthLevel, RouteView, ThemeId } from './types/atlas';
import { navigate, parseHash } from './lib/router';
import {
  loadCompleted,
  loadDemoUser,
  loadDepth,
  loadTheme,
  saveCompleted,
  saveDemoUser,
  saveDepth,
  saveTheme,
} from './lib/storage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { CommandPalette } from './components/CommandPalette';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { PathPage } from './pages/PathPage';
import { WorkflowsPage } from './pages/WorkflowsPage';
import { AtlasPage } from './pages/AtlasPage';
import { LabsPage } from './pages/LabsPage';
import { LanguagesPage } from './pages/LanguagesPage';
import { PromptsPage } from './pages/PromptsPage';
import { SprintAndStudyPage } from './pages/SprintAndStudyPage';
import { DispatchesPage } from './pages/DispatchesPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ProgressPage } from './pages/ProgressPage';
import { CommunityPage } from './pages/CommunityPage';

export function App() {
  const [route, setRoute] = useState<RouteView>(() => parseHash(window.location.hash));
  const [theme, setTheme] = useState<ThemeId>(() => loadTheme());
  const [depth, setDepth] = useState<DepthLevel>(() => loadDepth());
  const [demoUser, setDemoUser] = useState<DemoUser | null>(() => loadDemoUser());
  const [searchOpen, setSearchOpen] = useState(false);

  const [completedIds, setCompletedIds] = useState<string[]>(() => loadCompleted().value);
  const completedSet = useMemo(() => new Set(completedIds), [completedIds]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inField =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable);
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === '/' && !inField && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const handleToggleComplete = useCallback((id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveCompleted(next);
      return next;
    });
  }, []);

  const handleResetProgress = useCallback(() => {
    saveCompleted([]);
    setCompletedIds([]);
  }, []);

  const handleDepthChange = useCallback((next: DepthLevel) => {
    setDepth(next);
    saveDepth(next);
  }, []);

  const handleSelectTheme = useCallback((next: ThemeId) => {
    setTheme(next);
  }, []);

  const handleAuthenticated = useCallback((user: DemoUser) => {
    saveDemoUser(user);
    setDemoUser(user);
  }, []);

  const handleSignOut = useCallback(() => {
    saveDemoUser(null);
    setDemoUser(null);
    navigate({ view: 'landing' });
  }, []);

  if (route.view === 'landing') {
    return (
      <ErrorBoundary>
        <LandingPage
          theme={theme}
          demoUser={demoUser}
          onSelectTheme={handleSelectTheme}
          onOpenSearch={() => setSearchOpen(true)}
        />
        <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
      </ErrorBoundary>
    );
  }

  if (route.view === 'auth') {
    return (
      <ErrorBoundary>
        <AuthPage initialMode={route.mode} onAuthenticated={handleAuthenticated} />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <Layout
        route={route}
        theme={theme}
        demoUser={demoUser}
        completedCount={completedIds.length}
        onSelectTheme={handleSelectTheme}
        onOpenSearch={() => setSearchOpen(true)}
        onSignOut={handleSignOut}
      >
        {route.view === 'home' && <HomePage completedSet={completedSet} />}
        {route.view === 'learn' && <LearnPage completedSet={completedSet} />}
        {route.view === 'path' && <PathPage pathId={route.pathId} completedSet={completedSet} />}
        {route.view === 'workflows' && <WorkflowsPage wfId={route.wfId} />}
        {route.view === 'atlas' && (
          <AtlasPage
            nodeId={route.nodeId}
            depth={depth}
            onChangeDepth={handleDepthChange}
            completedSet={completedSet}
            onToggleComplete={handleToggleComplete}
          />
        )}
        {route.view === 'labs' && <LabsPage labId={route.labId} />}
        {route.view === 'sprint' && <SprintAndStudyPage tab={route.tab} />}
        {route.view === 'languages' && <LanguagesPage tab={route.tab} />}
        {route.view === 'prompts' && <PromptsPage category={route.category} />}
        {route.view === 'dispatches' && <DispatchesPage />}
        {route.view === 'resources' && <ResourcesPage />}
        {route.view === 'progress' && (
          <ProgressPage completedSet={completedSet} onResetProgress={handleResetProgress} />
        )}
        {route.view === 'community' && <CommunityPage />}
      </Layout>

      <CommandPalette open={searchOpen} onClose={() => setSearchOpen(false)} />
    </ErrorBoundary>
  );
}
export default App;
