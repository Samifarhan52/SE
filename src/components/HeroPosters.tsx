import React, { useState, useEffect } from 'react';
import {
  ArrowRight, ChevronLeft, ChevronRight, Search,
  CheckCircle2, FileText, Scale, Cpu, Briefcase, GraduationCap, Stethoscope, Layers
} from 'lucide-react';
import libraryStudentImg from '../assets/journey/step1-start.jpg';
import papersDeskImg from '../assets/journey/step2-papers.jpg';
import campusImg from '../assets/journey/step4-admission.jpg';
import { SUBSCRIPTION_PLANS } from '../data/siteContent';
import { PageRoute } from '../types';

interface HeroPostersProps {
  onNavigate: (route: PageRoute) => void;
  onQuickExamOpen: (examName: string) => void;
}

const POSTER_CONTEXTS = [
  'Complete Entrance Prep, 2015–2025 Past Papers & Direct Admission Enquiry',
  'Membership Study Pass & Parent Admission Counselling Enquiry',
  'All-Stream Solved Previous Year Papers (2015–2025) & Fee Guide Request',
];

export const HeroPosters: React.FC<HeroPostersProps> = ({
  onNavigate,
  onQuickExamOpen,
}) => {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setSlide((p) => (p + 1) % 3), 6500);
    return () => clearInterval(timer);
  }, [paused]);

  const handleQuickSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onQuickExamOpen(query.trim());
    } else {
      onNavigate({ page: 'pyps' });
    }
  };

  const openPosterEnquiry = () => {
    onNavigate({
      page: 'enquiry',
      contextTitle: POSTER_CONTEXTS[slide],
    });
  };

  const goalCards = [
    { title: 'Engineering', sub: 'JEE · KCET · COMEDK', streamId: 528, icon: Cpu, tint: 'bg-blue-50 text-blue-700' },
    { title: 'Law Entrance', sub: 'CLAT · AILET · DU LLB', streamId: 530, icon: Scale, tint: 'bg-emerald-50 text-emerald-700' },
    { title: 'Management', sub: 'CAT · BBA · IPMAT', streamId: 519, icon: Briefcase, tint: 'bg-sky-50 text-sky-700' },
    { title: 'CUET UG & PG', sub: '17 Domain Subjects', streamId: 2513, icon: GraduationCap, tint: 'bg-teal-50 text-teal-700' },
    { title: 'Medical', sub: 'NEET · AIIMS · Nursing', streamId: 520, icon: Stethoscope, tint: 'bg-indigo-50 text-indigo-700' },
    { title: 'All 27 Streams', sub: '1,659+ Exams & PYPs', streamId: undefined, icon: Layers, tint: 'bg-slate-100 text-slate-800' },
  ];

  return (
    <section className="relative bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-white pt-5 pb-12 sm:pt-7 sm:pb-14 border-b border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* 1. CLICKABLE HEADER POSTER SLIDER IMMEDIATELY BELOW NAVBAR (NO VISIBLE CTA BUTTONS INSIDE POSTER) */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onClick={openPosterEnquiry}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              openPosterEnquiry();
            }
          }}
          aria-label="Open Student Registration & Admission Enquiry Form"
          className="group relative rounded-3xl overflow-hidden shadow-xl shadow-blue-950/10 border border-blue-200/70 bg-white cursor-pointer"
        >
          {/* Poster Slide 0 */}
          {slide === 0 && (
            <div key="edtech-0" className="animate-page-enter grid lg:grid-cols-12 min-h-[340px]">
              <div className="lg:col-span-7 p-7 sm:p-10 bg-gradient-to-br from-[#0F294A] via-[#1E3A8A] to-[#1D4ED8] text-white flex flex-col justify-center gap-5">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                    Poster 01 · Complete Exam &amp; Admission Suite
                  </div>
                  <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight">
                    Mock Tests, 2015–2025 Past Papers &amp; Direct College Guidance
                  </h2>
                  <p className="text-xs sm:text-sm text-blue-100/90 max-w-xl leading-relaxed">
                    All 27 entrance streams, solved past question papers, live CBT test series, and verified campus fee guidance in one portal.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5 pt-2 text-xs sm:text-sm text-blue-50">
                    {[
                      '18,300+ Full & Sectional Mock Tests',
                      '2,510+ Solved Previous Year Papers',
                      'Daily Free 20-Question Quizzes',
                      'Campus Fee & Direct Seat Support',
                    ].map((pt) => (
                      <div key={pt} className="flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 relative min-h-[240px]">
                <img
                  src={libraryStudentImg}
                  alt="Student preparing for entrance exam"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                      Trusted by 20,774+ Aspirants
                    </div>
                    <div className="font-display font-extrabold text-sm sm:text-base text-[#0F294A]">
                      Starter Stream Pass · ₹1,499/mo · All 27 Streams
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Poster Slide 1 */}
          {slide === 1 && (
            <div key="edtech-1" className="animate-page-enter p-7 sm:p-10 min-h-[340px] bg-gradient-to-br from-white via-[#F0F7FF] to-[#ECFDF5] flex flex-col justify-between gap-6">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-[11px] font-bold uppercase tracking-wider mb-1.5">
                  Poster 02 · Membership Plans &amp; Direct Admission Support
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F294A]">
                  Unlock Complete Prep Plans &amp; Personal Campus Counselling
                </h2>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                {SUBSCRIPTION_PLANS.map((plan) => (
                  <div
                    key={plan.id}
                    className={`rounded-2xl p-4 border transition ${
                      plan.highlight
                        ? 'bg-blue-700 text-white border-blue-700 shadow-lg'
                        : 'bg-white text-slate-900 border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-sm">{plan.name}</span>
                      {plan.badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${plan.highlight ? 'bg-emerald-400 text-slate-950' : 'bg-blue-50 text-blue-700'}`}>
                          {plan.badge}
                        </span>
                      )}
                    </div>
                    <div className="font-display text-2xl font-extrabold mt-2">₹{plan.price}</div>
                    <div className={`text-xs mt-0.5 ${plan.highlight ? 'text-blue-100' : 'text-slate-500'}`}>
                      {plan.duration}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-600 pt-1">
                <img src={campusImg} alt="Campus" className="w-10 h-10 rounded-xl object-cover shrink-0" />
                <span>
                  <strong className="text-[#0F294A]">Dear Parents &amp; Students:</strong> Dedicated counsellor desk for Direct Admission Guidance, Management Quota Seats &amp; Detailed Campus Fee Structures.
                </span>
              </div>
            </div>
          )}

          {/* Poster Slide 2 */}
          {slide === 2 && (
            <div key="edtech-2" className="animate-page-enter grid lg:grid-cols-12 min-h-[340px]">
              <div className="lg:col-span-7 p-7 sm:p-10 bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0F766E] text-white flex flex-col justify-center gap-5">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-emerald-100 text-[11px] font-bold uppercase tracking-wider">
                    <FileText className="w-3.5 h-3.5" /> Poster 03 · 2015–2025 Question Bank
                  </div>
                  <h2 className="font-display text-2xl sm:text-4xl font-extrabold leading-tight">
                    Download &amp; Practice Past Entrance Papers Across All 27 Streams
                  </h2>
                  <p className="text-xs sm:text-sm text-emerald-100/90 max-w-xl leading-relaxed">
                    Access verified previous year test papers, answer keys, and section-wise solutions for national and state entrance exams.
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {['CLAT UG', 'JEE Main & Advanced', 'Karnataka KCET', 'CUET UG', 'NEET UG', 'CAT / MBA'].map(
                      (exam) => (
                        <span
                          key={exam}
                          className="px-3.5 py-2 rounded-xl bg-white/15 border border-white/15 text-white text-xs font-bold"
                        >
                          {exam}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
              <div className="lg:col-span-5 relative min-h-[240px]">
                <img
                  src={papersDeskImg}
                  alt="Entrance question booklets"
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </div>
          )}

          {/* Hover-Only Subtle Slider Arrows (hidden by default so no buttons clutter the poster) */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSlide((s) => (s + 2) % 3);
            }}
            className="hidden sm:flex opacity-0 group-hover:opacity-100 absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-lg items-center justify-center transition cursor-pointer z-10"
            aria-label="Previous Poster"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSlide((s) => (s + 1) % 3);
            }}
            className="hidden sm:flex opacity-0 group-hover:opacity-100 absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-lg items-center justify-center transition cursor-pointer z-10"
            aria-label="Next Poster"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Bottom Strip & Dots */}
          <div className="bg-slate-50 border-t border-slate-200/80 px-5 py-2.5 flex items-center justify-between gap-3">
            <span className="text-[11px] font-semibold text-slate-500">
              Poster {slide + 1} of 3 · Click anywhere on the poster to open the Student Enquiry Form
            </span>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSlide(i);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    slide === i ? 'w-7 bg-blue-700' : 'w-2 bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 2. CENTERED SEARCH BAR & TAGLINE BELOW POSTER */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-blue-200/80 shadow-2xs text-xs font-bold text-blue-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>1,659+ Entrance Exams · 2,510+ Previous Year Papers · Direct Campus Guidance</span>
          </div>

          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F294A] leading-[1.1]">
            Crack Your Upcoming Entrance Test with{' '}
            <span className="text-blue-700">India’s Smartest Prep Hub</span>
          </h1>

          <form
            onSubmit={handleQuickSearch}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-white p-2 rounded-2xl border border-slate-200 shadow-lg shadow-blue-900/5 focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-500/10 transition max-w-2xl mx-auto"
          >
            <div className="flex items-center flex-1 min-w-0 px-3">
              <Search className="w-4 h-4 text-blue-600 mr-2.5 shrink-0" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search exam or past paper (CLAT UG, JEE Main, KCET, CUET, NEET)..."
                className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none py-2"
              />
            </div>
            <button
              type="submit"
              className="btn-sheen px-6 py-3 rounded-xl bg-blue-700 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 transition cursor-pointer shrink-0"
            >
              <span>Search Papers</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* 3. EDTECH GOAL CARDS ROW */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {goalCards.map((g) => {
            const Icon = g.icon;
            return (
              <button
                key={g.title}
                onClick={() => onNavigate({ page: 'exams', streamId: g.streamId })}
                className="hover-lift group bg-white rounded-2xl border border-slate-200 hover:border-blue-400 p-4 text-left flex flex-col justify-between gap-2.5 shadow-2xs cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${g.tint} group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#0F294A] group-hover:text-blue-700 transition">
                    {g.title}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5 truncate">{g.sub}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
