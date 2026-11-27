import { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { HeroPosters } from './components/HeroPosters';
import { CollegeMarquee } from './components/CollegeMarquee';
import { TrendingExamsSection } from './components/TrendingExamsSection';
import { ExamExplorer } from './components/ExamExplorer';
import { HomeBento, PortalFooter } from './components/HomeAndFooter';
import {
  CalendarNewsPage, CollegeDetailPage, CollegesDirectoryPage,
  PlansPage, PreviousPapersPage
} from './components/Pages';
import { AuthFlipPage } from './components/AuthFlipPage';
import { EnquiryFormPage, ThankYouPage } from './components/EnquiryAndThankYouPages';
import { QuizSimulatorModal } from './components/QuizSimulatorModal';
import {
  ActivationKeyModal, LeadFormModal, LegalModal,
  MySubmissionsModal, VideoPreviewModal
} from './components/Modals';
import { EXAM_STREAMS } from './data/examsCatalog';
import { PARTNER_COLLEGES } from './data/siteContent';
import {
  ActiveModalState, ExamStream, LanguageCode, LeadSubmission, PageRoute, PartnerCollege
} from './types';

const STORAGE_KEY_SUBMISSIONS = 'se_lead_submissions_v1';
const STORAGE_KEY_UNLOCKED = 'se_unlocked_items_v1';

function routeToHash(r: PageRoute): string {
  switch (r.page) {
    case 'home':
      return '#/';
    case 'exams':
      return r.streamId ? `#/exams/${r.streamId}` : '#/exams';
    case 'exam-detail':
      return `#/exam/${r.streamId}/${encodeURIComponent(r.examName)}`;
    case 'pyps':
      return '#/previous-papers';
    case 'colleges':
      return '#/colleges';
    case 'college-detail':
      return `#/colleges/${r.collegeId}`;
    case 'plans':
      return '#/plans';
    case 'calendar':
      return '#/updates';
    case 'auth':
      return r.mode === 'login' ? '#/login' : '#/signup';
    case 'enquiry':
      return '#/enquiry';
    case 'thank-you':
      return '#/thank-you';
  }
}

function hashToRoute(hash: string): PageRoute {
  const clean = hash.replace(/^#\/?/, '');
  if (!clean) return { page: 'home' };
  const parts = clean.split('/');
  if (parts[0] === 'login') return { page: 'auth', mode: 'login' };
  if (parts[0] === 'signup') return { page: 'auth', mode: 'signup' };
  if (parts[0] === 'enquiry') return { page: 'enquiry' };
  if (parts[0] === 'thank-you') return { page: 'thank-you' };
  if (parts[0] === 'previous-papers') return { page: 'pyps' };
  if (parts[0] === 'plans') return { page: 'plans' };
  if (parts[0] === 'updates') return { page: 'calendar' };
  if (parts[0] === 'colleges') {
    return parts[1] ? { page: 'college-detail', collegeId: parts[1] } : { page: 'colleges' };
  }
  if (parts[0] === 'exams') {
    const sid = parts[1] ? Number(parts[1]) : undefined;
    return { page: 'exams', streamId: Number.isFinite(sid) ? sid : undefined };
  }
  if (parts[0] === 'exam' && parts[1] && parts[2]) {
    return { page: 'exam-detail', streamId: Number(parts[1]) || EXAM_STREAMS[0].id, examName: decodeURIComponent(parts[2]) };
  }
  return { page: 'home' };
}

export function App() {
  const [lang, setLang] = useState<LanguageCode>('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [route, setRoute] = useState<PageRoute>(() => hashToRoute(window.location.hash));
  const [transitionCount, setTransitionCount] = useState(0);
  const [modal, setModal] = useState<ActiveModalState>({ type: null });
  const skipNextHashRef = useRef(false);

  const [submissions, setSubmissions] = useState<LeadSubmission[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SUBMISSIONS);
      return raw ? (JSON.parse(raw) as LeadSubmission[]) : [];
    } catch {
      return [];
    }
  });

  const [unlockedItems, setUnlockedItems] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_UNLOCKED);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [activationKey, setActivationKey] = useState<string | null>(null);
  const [loggedInUser, setLoggedInUser] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      if (skipNextHashRef.current) {
        skipNextHashRef.current = false;
        return;
      }
      const parsed = hashToRoute(window.location.hash);
      setRoute((prev) => {
        if (prev.page === 'auth' && parsed.page === 'auth') {
          return parsed; // Keep AuthFlipPage mounted so CSS 3D flip animates smoothly
        }
        setTransitionCount((c) => c + 1);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
        return parsed;
      });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_SUBMISSIONS, JSON.stringify(submissions));
    } catch {
      // Ignore storage errors
    }
  }, [submissions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_UNLOCKED, JSON.stringify(unlockedItems));
    } catch {
      // Ignore storage errors
    }
  }, [unlockedItems]);

  const isLeadVerified = submissions.length > 0 || Boolean(activationKey) || Boolean(loggedInUser);
  const latestProfile = submissions[0] ?? null;

  const navigateTo = (next: PageRoute) => {
    const nextHash = routeToHash(next);
    if (nextHash === routeToHash(route)) {
      if (next.page === 'home' && next.section) {
        document.getElementById(next.section)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    skipNextHashRef.current = true;
    window.location.hash = nextHash;

    // In-place 3D flip between #/login and #/signup without remounting <main>
    if (route.page === 'auth' && next.page === 'auth') {
      setRoute(next);
      return;
    }

    // Instant route swap (0ms delay for fast navigation)
    setRoute(next);
    setTransitionCount((c) => c + 1);
    if (next.page === 'home' && next.section) {
      setTimeout(() => {
        document.getElementById(next.section!)?.scrollIntoView({ behavior: 'smooth' });
      }, 40);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  };

  const handleSelectExam = (examName: string, stream: ExamStream) => {
    navigateTo({ page: 'exam-detail', examName, streamId: stream.id });
  };

  const handleQuickExamByName = (examName: string, streamName?: string) => {
    const foundStream =
      EXAM_STREAMS.find((s) =>
        streamName ? s.name === streamName : s.subcategories.some((sub) => sub.exams.includes(examName))
      ) ?? EXAM_STREAMS[0];
    handleSelectExam(examName, foundStream);
  };

  const handleSelectCollege = (college: PartnerCollege) => {
    navigateTo({ page: 'college-detail', collegeId: college.id });
  };

  const handleSubmitLead = (sub: Omit<LeadSubmission, 'id' | 'createdAt'>) => {
    const newEntry: LeadSubmission = {
      ...sub,
      id: `lead-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setSubmissions((prev) => [newEntry, ...prev]);
  };

  const handleUnlockItem = (itemKey: string) => {
    setUnlockedItems((prev) => (prev.includes(itemKey) ? prev : [...prev, itemKey]));
  };

  const activeExamStream =
    route.page === 'exam-detail'
      ? EXAM_STREAMS.find((s) => s.id === route.streamId) ?? EXAM_STREAMS[0]
      : EXAM_STREAMS[0];

  const activeCollege =
    route.page === 'college-detail'
      ? PARTNER_COLLEGES.find((c) => c.id === route.collegeId) ?? PARTNER_COLLEGES[0]
      : PARTNER_COLLEGES[0];

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* Top Route Progress Bar */}
      {transitionCount > 0 && (
        <div key={`bar-${transitionCount}`} className="fixed top-0 left-0 h-0.5 bg-gradient-to-r from-blue-600 via-sky-400 to-emerald-500 z-[60] animate-route-bar" />
      )}

      <Navbar
        lang={lang}
        currentRoute={route}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigate={navigateTo}
        onSelectExam={handleSelectExam}
        onSelectCollege={handleSelectCollege}
        onOpenModal={setModal}
        submissionsCount={submissions.length}
        studentName={loggedInUser || latestProfile?.fullName}
      />

      {/* Dedicated Page Container */}
      <main
        key={route.page === 'auth' ? 'auth-stage' : `${route.page}-${transitionCount}`}
        className={route.page === 'auth' ? 'flex-1' : 'flex-1 animate-page-enter'}
      >
        {route.page === 'home' && (
          <>
            <HeroPosters
              onNavigate={navigateTo}
              onQuickExamOpen={(examName) => handleQuickExamByName(examName)}
            />
            <CollegeMarquee
              lang={lang}
              onSelectCollege={handleSelectCollege}
              onViewAllColleges={() => navigateTo({ page: 'colleges' })}
            />
            <TrendingExamsSection
              onNavigate={navigateTo}
              onOpenModal={setModal}
              onOpenTrendingExam={(examName, streamName) => handleQuickExamByName(examName, streamName)}
            />
            <HomeBento
              lang={lang}
              onNavigate={navigateTo}
              onOpenModal={setModal}
            />
          </>
        )}

        {route.page === 'exams' && (
          <ExamExplorer
            mode="streams"
            initialStreamId={route.streamId}
            onNavigate={navigateTo}
            onSelectExam={handleSelectExam}
            onOpenModal={setModal}
            isLeadVerified={isLeadVerified}
            unlockedItems={unlockedItems}
            onUnlockItem={handleUnlockItem}
          />
        )}

        {route.page === 'exam-detail' && (
          <ExamExplorer
            mode="detail"
            selectedExam={{ exam: route.examName, stream: activeExamStream }}
            onNavigate={navigateTo}
            onSelectExam={handleSelectExam}
            onOpenModal={setModal}
            isLeadVerified={isLeadVerified}
            unlockedItems={unlockedItems}
            onUnlockItem={handleUnlockItem}
          />
        )}

        {route.page === 'pyps' && (
          <PreviousPapersPage
            onNavigate={navigateTo}
            onSelectExam={handleSelectExam}
            onOpenModal={setModal}
            isLeadVerified={isLeadVerified}
            unlockedItems={unlockedItems}
            onUnlockItem={handleUnlockItem}
          />
        )}

        {route.page === 'colleges' && (
          <CollegesDirectoryPage
            onNavigate={navigateTo}
            onSelectCollege={handleSelectCollege}
          />
        )}

        {route.page === 'college-detail' && (
          <CollegeDetailPage
            college={activeCollege}
            onNavigate={navigateTo}
            onSubmitLead={handleSubmitLead}
          />
        )}

        {route.page === 'plans' && (
          <PlansPage onNavigate={navigateTo} onOpenModal={setModal} />
        )}

        {route.page === 'calendar' && (
          <CalendarNewsPage
            onNavigate={navigateTo}
            onOpenModal={setModal}
            onSubmitLead={handleSubmitLead}
          />
        )}

        {route.page === 'auth' && (
          <AuthFlipPage
            mode={route.mode}
            loggedInUser={loggedInUser}
            savedProfile={latestProfile}
            onFlipMode={(nextMode) => navigateTo({ page: 'auth', mode: nextMode })}
            onNavigate={navigateTo}
            onLoggedIn={(user) => setLoggedInUser(user)}
            onSubmitLead={handleSubmitLead}
          />
        )}

        {route.page === 'enquiry' && (
          <EnquiryFormPage
            contextTitle={route.contextTitle}
            prefillProgram={route.prefillProgram}
            prefillCollege={route.prefillCollege}
            savedProfile={latestProfile}
            onNavigate={navigateTo}
            onSubmitEnquiry={handleSubmitLead}
          />
        )}

        {route.page === 'thank-you' && (
          <ThankYouPage
            submission={latestProfile}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <PortalFooter
        lang={lang}
        onLangChange={setLang}
        onNavigate={navigateTo}
        onOpenModal={setModal}
      />

      {/* Modals */}
      {modal.type === 'lead-gate' && (
        <LeadFormModal
          modal={modal}
          savedProfile={latestProfile}
          onClose={() => setModal({ type: null })}
          onSubmitLead={handleSubmitLead}
        />
      )}

      {modal.type === 'activation' && (
        <ActivationKeyModal
          onClose={() => setModal({ type: null })}
          onActivated={(key) => setActivationKey(key)}
        />
      )}

      {modal.type === 'quiz' && (
        <QuizSimulatorModal
          examName={modal.examName || 'General Entrance'}
          title={modal.contextTitle || 'Practice Mock Test'}
          onClose={() => setModal({ type: null })}
          onBookCounselling={() =>
            setModal({
              type: 'lead-gate',
              contextTitle: `Unlock All 2015–2025 Papers & Counselling for ${modal.examName || 'Entrance Test'}`,
              contextType: 'pyp',
            })
          }
        />
      )}

      {modal.type === 'video' && (
        <VideoPreviewModal
          title={modal.videoTitle || 'Platform Walkthrough'}
          onClose={() => setModal({ type: null })}
        />
      )}

      {modal.type === 'legal' && modal.legalTab && (
        <LegalModal tab={modal.legalTab} onClose={() => setModal({ type: null })} />
      )}

      {modal.type === 'my-unlocked' && (
        <MySubmissionsModal submissions={submissions} onClose={() => setModal({ type: null })} />
      )}
    </div>
  );
}

export default App;
