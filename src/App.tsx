// ==============================================================================
// NelovMallickIITD CBT Platform - Main App Component
// Mentored by Nelov Mallick (IIT Delhi) · 100% Free Forever
// ==============================================================================

import React, { useState, useEffect } from 'react';
import { ExamType } from './types';
import { AuthProvider, useAuth, ProtectedRoute, AdminRoute } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { AnnouncementBanner } from './components/AnnouncementBanner';
import { Hero } from './components/Hero';
import { Founders } from './components/Founders';
import { Features } from './components/Features';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { VideoShowcase } from './components/VideoShowcase';
import { Resources } from './components/Resources';
import { FAQ } from './components/FAQ';
import { CTABanner } from './components/CTABanner';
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
import { LecturesSection } from './components/LecturesSection';
import { LeaderboardHub } from './components/LeaderboardHub';
import { ScheduleView } from './components/ScheduleView';
import { ExamCalendarPage } from './components/examCalendar/ExamCalendarPage';
import { CounsellingCalendarPage } from './components/counselling/CounsellingCalendarPage';
import { CutoffsRanksPage } from './components/cutoffs/CutoffsRanksPage';
import { DashboardView } from './components/DashboardView';
import { AuthPage } from './components/AuthPage';
import { StudyResourcesVaultShowcase } from './components/vault/StudyResourcesVaultShowcase';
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
    if (lower.includes('exam-calendar') || lower.includes('counselling-calendar') || lower.includes('cut-offs-ranks')) {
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

      {/* Live Now Announcement Strip */}
      <AnnouncementBanner
        onNavigate={handleNavigate}
        onSelectTest={(testId) => {
          if (testId.startsWith('jee-mains-')) {
            handleNavigate(`#/test/jee-mains/${testId.replace('jee-mains-', '')}`);
          } else if (testId.includes('ptm')) {
            handleNavigate(`#/test/jee-mains/${testId}`);
          } else {
            handleNavigate('#/schedule?series=parth');
          }
        }}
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
      ) : currentHash === '#/exam-calendar' || currentHash === '#exam-calendar' || ((!currentHash || currentHash === '#' || currentHash === '#/') && window.location.pathname.toLowerCase() === '/exam-calendar') ? (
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
          {/* 0. STUDY RESOURCES & FORMULA VAULT (Top-of-Homepage 3D Showcase) */}
          <StudyResourcesVaultShowcase
            onOpenSubject={(subject) => handleNavigate(`#/resources/${subject}`)}
          />

          {/* 1. Hero Section with Live CBT Mock Test */}
          <Hero
            exam={exam}
            onOpenQuestionPaper={() => setQuestionPaperOpen(true)}
          />

          {/* 1.5. 2026–27 ADMISSIONS INTELLIGENCE SPOTLIGHT (3 Public 3D Hubs) */}
          <section aria-label="2026-27 Admissions Intelligence Spotlight" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 space-y-5">
            <div className="rounded-3xl border border-amber-200/90 dark:border-amber-400/25 bg-gradient-to-r from-slate-900 via-[#0E1529] to-indigo-950 text-white p-5 sm:p-7 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.16em] text-amber-300 font-bold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  5 Registration Forms Open Now · All 25 Verified Exam Dates
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white">
                  Engineering Entrance Exam Calendar 2026–27
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                  Track JEE Main, JEE Advanced (IIT Delhi), BITSAT, MHT CET, WBJEE, VITEEE, SRMJEEE, MET, KIITEE, AEEE, IISER IAT &amp; state CETs with custom diagrams and unrestricted official links.
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleNavigate('#/exam-calendar')}
                className="shrink-0 px-6 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Open 3D Exam Calendar →
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="rounded-3xl border border-cyan-300/60 dark:border-cyan-400/25 bg-gradient-to-br from-slate-900 via-[#0C1829] to-cyan-950/60 text-white p-6 shadow-xl flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-cyan-300 font-bold">
                    JoSAA 5 Rounds · CSAB Special / NEUT · JAC · BITS
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight text-white">
                    JEE Counselling Calendar 2026–27
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    52 date-wise milestones with Google Calendar export, SAF/PAF &amp; SREF fee matrices, Freeze/Float/Slide interactive simulator, NIRF college lists &amp; offline Document Checklist.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('#/counselling-calendar')}
                  className="self-start px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md transition-all"
                >
                  Open Counselling Hub →
                </button>
              </div>

              <div className="rounded-3xl border border-emerald-300/60 dark:border-emerald-400/25 bg-gradient-to-br from-slate-900 via-[#0C1D1B] to-emerald-950/60 text-white p-6 shadow-xl flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-emerald-300 font-bold">
                    7 Interactive SVG Charts · Verbatim Official Archives
                  </div>
                  <h3 className="text-xl font-extrabold tracking-tight text-white">
                    Cut-Offs, Ranks &amp; 3D Graphical Analysis
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Interactive 8-year JEE Main percentiles (exact 7 decimals), IIT/NIT/IIIT/GFTI closing rank spans, CSAB Special relaxations, BITSAT 5-campus trends &amp; Marks-vs-Percentile curves.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleNavigate('#/cut-offs-ranks')}
                  className="self-start px-5 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md transition-all"
                >
                  Open 3D Cut-Offs Hub →
                </button>
              </div>
            </div>
          </section>

          {/* 2. Founders & Mentors Section */}
          <Founders />

          {/* 3. Features 12-Card Grid */}
          <Features exam={exam} />

          {/* 4. Comparison Table Matrix */}
          <ComparisonMatrix exam={exam} />

          {/* 5. Expert Testimonials & Mentors */}
          <Testimonials />

          {/* 6. Live Tests Section (PARTH 2027 - 100% Free) */}
          <Pricing />

          {/* 7. Video Platform Walkthrough */}
          <VideoShowcase exam={exam} />

          {/* 8. Free Study Resources Grid */}
          <Resources exam={exam} />

          {/* 8.5. Video Lectures & Chapter Masterclasses */}
          <LecturesSection
            onSelectChapter={(slug) => handleNavigate(`#/lectures/${slug}`)}
            onBrowseAll={() => handleNavigate('#/lectures')}
          />

          {/* 9. Collapsible FAQ Section */}
          <FAQ exam={exam} />

          {/* 10. Pre-Footer Call to Action Banner */}
          <CTABanner exam={exam} />
        </main>
      )}

      {/* Footer */}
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
