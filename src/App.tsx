// ==============================================================================
// NelovMallickIITD CBT Platform - Main App Component
// Mentored by Nelov Mallick (IIT Delhi) · 100% Free Forever
// ==============================================================================

import React, { useState, useEffect } from 'react';
import { ExamType } from './types';
import { AuthProvider, useAuth, ProtectedRoute, AdminRoute } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TestSeriesShowcase } from './components/home/TestSeriesShowcase';
import { PrepJourneyStepper } from './components/home/PrepJourneyStepper';
import { LiveCommunityPulse } from './components/home/LiveCommunityPulse';
import { YouTubeLecturesSection } from './components/home/YouTubeLecturesSection';
import { ChapterwiseVaultFolders } from './components/home/ChapterwiseVaultFolders';
import { RadialExamsMap } from './components/home/RadialExamsMap';
import { Testimonials } from './components/Testimonials';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';
import { ExamModal } from './components/ExamModal';
import { AuthModal } from './components/AuthModal';
import { QuestionPaperModal } from './components/QuestionPaperModal';
import { AdminDashboard } from './components/AdminDashboard';
import { MyProgress } from './components/MyProgress';
import { RevisionNotebook } from './components/RevisionNotebook';
import { ResourcesHub } from './components/ResourcesHub';
import { LecturesHub } from './components/LecturesHub';
import { LecturePlayer } from './components/LecturePlayer';
import { LeaderboardHub } from './components/LeaderboardHub';
import { ScheduleView } from './components/ScheduleView';
import { ExamCalendarPage } from './components/examCalendar/ExamCalendarPage';
import { CounsellingCalendarPage } from './components/counselling/CounsellingCalendarPage';
import { CutoffsRanksPage } from './components/cutoffs/CutoffsRanksPage';
import { DashboardView } from './components/DashboardView';
import { AuthPage } from './components/AuthPage';
import { SubjectResourcesHub } from './components/vault/SubjectResourcesHub';
import { PrivacyPolicy } from './components/legal/PrivacyPolicy';
import { TermsOfService } from './components/legal/TermsOfService';
import { Disclaimer } from './components/legal/Disclaimer';
import { CopyrightPolicy } from './components/legal/CopyrightPolicy';
import { AccountPrivacy } from './components/legal/AccountPrivacy';
import { StorageNotice } from './components/legal/StorageNotice';
import { canonicalizeLeaderboardTestId } from './utils/validationSchemas';

export const AppContent: React.FC = () => {
  const { user, isCloudConnected, openAuthModal } = useAuth();

  // Global State
  const [exam, setExam] = useState<ExamType>('jee');
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return localStorage.getItem('nelov_theme') !== 'light';
    } catch {
      return true;
    }
  });
  const [examModalOpen, setExamModalOpen] = useState<boolean>(false);
  const [questionPaperOpen, setQuestionPaperOpen] = useState<boolean>(false);
  const [currentHash, setCurrentHash] = useState<string>(window.location.hash || '#/');
  const [dismissBanner, setDismissBanner] = useState<boolean>(false);

  const isDashboardRoute = currentHash.toLowerCase() === '#/dashboard' || currentHash.toLowerCase().startsWith('#/dashboard/');
  const lowHash = currentHash.toLowerCase();
  const lowPath = window.location.pathname.toLowerCase();
  const lowSearch = window.location.search.toLowerCase();
  const isResetPasswordRoute = lowHash === '#/reset-password' || lowHash.startsWith('#/reset-password?') || lowHash.includes('recovery=1') || lowHash.includes('type=recovery') || lowPath === '/reset-password' || lowSearch.includes('type=recovery');
  const isLoginRoute = lowHash === '#/login' || lowHash.startsWith('#/login?') || lowPath === '/login';
  const isSignupRoute = lowHash === '#/signup' || lowHash.startsWith('#/signup?') || lowPath === '/signup';

  // Sync dark class on document element
  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  // Default /dashboard to Obsidian dark-mode-first unless manually toggled
  useEffect(() => {
    if (isDashboardRoute) {
      try {
        if (!localStorage.getItem('nelov_theme_user_set')) {
          setIsDark(true);
          localStorage.setItem('nelov_theme', 'dark');
        }
      } catch {}
    }
  }, [isDashboardRoute]);

  // Listen to hash changes for SPA routing
  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('nelov_theme', next ? 'dark' : 'light');
        localStorage.setItem('nelov_theme_user_set', 'true');
      } catch {}
      return next;
    });
  };

  const handleNavigate = (hash: string) => {
    window.location.hash = hash;
    setCurrentHash(hash);
    const lower = hash.toLowerCase();
    if (
      (lower.includes('exam-calendar') && !lower.includes('?exam=')) ||
      lower.includes('counselling-calendar') ||
      lower.includes('cut-offs-ranks')
    ) {
      window.scrollTo(0, 0);
    }
  };

  if (isLoginRoute || isSignupRoute || isResetPasswordRoute) {
    const mode = isResetPasswordRoute ? 'recovery' : (isSignupRoute ? 'signup' : 'login');
    return (
      <AuthPage
        initialMode={mode}
        onSuccess={(dest) => {
          const target = dest && dest.startsWith('#') ? dest : '#/schedule';
          const cleanPath = window.location.pathname.toLowerCase();
          if (cleanPath === '/reset-password' || cleanPath === '/login' || cleanPath === '/signup') {
            window.history.replaceState(null, '', '/' + target);
          }
          handleNavigate(target);
        }}
        onContinueGuest={() => handleNavigate('#/schedule')}
      />
    );
  }

  if (isDashboardRoute) {
    return (
      <>
        <DashboardView
          currentHash={currentHash}
          isDark={isDark}
          toggleTheme={toggleTheme}
          onNavigate={handleNavigate}
          onSelectTest={(testId) => {
            if (testId.startsWith('jee-mains-')) {
              handleNavigate(`#/test/jee-mains/${testId.replace('jee-mains-', '')}`);
            } else {
              handleNavigate(`#/test/jee-advanced/${testId.replace('jee-advanced-', '')}`);
            }
          }}
        />
        <AuthModal />
        <StorageNotice />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#080B14] text-slate-900 dark:text-zinc-50 font-sans selection:bg-indigo-500 selection:text-white transition-colors duration-200">
      
      {/* Dev Mode Non-Intrusive Supabase Notice Banner */}
      {!isCloudConnected && !dismissBanner && (
        <aside aria-label="Dev mode notice" className="bg-gradient-to-r from-amber-500/10 via-amber-500/15 to-indigo-500/10 border-b border-amber-500/20 px-4 py-2 text-xs flex items-center justify-between gap-3 text-amber-900 dark:text-amber-200">
          <div className="flex items-center gap-2">
            <span className="font-bold">⚡ Dev Mode Notice:</span>
            <span>
              Supabase running in local zero-dependency offline mode. Copy <code>.env.example</code> to <code>.env</code> to connect Supabase Cloud & Google OAuth.
            </span>
          </div>
          <button
            onClick={() => setDismissBanner(true)}
            className="text-amber-700 dark:text-amber-300 hover:underline font-bold text-[11px] whitespace-nowrap"
          >
            Dismiss ✕
          </button>
        </aside>
      )}

      {/* Top Sticky Navigation */}
      <Navbar
        isDark={isDark}
        toggleTheme={toggleTheme}
        onNavigate={handleNavigate}
      />

      {/* Route-Based Content Rendering */}
      {currentHash === '#/admin' ? (
        <AdminRoute>
          <AdminDashboard />
        </AdminRoute>
      ) : currentHash === '#/progress' ? (
        <ProtectedRoute redirectUrl="#/progress" fallbackMessage="Sign in or create a free account to track your test history and projected JEE rank.">
          <MyProgress />
        </ProtectedRoute>
      ) : currentHash === '#/notebook' ? (
        <ProtectedRoute redirectUrl="#/notebook" fallbackMessage="Sign in or create a free account to view your bookmarked questions and derivations.">
          <RevisionNotebook />
        </ProtectedRoute>
      ) : currentHash.startsWith('#/resources/physics') ? (
        <SubjectResourcesHub
          subject="physics"
          currentHash={currentHash}
          onNavigate={handleNavigate}
          user={user}
        />
      ) : currentHash.startsWith('#/resources/chemistry') ? (
        <SubjectResourcesHub
          subject="chemistry"
          currentHash={currentHash}
          onNavigate={handleNavigate}
          user={user}
        />
      ) : currentHash.startsWith('#/resources/mathematics') ? (
        <SubjectResourcesHub
          subject="mathematics"
          currentHash={currentHash}
          onNavigate={handleNavigate}
          user={user}
        />
      ) : currentHash === '#/resources' ? (
        <ResourcesHub
          onBackToHome={() => handleNavigate('#/')}
          onOpenAuth={(title) => openAuthModal('login', '#/resources', title)}
          user={user}
        />
      ) : currentHash.startsWith('#/lectures/') ? (
        (() => {
          const rawPath = currentHash.replace('#/lectures/', '');
          const [slugPart, queryPart] = rawPath.split('?');
          let lecIdx = 1;
          if (queryPart && queryPart.includes('lec=')) {
            const m = queryPart.match(/lec=(\d+)/);
            if (m) lecIdx = parseInt(m[1], 10);
          }
          return (
            <LecturePlayer
              chapterSlug={slugPart}
              initialLectureIndex={lecIdx}
              currentUser={user}
              onBackToHub={() => handleNavigate('#/lectures')}
              openAuth={(mode) => openAuthModal(mode, currentHash)}
            />
          );
        })()
      ) : currentHash === '#/lectures' ? (
        <LecturesHub
          currentUser={user}
          onSelectChapter={(slug) => handleNavigate(`#/lectures/${slug}`)}
          onBackToHome={() => handleNavigate('#/')}
          openAuth={(mode) => openAuthModal(mode, '#/lectures')}
        />
      ) : currentHash === '#/privacy-policy' || currentHash === '#privacy-policy' ? (
        <PrivacyPolicy />
      ) : currentHash === '#/terms' || currentHash === '#terms' ? (
        <TermsOfService />
      ) : currentHash === '#/disclaimer' || currentHash === '#disclaimer' ? (
        <Disclaimer />
      ) : currentHash === '#/copyright' || currentHash === '#copyright' ? (
        <CopyrightPolicy />
      ) : (
        currentHash.startsWith('#/leaderboard') ||
        currentHash.startsWith('#leaderboard') ||
        ((!currentHash || currentHash === '#' || currentHash === '#/') &&
          (window.location.pathname.toLowerCase() === '/leaderboard' || window.location.pathname.toLowerCase().startsWith('/leaderboard/')))
      ) ? (
        <LeaderboardHub
          initialTestId={canonicalizeLeaderboardTestId(
            (currentHash.startsWith('#/leaderboard') || currentHash.startsWith('#leaderboard')
              ? currentHash.split('/')[2]
              : window.location.pathname.split('/')[2]) || 'jee-mains-ptm-01'
          )}
          onNavigateHome={() => handleNavigate('#/')}
        />
      ) : (
        currentHash === '#/exam-calendar' ||
        currentHash === '#exam-calendar' ||
        currentHash.startsWith('#/exam-calendar?') ||
        currentHash.startsWith('#exam-calendar?') ||
        currentHash.startsWith('#/exam-calendar/') ||
        ((!currentHash || currentHash === '#' || currentHash === '#/') &&
          (window.location.pathname.toLowerCase() === '/exam-calendar' ||
            window.location.pathname.toLowerCase().startsWith('/exam-calendar/')))
      ) ? (
        <ExamCalendarPage onNavigate={handleNavigate} />
      ) : currentHash === '#/counselling-calendar' || currentHash === '#counselling-calendar' || currentHash.startsWith('#/counselling-calendar/') || ((!currentHash || currentHash === '#' || currentHash === '#/') && window.location.pathname.toLowerCase().startsWith('/counselling-calendar')) ? (
        <CounsellingCalendarPage onNavigate={handleNavigate} />
      ) : currentHash === '#/cut-offs-ranks' || currentHash === '#cut-offs-ranks' || currentHash.startsWith('#/cut-offs-ranks/') || ((!currentHash || currentHash === '#' || currentHash === '#/') && window.location.pathname.toLowerCase().startsWith('/cut-offs-ranks')) ? (
        <CutoffsRanksPage onNavigate={handleNavigate} />
      ) : currentHash === '#/schedule' || currentHash === '#schedule' || ((!currentHash || currentHash === '#' || currentHash === '#/') && window.location.pathname.toLowerCase() === '/schedule') ? (
        <ScheduleView
          onNavigate={handleNavigate}
          onSelectTest={(testId) => {
            if (testId.startsWith('jee-mains-')) {
              handleNavigate(`#/test/jee-mains/${testId.replace('jee-mains-', '')}`);
            } else {
              handleNavigate(`#/test/jee-advanced/${testId.replace('jee-advanced-', '')}`);
            }
          }}
        />
      ) : currentHash === '#/account' || currentHash === '#account' ? (
        <ProtectedRoute redirectUrl="#/account" fallbackMessage="Sign in or create a free account to manage your Account & Privacy settings.">
          <AccountPrivacy onBackToHome={() => handleNavigate('#/')} />
        </ProtectedRoute>
      ) : (
        <main>
          {/* 1. Split 3D Hero Section */}
          <Hero
            exam={exam}
            onNavigate={handleNavigate}
          />

          {/* 2. Single-Instance 3-Track Test Series Showcase */}
          <TestSeriesShowcase
            onSelectSeries={(slug) => handleNavigate(`#/schedule?series=${slug}`)}
          />

          {/* 3. Interactive 4-Step Prep Journey Stepper */}
          <PrepJourneyStepper
            onNavigate={handleNavigate}
          />

          {/* 4. Live Top Performers Podium & Most Attempted Tests */}
          <LiveCommunityPulse
            onNavigate={handleNavigate}
          />

          {/* 4B. Clean-Room 3D YouTube Lectures Section */}
          <YouTubeLecturesSection />

          {/* 4C. Single-Instance 3D Chapterwise Vaults Folder Showcase */}
          <ChapterwiseVaultFolders
            onOpenSubject={(sub) => handleNavigate(`#/resources/${sub}`)}
            onOpenAll={() => handleNavigate('#/resources')}
          />

          {/* 7. Radial Hub-and-Spoke Tracked Exams Map */}
          <RadialExamsMap onNavigate={handleNavigate} />

          {/* 8. Top Rankers Insights + Live Student Website Reviews */}
          <Testimonials />

          {/* 9. Updated 8-Item 3D FAQ Accordion */}
          <FAQ exam={exam} onNavigate={handleNavigate} />
        </main>
      )}

      {/* 10. Minimal Clean Footer */}
      <Footer exam={exam} />

      {/* Modals */}
      <ExamModal
        isOpen={examModalOpen}
        onClose={() => setExamModalOpen(false)}
        currentExam={exam}
        onSelectExam={(e) => setExam(e)}
      />

      <AuthModal />

      <QuestionPaperModal
        isOpen={questionPaperOpen}
        onClose={() => setQuestionPaperOpen(false)}
        exam={exam}
      />

      {/* Lightweight Essential Storage / Cookie Notice */}
      <StorageNotice />

    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
};

export default App;
