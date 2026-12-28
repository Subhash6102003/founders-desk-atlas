import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  DemoUser,
  FounderIdea,
  IdeaTask,
  ProjectListing,
  RouteView,
  StandupEntry,
  TeamApplication,
  ThemeId,
} from './types/atlas';
import type { FounderPillarId } from './data/founderCurriculum';
import { navigate, parseHash } from './lib/router';
import {
  loadCustomListings,
  loadDemoUser,
  loadFounderIdea,
  loadFounderLessonsDone,
  loadIdeaTasks,
  loadLessonDoneDates,
  loadSkippedPillars,
  loadStandups,
  loadStudySeconds,
  loadTeamApplications,
  loadTheme,
  saveCustomListings,
  saveDemoUser,
  saveFounderIdea,
  saveFounderLessonsDone,
  saveIdeaTasks,
  saveLessonDoneDates,
  saveSkippedPillars,
  saveStandups,
  saveStudySeconds,
  saveTeamApplications,
  saveTheme,
} from './lib/storage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Layout } from './components/Layout';
import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { HomePage } from './pages/HomePage';
import { LearnPage } from './pages/LearnPage';
import { IdeaStandupPage } from './pages/IdeaStandupPage';
import { TeamsProjectsPage } from './pages/TeamsProjectsPage';
import { CommunityPage } from './pages/CommunityPage';

/**
 * Option A: Founder's Desk is focused 100% on Business, Strategy, Marketing, Sales,
 * Finance/Ops, Basic Tech & AI (for non-tech), Idea/Standup, and Co-Founder/Team Matching.
 * Deep-tech Atlas files remain safely untouched in the repo for the future separate Tech site.
 */
export function App() {
  const [route, setRoute] = useState<RouteView>(() => parseHash(window.location.hash));
  const [theme, setTheme] = useState<ThemeId>(() => loadTheme());
  const [demoUser, setDemoUser] = useState<DemoUser | null>(() => loadDemoUser());
  const [pendingTrack, setPendingTrack] = useState<string | undefined>(undefined);
  const [learnTab, setLearnTab] = useState<'lessons' | 'progress'>('lessons');

  const [doneLessonIds, setDoneLessonIds] = useState<string[]>(() => loadFounderLessonsDone().value);
  const doneLessons = useMemo(() => new Set(doneLessonIds), [doneLessonIds]);

  const [lessonDoneDates, setLessonDoneDates] = useState<Record<string, string>>(() => loadLessonDoneDates());
  const [studySecondsByDay, setStudySecondsByDay] = useState<Record<string, number>>(() => loadStudySeconds());

  const [skippedIds, setSkippedIds] = useState<string[]>(() => loadSkippedPillars().value);
  const skippedPillars = useMemo(() => new Set(skippedIds), [skippedIds]);

  const [idea, setIdea] = useState<FounderIdea | null>(() => loadFounderIdea());
  const [standups, setStandups] = useState<StandupEntry[]>(() => loadStandups());
  const [tasks, setTasks] = useState<IdeaTask[]>(() => loadIdeaTasks());
  const [customListings, setCustomListings] = useState<ProjectListing[]>(() => loadCustomListings());
  const [applications, setApplications] = useState<TeamApplication[]>(() => loadTeamApplications());

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveTheme(theme);
  }, [theme]);

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const handleToggleLessonDone = useCallback((id: string) => {
    setDoneLessonIds((prev) => {
      const removing = prev.includes(id);
      const next = removing ? prev.filter((x) => x !== id) : [...prev, id];
      saveFounderLessonsDone(next);
      setLessonDoneDates((prevDates) => {
        const updated = { ...prevDates };
        if (removing) {
          delete updated[id];
        } else {
          updated[id] = new Date().toISOString().slice(0, 10);
        }
        saveLessonDoneDates(updated);
        return updated;
      });
      return next;
    });
  }, []);

  const handleTickStudySecond = useCallback((seconds: number) => {
    const today = new Date().toISOString().slice(0, 10);
    setStudySecondsByDay((prev) => {
      const next = { ...prev, [today]: (prev[today] ?? 0) + seconds };
      saveStudySeconds(next);
      return next;
    });
  }, []);

  const openProgressMonitor = useCallback(() => {
    setLearnTab('progress');
    navigate({ view: 'learn' });
  }, []);

  const handleToggleSkipPillar = useCallback((id: FounderPillarId) => {
    setSkippedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      saveSkippedPillars(next);
      return next;
    });
  }, []);

  const handleSaveIdea = useCallback((next: FounderIdea) => {
    saveFounderIdea(next);
    setIdea(next);
  }, []);

  const handleAddStandup = useCallback((entry: StandupEntry) => {
    setStandups((prev) => {
      const next = [entry, ...prev];
      saveStandups(next);
      return next;
    });
  }, []);

  const handleDeleteStandup = useCallback((id: string) => {
    setStandups((prev) => {
      const next = prev.filter((s) => s.id !== id);
      saveStandups(next);
      return next;
    });
  }, []);

  const handleSaveTasks = useCallback((next: IdeaTask[]) => {
    saveIdeaTasks(next);
    setTasks(next);
  }, []);

  const handleSaveListings = useCallback((next: ProjectListing[]) => {
    saveCustomListings(next);
    setCustomListings(next);
  }, []);

  const handleSaveApplications = useCallback((next: TeamApplication[]) => {
    saveTeamApplications(next);
    setApplications(next);
  }, []);

  const handleSelectTheme = useCallback((next: ThemeId) => {
    setTheme(next);
  }, []);

  const handleAuthenticated = useCallback(
    (user: DemoUser) => {
      saveDemoUser(user);
      setDemoUser(user);
      // Pre-skip Basic Tech & AI if the user explicitly chose "I Already Know Tech"
      if (user.track.includes('Know Tech')) {
        setSkippedIds((prev) => {
          const next = Array.from(new Set([...prev, 'basic-tech-ai']));
          saveSkippedPillars(next);
          return next;
        });
      }
      if (route.view === 'landing' || route.view === 'auth') {
        navigate({ view: 'home' });
      }
    },
    [route.view]
  );

  const handleSignOut = useCallback(() => {
    saveDemoUser(null);
    setDemoUser(null);
    navigate({ view: 'landing' });
  }, []);

  if (route.view === 'landing') {
    return (
      <ErrorBoundary>
        <LandingPage demoUser={demoUser} onStartTrack={(t) => setPendingTrack(t)} />
      </ErrorBoundary>
    );
  }

  if (route.view === 'auth') {
    return (
      <ErrorBoundary>
        <AuthPage
          initialMode={route.mode}
          initialTrack={pendingTrack}
          onAuthenticated={handleAuthenticated}
        />
      </ErrorBoundary>
    );
  }

  // Strict login gate: logged-out visitors cannot enter workspace rooms directly
  if (!demoUser) {
    return (
      <ErrorBoundary>
        <AuthPage
          initialMode="login"
          initialTrack={pendingTrack}
          gateMessage="Please log in or create a free demo account to enter the Founder’s Desk workspace."
          onAuthenticated={handleAuthenticated}
        />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <Layout
        route={route}
        theme={theme}
        demoUser={demoUser}
        lessonsDoneCount={doneLessonIds.length}
        onSelectTheme={handleSelectTheme}
        onSignOut={handleSignOut}
      >
        {route.view === 'learn' && (
          <LearnPage
            initialTab={learnTab}
            doneLessons={doneLessons}
            onToggleLessonDone={handleToggleLessonDone}
            skippedPillars={skippedPillars}
            onToggleSkipPillar={handleToggleSkipPillar}
            studySecondsByDay={studySecondsByDay}
            lessonDoneDates={lessonDoneDates}
            standups={standups}
            onTickStudySecond={handleTickStudySecond}
          />
        )}
        {route.view === 'idea' && (
          <IdeaStandupPage
            idea={idea}
            onSaveIdea={handleSaveIdea}
            standups={standups}
            onAddStandup={handleAddStandup}
            onDeleteStandup={handleDeleteStandup}
            tasks={tasks}
            onSaveTasks={handleSaveTasks}
            doneLessons={doneLessons}
          />
        )}
        {route.view === 'teams' && (
          <TeamsProjectsPage
            idea={idea}
            customListings={customListings}
            onSaveCustomListings={handleSaveListings}
            applications={applications}
            onSaveApplications={handleSaveApplications}
            defaultUserName={demoUser.name}
          />
        )}
        {route.view === 'community' && <CommunityPage />}
        {/* Any legacy/overview hash lands cleanly on Overview (My Desk) */}
        {route.view !== 'learn' && route.view !== 'idea' && route.view !== 'teams' && route.view !== 'community' && (
          <HomePage
            demoUser={demoUser}
            doneLessons={doneLessons}
            skippedPillars={skippedPillars}
            onToggleSkipPillar={handleToggleSkipPillar}
            studySecondsByDay={studySecondsByDay}
            lessonDoneDates={lessonDoneDates}
            idea={idea}
            standups={standups}
            customListingCount={customListings.length}
            applications={applications}
            onOpenProgressMonitor={openProgressMonitor}
          />
        )}
      </Layout>
    </ErrorBoundary>
  );
}
export default App;
