import React, { useState, useRef, useEffect } from 'react';
import {
  Search, ChevronDown, ChevronRight, KeyRound,
  CheckCircle2, X, Menu, ArrowUpRight, Sparkles
} from 'lucide-react';
import officialLogo from '../assets/official-logo.png';
import { EXAM_STREAMS, searchCatalog } from '../data/examsCatalog';
import { PARTNER_COLLEGES, UI_COPY } from '../data/siteContent';
import { ActiveModalState, ExamStream, LanguageCode, PageRoute, PartnerCollege } from '../types';

interface NavbarProps {
  lang: LanguageCode;
  currentRoute: PageRoute;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onNavigate: (route: PageRoute) => void;
  onSelectExam: (examName: string, stream: ExamStream) => void;
  onSelectCollege: (college: PartnerCollege) => void;
  onOpenModal: (modal: ActiveModalState) => void;
  submissionsCount: number;
  studentName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  currentRoute,
  searchQuery,
  onSearchChange,
  onNavigate,
  onSelectExam,
  onSelectCollege,
  onOpenModal,
  submissionsCount,
  studentName,
}) => {
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeStreamId, setActiveStreamId] = useState<number>(EXAM_STREAMS[0].id);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const copy = UI_COPY[lang];

  const activeStream = EXAM_STREAMS.find((s) => s.id === activeStreamId) ?? EXAM_STREAMS[0];
  const examMatches = searchCatalog(searchQuery);
  const collegeMatches = searchQuery.trim()
    ? PARTNER_COLLEGES.filter(
        (c) =>
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.shortName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.city.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 4)
    : [];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    const handleClickOutside = (e: MouseEvent) => {
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) setMegaOpen(false);
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchModalOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchModalOpen(false);
        setMegaOpen(false);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    if (searchModalOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 60);
    }
  }, [searchModalOpen]);

  const navLinkClass = (active: boolean) =>
    `relative whitespace-nowrap py-2 px-1 text-[13px] font-semibold tracking-tight transition-colors duration-200 cursor-pointer inline-flex items-center gap-1 group ${
      active ? 'text-blue-700 font-bold' : 'text-slate-600 hover:text-blue-700'
    }`;

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-shadow duration-200 border-b bg-white ${
          scrolled ? 'border-slate-200 shadow-sm' : 'border-slate-200/80'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
          {/* Official Student Entrance Logo */}
          <button
            onClick={() => onNavigate({ page: 'home' })}
            className="shrink-0 flex items-center cursor-pointer group focus:outline-none"
            aria-label="Student Entrance Home"
          >
            <img
              src={officialLogo}
              alt="Student Entrance"
              className="h-9 sm:h-10 w-auto max-w-[190px] object-contain select-none transition-transform duration-200 group-hover:scale-[1.02]"
            />
          </button>

          {/* Clean Editorial Underline Navigation */}
          <nav className="hidden xl:flex items-center gap-6">
            <div
              ref={megaRef}
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                onClick={() => onNavigate({ page: 'exams' })}
                className={navLinkClass(currentRoute.page === 'exams' || currentRoute.page === 'exam-detail')}
              >
                <span>{copy.examsMenu}</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${megaOpen ? 'rotate-180 text-blue-700' : ''}`} />
                <span
                  className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-blue-700 transition-transform origin-left duration-200 ${
                    currentRoute.page === 'exams' || currentRoute.page === 'exam-detail'
                      ? 'scale-x-100'
                      : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </button>

              {megaOpen && (
                <div className="animate-menu-drop fixed left-1/2 -translate-x-1/2 top-[72px] w-[min(1080px,95vw)] bg-white rounded-b-3xl shadow-2xl border border-t-0 border-slate-200 overflow-hidden grid grid-cols-12 z-50">
                  <div className="col-span-4 bg-[#0F294A] text-slate-200 max-h-[460px] overflow-y-auto thin-scroll p-3">
                    <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest text-emerald-400">
                      All 27 Entrance Streams
                    </div>
                    {EXAM_STREAMS.map((stream) => {
                      const isActive = stream.id === activeStream.id;
                      return (
                        <button
                          key={stream.id}
                          onMouseEnter={() => setActiveStreamId(stream.id)}
                          onClick={() => {
                            onNavigate({ page: 'exams', streamId: stream.id });
                            setMegaOpen(false);
                          }}
                          className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition cursor-pointer ${
                            isActive
                              ? 'bg-blue-600 text-white shadow-sm'
                              : 'text-slate-300 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span className="truncate">{stream.name}</span>
                          <ChevronRight className="w-3.5 h-3.5 shrink-0" />
                        </button>
                      );
                    })}
                  </div>

                  <div className="col-span-8 p-6 max-h-[460px] overflow-y-auto thin-scroll bg-slate-50/70">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                      <div>
                        <h3 className="font-display font-extrabold text-lg text-[#0F294A]">{activeStream.name}</h3>
                        <p className="text-xs text-slate-500">Select an exam to open mock tests &amp; previous year papers</p>
                      </div>
                      <button
                        onClick={() => {
                          onNavigate({ page: 'exams', streamId: activeStream.id });
                          setMegaOpen(false);
                        }}
                        className="px-3.5 py-1.5 rounded-full bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold transition cursor-pointer"
                      >
                        Open Stream Page →
                      </button>
                    </div>

                    <div className="space-y-4">
                      {activeStream.subcategories.map((sub) => (
                        <div key={sub.name}>
                          <div className="text-[11px] font-bold uppercase tracking-wider text-blue-700 mb-2">
                            {sub.name}
                          </div>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {sub.exams.map((exam) => (
                              <button
                                key={exam}
                                onClick={() => {
                                  onSelectExam(exam, activeStream);
                                  setMegaOpen(false);
                                }}
                                className="text-left text-xs font-medium text-slate-700 hover:text-blue-700 bg-white hover:bg-blue-50/70 px-3 py-2 rounded-xl border border-slate-200/80 hover:border-blue-300 transition truncate cursor-pointer"
                                title={exam}
                              >
                                {exam}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button onClick={() => onNavigate({ page: 'pyps' })} className={navLinkClass(currentRoute.page === 'pyps')}>
              <span>Past Papers</span>
              <span
                className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-blue-700 transition-transform origin-left duration-200 ${
                  currentRoute.page === 'pyps' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>

            <button onClick={() => onNavigate({ page: 'home', section: 'journey' })} className={navLinkClass(false)}>
              <span>Journey</span>
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-blue-700 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-200" />
            </button>

            <button
              onClick={() => onNavigate({ page: 'colleges' })}
              className={navLinkClass(currentRoute.page === 'colleges' || currentRoute.page === 'college-detail')}
            >
              <span>{copy.collegesMenu}</span>
              <span
                className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-blue-700 transition-transform origin-left duration-200 ${
                  currentRoute.page === 'colleges' || currentRoute.page === 'college-detail'
                    ? 'scale-x-100'
                    : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>

            <button onClick={() => onNavigate({ page: 'plans' })} className={navLinkClass(currentRoute.page === 'plans')}>
              <span>Plans</span>
              <span
                className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-blue-700 transition-transform origin-left duration-200 ${
                  currentRoute.page === 'plans' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>

            <button onClick={() => onNavigate({ page: 'calendar' })} className={navLinkClass(currentRoute.page === 'calendar')}>
              <span>Updates</span>
              <span
                className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-blue-700 transition-transform origin-left duration-200 ${
                  currentRoute.page === 'calendar' ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                }`}
              />
            </button>
          </nav>

          {/* Right Action Bar */}
          <div className="hidden xl:flex items-center gap-2.5 shrink-0">
            {submissionsCount > 0 && (
              <button
                onClick={() => onOpenModal({ type: 'my-unlocked' })}
                className="whitespace-nowrap inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold cursor-pointer"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{studentName ? studentName.split(' ')[0] : submissionsCount}</span>
              </button>
            )}

            <button
              onClick={() => setSearchModalOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 hover:border-blue-400 text-xs text-slate-500 hover:text-blue-700 transition cursor-pointer"
              title="Search Exams, PYPs & Colleges (⌘K)"
            >
              <Search className="w-3.5 h-3.5" />
              <span>Search</span>
              <kbd className="text-[10px] font-mono text-slate-400">⌘K</kbd>
            </button>

            <button
              onClick={() => onOpenModal({ type: 'activation' })}
              className="p-2 rounded-full text-slate-500 hover:text-blue-700 hover:bg-blue-50 transition cursor-pointer"
              title="Redeem 10-Digit Activation Key"
              aria-label="Activation Key"
            >
              <KeyRound className="w-4 h-4" />
            </button>

            <button
              onClick={() => onNavigate({ page: 'auth', mode: 'login' })}
              className={`whitespace-nowrap px-3 py-1.5 text-[13px] font-semibold transition cursor-pointer ${
                currentRoute.page === 'auth' && currentRoute.mode === 'login'
                  ? 'text-blue-700 font-bold'
                  : 'text-slate-700 hover:text-blue-700'
              }`}
            >
              {copy.login}
            </button>

            <button
              onClick={() => onNavigate({ page: 'auth', mode: 'signup' })}
              className="btn-sheen whitespace-nowrap group inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-[13px] font-bold text-white bg-blue-700 hover:bg-emerald-600 shadow-sm shadow-blue-700/20 transition-colors duration-200 cursor-pointer"
            >
              <span>Start Free</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile / Zoomed Drawer Trigger */}
          <div className="flex xl:hidden items-center gap-2 shrink-0">
            <button
              onClick={() => setSearchModalOpen(true)}
              className="p-2.5 rounded-full bg-slate-100 text-slate-700 cursor-pointer"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-blue-700 text-white text-xs font-bold cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              <span>Menu</span>
            </button>
          </div>
        </div>

        {/* Zoom-Safe / Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-slate-200 px-4 py-4 space-y-3 animate-menu-drop bg-white">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs font-bold">
              <button onClick={() => { onNavigate({ page: 'exams' }); setMobileMenuOpen(false); }} className="p-2.5 rounded-xl bg-slate-50 text-slate-800 text-left cursor-pointer">
                All 27 Streams
              </button>
              <button onClick={() => { onNavigate({ page: 'pyps' }); setMobileMenuOpen(false); }} className="p-2.5 rounded-xl bg-blue-50 text-blue-700 text-left cursor-pointer">
                Past Papers
              </button>
              <button onClick={() => { onNavigate({ page: 'home', section: 'journey' }); setMobileMenuOpen(false); }} className="p-2.5 rounded-xl bg-slate-50 text-slate-800 text-left cursor-pointer">
                Journey
              </button>
              <button onClick={() => { onNavigate({ page: 'colleges' }); setMobileMenuOpen(false); }} className="p-2.5 rounded-xl bg-slate-50 text-slate-800 text-left cursor-pointer">
                Colleges
              </button>
              <button onClick={() => { onNavigate({ page: 'plans' }); setMobileMenuOpen(false); }} className="p-2.5 rounded-xl bg-slate-50 text-slate-800 text-left cursor-pointer">
                Plans &amp; Key
              </button>
              <button onClick={() => { onNavigate({ page: 'calendar' }); setMobileMenuOpen(false); }} className="p-2.5 rounded-xl bg-slate-50 text-slate-800 text-left cursor-pointer">
                Updates
              </button>
            </div>
            <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
              <button
                onClick={() => {
                  onNavigate({ page: 'auth', mode: 'login' });
                  setMobileMenuOpen(false);
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Log In
              </button>
              <button
                onClick={() => {
                  onNavigate({ page: 'auth', mode: 'signup' });
                  setMobileMenuOpen(false);
                }}
                className="flex-1 py-2 px-4 rounded-xl bg-blue-700 hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                Start Free ↗
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Spotlight Search Palette Overlay */}
      {searchModalOpen && (
        <div
          onClick={() => setSearchModalOpen(false)}
          className="fixed inset-0 z-[70] bg-slate-950/50 backdrop-blur-sm flex items-start justify-center pt-20 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="animate-menu-drop w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-slate-100">
              <Search className="w-5 h-5 text-blue-700 shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder={copy.searchPlaceholder}
                className="flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="text-xs font-semibold text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  Clear
                </button>
              )}
              <button
                onClick={() => setSearchModalOpen(false)}
                className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[380px] overflow-y-auto thin-scroll p-3">
              {!searchQuery.trim() ? (
                <div className="p-4 space-y-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Popular Searches
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {['CLAT UG', 'JEE Main', 'KCET', 'CUET', 'NEET UG', 'CAT', 'Christ University', 'RVCE'].map((term) => (
                      <button
                        key={term}
                        onClick={() => onSearchChange(term)}
                        className="px-3 py-1.5 rounded-full bg-slate-100 hover:bg-blue-50 hover:text-blue-700 text-xs font-semibold text-slate-700 transition cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>
              ) : examMatches.length === 0 && collegeMatches.length === 0 ? (
                <div className="p-8 text-center space-y-2">
                  <div className="text-sm font-bold text-slate-700">No direct match for &ldquo;{searchQuery}&rdquo;</div>
                  <button
                    onClick={() => {
                      setSearchModalOpen(false);
                      onOpenModal({
                        type: 'lead-gate',
                        contextTitle: `Request Papers / Guidance for "${searchQuery}"`,
                        contextType: 'counselling',
                      });
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-700 text-white text-xs font-bold cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> Ask Counsellor via Form
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {examMatches.length > 0 && (
                    <div>
                      <div className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        Entrance Exams &amp; Past Papers
                      </div>
                      {examMatches.map((m, idx) => (
                        <button
                          key={`${m.stream.id}-${m.exam}-${idx}`}
                          onClick={() => {
                            onSelectExam(m.exam, m.stream);
                            setSearchModalOpen(false);
                          }}
                          className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-blue-50 flex items-center justify-between gap-2 transition cursor-pointer group"
                        >
                          <div>
                            <div className="text-xs font-bold text-slate-900 group-hover:text-blue-700">{m.exam}</div>
                            <div className="text-[11px] text-slate-500">{m.stream.name} · {m.subCategory}</div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 transition" />
                        </button>
                      ))}
                    </div>
                  )}

                  {collegeMatches.length > 0 && (
                    <div>
                      <div className="px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                        Partner Colleges &amp; Universities
                      </div>
                      {collegeMatches.map((c) => (
                        <button
                          key={c.id}
                          onClick={() => {
                            onSelectCollege(c);
                            setSearchModalOpen(false);
                          }}
                          className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-emerald-50 flex items-center justify-between gap-2 transition cursor-pointer group"
                        >
                          <div>
                            <div className="text-xs font-bold text-slate-900 group-hover:text-emerald-700">{c.name}</div>
                            <div className="text-[11px] text-slate-500">{c.city} · {c.category}</div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 transition" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
