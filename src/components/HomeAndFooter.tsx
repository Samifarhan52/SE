import React, { useState } from 'react';
import {
  ArrowRight, Users, ClipboardCheck, FileText, Award,
  MessageCircle, X, Mail, Globe, Building2, Layers,
  CheckCircle2, XCircle, Sparkles, Calendar
} from 'lucide-react';
import officialFooterLogo from '../assets/official-footer-logo.png';
import campusPreviewImg from '../assets/journey/step4-admission.jpg';
import {
  SAMPLE_MCQS, SUPPORT_EMAIL, UI_COPY, WHATSAPP_NUMBER
} from '../data/siteContent';
import { ActiveModalState, LanguageCode, PageRoute } from '../types';
import { JourneyFlow } from './JourneyFlow';

interface HomeBentoProps {
  lang: LanguageCode;
  onNavigate: (r: PageRoute) => void;
  onOpenModal: (m: ActiveModalState) => void;
}

export const HomeBento: React.FC<HomeBentoProps> = ({
  lang,
  onNavigate,
  onOpenModal,
}) => {
  const copy = UI_COPY[lang];

  // Live Interactive Homepage Question Sandbox state
  const [sampleTrack, setSampleTrack] = useState<'law' | 'engineering' | 'default'>('law');
  const [chosenOpt, setChosenOpt] = useState<number | null>(null);
  const sampleQ = SAMPLE_MCQS[sampleTrack][0];

  return (
    <div className="space-y-16 py-14 max-w-7xl mx-auto px-4">
      {/* 0. SIMPLE 4-STEP STUDENT JOURNEY FLOW (Right on Home Page) */}
      <JourneyFlow onNavigate={onNavigate} onOpenModal={onOpenModal} />

      {/* 1. SIGNATURE ASYMMETRIC BENTO SHOWCASE (Unique Interactive Hub) */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-700 mb-1.5">
              <Sparkles className="w-3.5 h-3.5" /> Interactive Learning Workspace
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F294A] tracking-tight">
              Try a Live Entrance Question or Jump to Any Section
            </h2>
          </div>
          <button
            onClick={() => onNavigate({ page: 'calendar' })}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-blue-600 hover:text-blue-700 text-xs font-bold text-slate-700 transition cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-blue-700" />
            2026–27 Exam Calendar →
          </button>
        </div>

        <div className="grid lg:grid-cols-12 gap-5">
          {/* TILE A (7 cols): Live Interactive Question Sandbox */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-7 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
                  Live Practice Sandbox · {sampleQ.subject}
                </span>
                <div className="inline-flex rounded-xl bg-slate-100 p-1">
                  {[
                    { id: 'law' as const, label: 'Law (CLAT)' },
                    { id: 'engineering' as const, label: 'Engg (JEE)' },
                    { id: 'default' as const, label: 'Aptitude' },
                  ].map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        setSampleTrack(t.id);
                        setChosenOpt(null);
                      }}
                      className={`px-3 py-1 rounded-lg text-[11px] font-bold transition cursor-pointer ${
                        sampleTrack === t.id ? 'bg-white text-[#0F294A] shadow-2xs' : 'text-slate-600'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-sm sm:text-base font-bold text-slate-900 leading-relaxed">
                {sampleQ.question}
              </div>

              <div className="grid sm:grid-cols-2 gap-2.5">
                {sampleQ.options.map((opt, idx) => {
                  const answered = chosenOpt !== null;
                  const isCorrect = idx === sampleQ.correctIndex;
                  const isPicked = idx === chosenOpt;
                  let style = 'bg-slate-50 border-slate-200 hover:border-blue-400 text-slate-800';
                  if (answered) {
                    if (isCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                    else if (isPicked) style = 'bg-rose-50 border-rose-400 text-rose-900';
                    else style = 'bg-slate-50 border-slate-200 opacity-60';
                  }
                  return (
                    <button
                      key={opt}
                      onClick={() => setChosenOpt(idx)}
                      className={`text-left px-3.5 py-2.5 rounded-xl border text-xs transition cursor-pointer flex items-center justify-between gap-2 ${style}`}
                    >
                      <span>
                        <strong className="mr-1.5">{String.fromCharCode(65 + idx)}.</strong>
                        {opt}
                      </span>
                      {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                      {answered && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {chosenOpt !== null && (
                <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-xs text-slate-900">
                  <strong>Explanation:</strong> {sampleQ.explanation}
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-slate-500">18,300+ Full-Length Timed Mock Tests Available</span>
              <button
                onClick={() =>
                  onOpenModal({
                    type: 'quiz',
                    examName: sampleTrack === 'law' ? 'CLAT UG' : sampleTrack === 'engineering' ? 'JEE Main' : 'General',
                    contextTitle: 'Full Timed CBT Simulator Demo',
                  })
                }
                className="btn-sheen px-4 py-2 rounded-xl bg-[#0F294A] hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5 transition cursor-pointer"
              >
                <span>Open Full CBT Simulator</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* TILE B (5 cols): Royal Sapphire Past Papers Vault Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0F294A] via-[#133560] to-[#1D4ED8] text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-6 shadow-xl">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-emerald-300">
                <FileText className="w-3.5 h-3.5" /> 2,510+ Past Question Papers
              </div>
              <h3 className="font-display text-2xl font-extrabold leading-tight">
                Previous Year Entrance Papers (2015–2025)
              </h3>
              <p className="text-xs text-blue-100/90 leading-relaxed">
                Filter past question papers by stream and year, inspect real question counts, and practice in solved PDF or interactive CBT mode.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {['2025', '2024', '2023', '2022', '2021', '2020'].map((yr) => (
                  <button
                    key={yr}
                    onClick={() => onNavigate({ page: 'pyps' })}
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-emerald-500 border border-white/15 text-xs font-bold transition cursor-pointer"
                  >
                    {yr} Papers
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => onNavigate({ page: 'pyps' })}
              className="btn-sheen w-full py-3 rounded-xl bg-white hover:bg-emerald-500 text-[#0F294A] hover:text-white font-extrabold text-xs uppercase tracking-wider inline-flex items-center justify-center gap-2 transition cursor-pointer"
            >
              <span>Enter Past Papers Vault</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* TILE D (6 cols): All 27 Streams Royal Blue & Emerald Card */}
          <button
            onClick={() => onNavigate({ page: 'exams' })}
            className="hover-lift group lg:col-span-6 text-left bg-gradient-to-br from-blue-700 via-blue-600 to-emerald-600 text-white rounded-3xl p-6 sm:p-7 flex flex-col justify-between gap-5 cursor-pointer shadow-lg"
          >
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                <Layers className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl">
                Explore All 27 Streams &amp; 1,659+ Exams
              </h3>
              <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                Engineering, Law, Management, CUET, Medical, Designing, Foreign Education, Banking, Defence, UPSC &amp; more.
              </p>
            </div>
            <div className="pt-3 border-t border-white/20 flex items-center justify-between text-xs font-bold">
              <span>Browse Full Directory</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </div>
          </button>

          {/* TILE E (6 cols): Direct Campus Admission & Fee Desk */}
          <button
            onClick={() => onNavigate({ page: 'colleges' })}
            className="hover-lift group lg:col-span-6 text-left bg-white rounded-3xl border border-slate-200 hover:border-emerald-500 overflow-hidden grid sm:grid-cols-12 cursor-pointer transition"
          >
            <div className="sm:col-span-5 h-44 sm:h-full overflow-hidden relative">
              <img
                src={campusPreviewImg}
                alt="Partner universities"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold uppercase">
                20+ Campuses
              </span>
            </div>
            <div className="sm:col-span-7 p-6 flex flex-col justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700">
                  <Building2 className="w-3.5 h-3.5" /> Admission &amp; Fee Desk
                </div>
                <h3 className="font-display font-extrabold text-xl text-[#0F294A] mt-1 group-hover:text-emerald-700 transition">
                  Partner Colleges &amp; Fees
                </h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                  Compare Christ, RVCE, BMSCE, MSRIT, PES, VIT, Manipal &amp; request detailed campus fee guides.
                </p>
              </div>
              <div className="text-xs font-bold text-[#0F294A] group-hover:text-emerald-700 flex items-center gap-1 pt-2 border-t border-slate-100">
                Explore Colleges <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </button>
        </div>
      </section>

      {/* 2. COMPACT STATS STRIP */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Users, val: '20,774+', label: copy.statsUsers },
          { icon: ClipboardCheck, val: '1,659+', label: copy.statsExams },
          { icon: FileText, val: '85,830+', label: copy.statsTests },
          { icon: Award, val: '2,510+', label: 'Previous Year Papers' },
        ].map((st) => {
          const Icon = st.icon;
          return (
            <div
              key={st.label}
              className="bg-white rounded-2xl border border-slate-200 p-5 flex items-center gap-4 shadow-2xs"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <div className="font-display text-2xl font-extrabold text-[#0F294A]">{st.val}</div>
                <div className="text-xs font-semibold text-slate-500">{st.label}</div>
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
};

interface FooterProps {
  lang: LanguageCode;
  onLangChange: (lang: LanguageCode) => void;
  onNavigate: (r: PageRoute) => void;
  onOpenModal: (m: ActiveModalState) => void;
}

export const PortalFooter: React.FC<FooterProps> = ({
  lang,
  onLangChange,
  onNavigate,
  onOpenModal,
}) => {
  const [waOpen, setWaOpen] = useState(false);

  return (
    <>
      <footer className="bg-[#0F294A] text-blue-100/80 pt-12 pb-8 border-t border-blue-900/60">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-blue-900/60">
            <div className="md:col-span-4 space-y-4">
              {/* Official High-Res Footer Certification & Brand Composite */}
              <div className="bg-white rounded-2xl p-3 w-fit shadow-md">
                <img
                  src={officialFooterLogo}
                  alt="Student Entrance — ISO 9001, ESC Member & Google for Education Certified Educator"
                  className="h-20 w-auto object-contain"
                />
              </div>
              <div className="text-xs space-y-1">
                <div className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-emerald-400" />
                  <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-white">{SUPPORT_EMAIL}</a>
                </div>
                <div className="text-slate-400">Bangalore, Karnataka, India · +91 9731998555</div>
              </div>
            </div>

            <div className="md:col-span-5 grid grid-cols-2 sm:grid-cols-4 gap-6 text-xs">
              <div>
                <div className="font-bold text-white uppercase tracking-wider mb-3">EXPLORE</div>
                <ul className="space-y-2">
                  <li><button onClick={() => onNavigate({ page: 'home', section: 'journey' })} className="hover:text-white cursor-pointer">How to Start</button></li>
                  <li><button onClick={() => onNavigate({ page: 'exams' })} className="hover:text-white cursor-pointer">All 27 Streams</button></li>
                  <li><button onClick={() => onNavigate({ page: 'pyps' })} className="hover:text-white cursor-pointer">Past Papers</button></li>
                </ul>
              </div>
              <div>
                <div className="font-bold text-white uppercase tracking-wider mb-3">CAMPUSES</div>
                <ul className="space-y-2">
                  <li><button onClick={() => onNavigate({ page: 'colleges' })} className="hover:text-white cursor-pointer">Partner Colleges</button></li>
                  <li><button onClick={() => onNavigate({ page: 'plans' })} className="hover:text-white cursor-pointer">Plans &amp; Key</button></li>
                </ul>
              </div>
              <div>
                <div className="font-bold text-white uppercase tracking-wider mb-3">HELP</div>
                <ul className="space-y-2">
                  <li><button onClick={() => onNavigate({ page: 'calendar' })} className="hover:text-white cursor-pointer">Exam Calendar</button></li>
                  <li>
                    <button
                      onClick={() => onOpenModal({ type: 'lead-gate', contextTitle: 'Contact Student Entrance', contextType: 'contact' })}
                      className="hover:text-white cursor-pointer"
                    >
                      Contact Us
                    </button>
                  </li>
                </ul>
              </div>
              <div>
                <div className="font-bold text-white uppercase tracking-wider mb-3">BUSINESS</div>
                <ul className="space-y-2">
                  <li>
                    <a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Advertise`} target="_blank" rel="noreferrer" className="hover:text-white">
                      Advertise with us
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="md:col-span-3 space-y-4">
              <div className="text-xs font-bold text-white uppercase tracking-wider">Language &amp; Apps</div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-slate-400" />
                <select
                  value={lang}
                  onChange={(e) => onLangChange(e.target.value as LanguageCode)}
                  className="bg-slate-900 border border-slate-700 text-xs text-white rounded-lg px-3 py-1.5 focus:outline-none"
                >
                  <option value="en">🌐 English</option>
                  <option value="hi">हिन्दी</option>
                  <option value="es">Español</option>
                </select>
              </div>
              <div className="flex flex-wrap gap-2 text-xs">
                <a
                  href="https://play.google.com/store/apps/details?id=com.app.studententrance.studententrance"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-slate-500 font-bold text-white"
                >
                  Google Play
                </a>
                <a
                  href="https://apps.apple.com/app/student-entrance/id6478960324"
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 hover:border-slate-500 font-bold text-white"
                >
                  App Store
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
            <div>Copyright © 2026 Student Entrance</div>
            <div className="flex flex-wrap items-center gap-3">
              {(['Disclaimer', 'Terms and Conditions', 'Privacy Policy', 'Refund Policy', 'Sitemap'] as const).map((item) => (
                <button
                  key={item}
                  onClick={() => onOpenModal({ type: 'legal', legalTab: item })}
                  className="hover:text-slate-300 cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Assistant */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2">
        {waOpen && (
          <div className="animate-menu-drop w-72 bg-white rounded-2xl shadow-2xl border-2 border-emerald-400 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">SE</div>
                <div>
                  <div className="font-display font-bold text-sm text-slate-900">Dear Student !!</div>
                  <div className="text-[11px] text-emerald-600 font-semibold">Online · 10 AM – 9 PM</div>
                </div>
              </div>
              <button onClick={() => setWaOpen(false)} className="p-1 rounded-full hover:bg-slate-100 cursor-pointer">
                <X className="w-4 h-4 text-slate-500" />
              </button>
            </div>
            <div className="space-y-1.5">
              {[
                { label: '📝 Entrance Exam & PYPs', text: 'I want information about Entrance Exams and PYPs.' },
                { label: '🎯 Management Quota Seats', text: 'I want details about Management Quota Seats.' },
                { label: '❓ General Enquiry', text: 'I have a general enquiry.' },
              ].map((opt) => (
                <a
                  key={opt.label}
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(opt.text)}`}
                  target="_blank"
                  rel="noreferrer"
                  className="block w-full text-left px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-900 text-xs font-bold transition"
                >
                  {opt.label}
                </a>
              ))}
            </div>
          </div>
        )}
        <button
          onClick={() => setWaOpen((v) => !v)}
          className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-xl shadow-emerald-500/30 hover:scale-105 transition cursor-pointer"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">Chat with us</span>
        </button>
      </div>
    </>
  );
};
