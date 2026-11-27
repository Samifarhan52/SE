import React, { useState } from 'react';
import {
  ArrowLeft, FileText, Lock, Unlock, MapPin, CheckCircle2, Building2,
  Sparkles, Calendar, Newspaper, Play, KeyRound, Send, Search, Award
} from 'lucide-react';
import { EXAM_STREAMS, getExamMetrics } from '../data/examsCatalog';
import {
  CURRENT_AFFAIRS_ITEMS, DEMO_VIDEOS, EXAM_CALENDAR_ITEMS,
  MEGA_PACKAGES, PARTNER_COLLEGES, SUBSCRIPTION_PLANS, TESTIMONIALS
} from '../data/siteContent';
import { ActiveModalState, ExamStream, LeadSubmission, PageRoute, PartnerCollege } from '../types';

/* -------------------------------------------------------------------------- */
/* 1. PREVIOUS YEAR PAPERS VAULT PAGE (/pyps)                                 */
/* -------------------------------------------------------------------------- */
export const PreviousPapersPage: React.FC<{
  onNavigate: (r: PageRoute) => void;
  onSelectExam: (examName: string, stream: ExamStream) => void;
  onOpenModal: (m: ActiveModalState) => void;
  isLeadVerified: boolean;
  unlockedItems: string[];
  onUnlockItem: (key: string) => void;
}> = ({ onNavigate, onSelectExam, onOpenModal, isLeadVerified, unlockedItems, onUnlockItem }) => {
  const [selectedStream, setSelectedStream] = useState<number | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<string>('2025');
  const [q, setQ] = useState('');

  const streamsToShow = selectedStream === 'all' ? EXAM_STREAMS.slice(0, 8) : EXAM_STREAMS.filter((s) => s.id === selectedStream);
  const items: { exam: string; sub: string; stream: ExamStream }[] = [];
  for (const s of streamsToShow) {
    for (const sub of s.subcategories) {
      for (const ex of sub.exams) {
        if (!q.trim() || ex.toLowerCase().includes(q.toLowerCase()) || s.name.toLowerCase().includes(q.toLowerCase())) {
          items.push({ exam: ex, sub: sub.name, stream: s });
        }
      }
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <button
            onClick={() => onNavigate({ page: 'home' })}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 mb-2 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
          </button>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
            Previous Year Entrance Test Papers Vault
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Filter solved past papers (2018–2025) across streams. Submit the student form once to unlock all papers &amp; CBT mode.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search exam (e.g. CLAT, JEE, KCET)..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-2xl text-xs focus:outline-none focus:border-blue-600"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-slate-200">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setSelectedStream('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${
              selectedStream === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            Top Streams
          </button>
          {EXAM_STREAMS.slice(0, 8).map((s) => (
            <button
              key={s.id}
              onClick={() => setSelectedStream(s.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${
                selectedStream === s.id ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {s.name}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-slate-500">Year:</span>
          {['2025', '2024', '2023', '2022', '2021'].map((yr) => (
            <button
              key={yr}
              onClick={() => setSelectedYear(yr)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition ${
                selectedYear === yr ? 'bg-amber-400 text-slate-950' : 'bg-slate-100 text-slate-600'
              }`}
            >
              {yr}
            </button>
          ))}
        </div>
      </div>

      {/* Papers Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.slice(0, 24).map(({ exam, sub, stream }) => {
          const key = `pyp:${exam}:${selectedYear}`;
          const unlocked = isLeadVerified || unlockedItems.includes(key);
          const m = getExamMetrics(exam);
          return (
            <div
              key={`${stream.id}-${exam}`}
              className="hover-lift bg-white rounded-2xl border border-slate-200 p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700">
                    {stream.name}
                  </span>
                  <span className="text-xs font-extrabold text-amber-600">{selectedYear} Paper</span>
                </div>
                <h3 className="font-display font-bold text-base text-slate-900 mt-2.5">{exam}</h3>
                <p className="text-xs text-slate-500 mt-0.5">{sub} · {m.mockTests} Mock Tests</p>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-slate-100">
                <button
                  onClick={() => {
                    if (unlocked) {
                      onUnlockItem(key);
                      onOpenModal({
                        type: 'quiz',
                        examName: exam,
                        contextTitle: `${exam} (${selectedYear} Previous Year Paper)`,
                      });
                    } else {
                      onOpenModal({
                        type: 'lead-gate',
                        contextTitle: `Unlock ${exam} (${selectedYear} Previous Year Paper)`,
                        contextType: 'pyp',
                        examName: exam,
                        onUnlocked: () => {
                          onUnlockItem(key);
                          onOpenModal({
                            type: 'quiz',
                            examName: exam,
                            contextTitle: `${exam} (${selectedYear} Previous Year Paper)`,
                          });
                        },
                      });
                    }
                  }}
                  className={`flex-1 py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
                    unlocked ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : 'bg-slate-900 hover:bg-blue-600 text-white'
                  }`}
                >
                  {unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                  {unlocked ? 'Open Solved Paper' : 'Form & Unlock'}
                </button>
                <button
                  onClick={() => onSelectExam(exam, stream)}
                  className="px-3 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold cursor-pointer transition"
                  title="Open Full Exam Page"
                >
                  <FileText className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 2. COLLEGES DIRECTORY & DETAIL PAGES (/colleges & /colleges/:id)           */
/* -------------------------------------------------------------------------- */
export const CollegesDirectoryPage: React.FC<{
  onNavigate: (r: PageRoute) => void;
  onSelectCollege: (c: PartnerCollege) => void;
}> = ({ onNavigate, onSelectCollege }) => {
  const [cityFilter, setCityFilter] = useState('All');
  const cities = ['All', 'Bengaluru', 'All India', 'Chennai', 'Mumbai', 'Pune', 'Manipal'];

  const list = PARTNER_COLLEGES.filter((c) =>
    cityFilter === 'All' ? true : c.city.toLowerCase().includes(cityFilter.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">
      <div>
        <button
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 mb-2 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </button>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Partner Colleges, Universities &amp; Entrance Boards
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Select any institution to view accepted entrance tests, campus fee structure, and submit an admission guidance form.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {cities.map((city) => (
          <button
            key={city}
            onClick={() => setCityFilter(city)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition cursor-pointer ${
              cityFilter === city ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
            }`}
          >
            {city}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {list.map((c) => (
          <button
            key={c.id}
            onClick={() => onSelectCollege(c)}
            className="hover-lift group text-left bg-white rounded-3xl border border-slate-200 p-5 flex flex-col justify-between gap-4 cursor-pointer"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div
                  className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center p-1.5 border shadow-2xs"
                  style={{ borderColor: `${c.accentColor}30` }}
                >
                  {c.logo ? (
                    <img src={c.logo} alt={c.name} loading="lazy" decoding="async" className="w-full h-full object-contain rounded-lg" />
                  ) : (
                    <span className="font-display font-extrabold text-xs" style={{ color: c.accentColor }}>
                      {c.shortName}
                    </span>
                  )}
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full">
                  <MapPin className="w-3 h-3" /> {c.city}
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg text-slate-900 group-hover:text-blue-600 transition">
                  {c.name}
                </h3>
                <div className="text-xs text-slate-500 mt-0.5">{c.category}</div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {c.programs.slice(0, 4).map((p) => (
                  <span key={p} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-semibold">
                    {p}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-blue-600">
              <span>View Fees &amp; Admission Form</span>
              <span className="group-hover:translate-x-1 transition">→</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export const CollegeDetailPage: React.FC<{
  college: PartnerCollege;
  onNavigate: (r: PageRoute) => void;
  onSubmitLead: (sub: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
}> = ({ college, onNavigate, onSubmitLead }) => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', program: college.programs[0] || 'ENGINEERING', city: '' });
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <button
        onClick={() => onNavigate({ page: 'colleges' })}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" /> Back to Colleges Directory
      </button>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center p-1.5 border shrink-0 shadow-xs"
              style={{ borderColor: `${college.accentColor}30` }}
            >
              {college.logo ? (
                <img src={college.logo} alt={college.name} className="w-full h-full object-contain rounded-xl" />
              ) : (
                <span className="font-display font-extrabold text-sm" style={{ color: college.accentColor }}>
                  {college.shortName}
                </span>
              )}
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700">
                <MapPin className="w-3.5 h-3.5" /> {college.city}
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">{college.name}</h1>
              <div className="text-xs text-slate-500 mt-0.5">{college.category}</div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Accepted Entrances</div>
              <div className="text-sm font-bold text-slate-900 mt-1">{college.entranceAccepted}</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Fee Structure &amp; Seats</div>
              <div className="text-sm font-bold text-slate-900 mt-1">{college.feeSummary}</div>
            </div>
          </div>

          <div>
            <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2">Popular Programs</div>
            <div className="flex flex-wrap gap-2">
              {college.programs.map((p) => (
                <span key={p} className="px-3.5 py-1.5 rounded-xl bg-blue-50 text-blue-800 text-xs font-bold border border-blue-100">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-amber-700" />
              Counsellor Support Included
            </div>
            <p>
              Our desk helps students &amp; parents with entrance test strategy, past papers, application timelines, management quota guidance, and complete campus fee breakdowns.
            </p>
          </div>
        </div>

        {/* Dedicated On-Page Form */}
        <div className="lg:col-span-5 bg-[#0B1120] text-white rounded-3xl p-6 sm:p-7 shadow-xl space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
            Campus Admission &amp; Fee Inquiry Form
          </div>
          <h2 className="font-display text-xl font-extrabold">
            Request {college.shortName} Fee Structure &amp; Papers
          </h2>

          {sent ? (
            <div className="p-6 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-center space-y-2">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
              <div className="font-bold text-base">Inquiry Saved!</div>
              <p className="text-xs text-slate-200">
                Our counsellor will share {college.name} fee details &amp; entrance prep materials shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSubmitLead({
                  contextTitle: `${college.name} — Campus Fee & Admission Form`,
                  contextType: 'college',
                  fullName: form.name,
                  email: form.email,
                  phone: form.phone,
                  whatsapp: form.phone,
                  state: 'Karnataka',
                  city: form.city || college.city,
                  board: 'CBSE',
                  preferredProgram: form.program,
                  firstCollege: college.name,
                  secondCollege: '',
                  studyAbroad: 'NO',
                });
                setSent(true);
              }}
              className="space-y-3"
            >
              <input
                required
                placeholder="Student Full Name*"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-xs focus:outline-none"
              />
              <input
                required
                type="email"
                placeholder="Email Address*"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-xs focus:outline-none"
              />
              <input
                required
                type="tel"
                placeholder="Phone / WhatsApp Number*"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-xs focus:outline-none"
              />
              <input
                required
                placeholder="Current City*"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-xs focus:outline-none"
              />
              <select
                value={form.program}
                onChange={(e) => setForm({ ...form, program: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-xs focus:outline-none"
              >
                {college.programs.map((p) => (
                  <option key={p} value={p}>
                    Program: {p}
                  </option>
                ))}
              </select>
              <button
                type="submit"
                className="btn-sheen w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider cursor-pointer transition"
              >
                Submit &amp; Unlock Fee Guide
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 3. SUBSCRIPTION PLANS & ACTIVATION PAGE (/plans)                           */
/* -------------------------------------------------------------------------- */
export const PlansPage: React.FC<{
  onNavigate: (r: PageRoute) => void;
  onOpenModal: (m: ActiveModalState) => void;
}> = ({ onNavigate, onOpenModal }) => (
  <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <button
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 mb-2 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </button>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Subscription Plans &amp; Mega Pass
        </h1>
        <p className="text-sm text-slate-600 mt-1">
          Unlock all Previous Year Question Papers, Mock Tests, E-Library PDFs, and 1-on-1 Admission Counselling.
        </p>
      </div>
      <button
        onClick={() => onOpenModal({ type: 'activation' })}
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:border-slate-900 text-xs font-bold cursor-pointer transition"
      >
        <KeyRound className="w-4 h-4 text-blue-600" />
        Have a 10-Digit Activation Key?
      </button>
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {SUBSCRIPTION_PLANS.map((plan) => (
        <div
          key={plan.id}
          className={`hover-lift rounded-3xl p-6 border flex flex-col justify-between ${
            plan.highlight
              ? 'bg-[#0B1120] text-white border-blue-500 shadow-2xl'
              : 'bg-white text-slate-900 border-slate-200 shadow-sm'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display font-extrabold text-lg">{plan.name}</h3>
              {plan.badge && (
                <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold">
                  {plan.badge}
                </span>
              )}
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-display text-3xl font-extrabold">₹{plan.price}</span>
              <span className="text-xs opacity-60 line-through">₹{plan.originalPrice}</span>
            </div>
            <div className="text-xs font-bold text-emerald-500 mt-0.5 mb-5">{plan.duration}</div>
            <ul className="space-y-2.5 text-xs mb-6">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() =>
              onOpenModal({
                type: 'lead-gate',
                contextTitle: `Subscribe: ${plan.name} Plan (₹${plan.price})`,
                contextType: 'plan',
              })
            }
            className={`btn-sheen w-full py-3 rounded-xl font-extrabold text-xs uppercase tracking-wider transition cursor-pointer ${
              plan.highlight
                ? 'bg-blue-600 hover:bg-blue-500 text-white'
                : 'bg-slate-900 hover:bg-blue-600 text-white'
            }`}
          >
            Buy {plan.name} →
          </button>
        </div>
      ))}
    </div>

    {/* Mega Package Row */}
    <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 uppercase">
            <Award className="w-4 h-4" /> All-Access Mega Package
          </div>
          <h2 className="font-display text-2xl font-extrabold text-slate-900">
            16+ Exam Categories · 83,100+ Mock Tests
          </h2>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MEGA_PACKAGES.map((pkg) => (
          <div key={pkg.days} className="hover-lift rounded-2xl border border-slate-200 p-4 bg-[#FAF9F6] space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display font-bold text-sm">{pkg.label}</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[10px] font-bold">
                {pkg.save}
              </span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-2xl font-extrabold text-slate-900">₹{pkg.price}</span>
              <span className="text-xs text-slate-400 line-through">₹{pkg.original}</span>
            </div>
            <button
              onClick={() =>
                onOpenModal({
                  type: 'lead-gate',
                  contextTitle: `Mega Package (${pkg.label}) — ₹${pkg.price}`,
                  contextType: 'plan',
                })
              }
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold transition cursor-pointer"
            >
              Select Mega Pass
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* -------------------------------------------------------------------------- */
/* 4. CALENDAR, NEWS, DEMO VIDEOS & COUNSELLING (/calendar)                   */
/* -------------------------------------------------------------------------- */
export const CalendarNewsPage: React.FC<{
  onNavigate: (r: PageRoute) => void;
  onOpenModal: (m: ActiveModalState) => void;
  onSubmitLead: (sub: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
}> = ({ onNavigate, onOpenModal, onSubmitLead }) => {
  const [inlineForm, setInlineForm] = useState({ name: '', email: '', phone: '', type: 'ONLINE' });
  const [done, setDone] = useState(false);

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">
      <div>
        <button
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 mb-2 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </button>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
          Exam Calendar, Current Affairs &amp; Interview Desk
        </h1>
      </div>

      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="bg-[#0B1120] text-white px-5 py-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <Calendar className="w-4 h-4 text-amber-400" />
              2026–2027 Entrance Exam Schedule
            </div>
            <div className="divide-y divide-slate-100">
              {EXAM_CALENDAR_ITEMS.map((row) => (
                <div key={row.exam} className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div>
                    <div className="font-bold text-slate-900">{row.exam}</div>
                    <div className="text-slate-500">{row.stream}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-blue-700">{row.window}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                      {row.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-blue-600">
              <Newspaper className="w-4 h-4" /> Current Affairs &amp; Daily News
            </div>
            {CURRENT_AFFAIRS_ITEMS.map((c) => (
              <div key={c.id} className="hover-lift bg-white rounded-2xl border border-slate-200 p-5 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-blue-50 text-blue-700">
                    {c.tag} · {c.date}
                  </span>
                  <h3 className="font-display font-bold text-sm text-slate-900 mt-1.5">{c.title}</h3>
                  <p className="text-xs text-slate-600 mt-1">{c.summary}</p>
                </div>
                <button
                  onClick={() =>
                    onOpenModal({
                      type: 'lead-gate',
                      contextTitle: `Read Capsule: ${c.title}`,
                      contextType: 'pyp',
                    })
                  }
                  className="shrink-0 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold cursor-pointer transition"
                >
                  Read →
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Counselling Form */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-[#0B1120] text-white rounded-3xl p-6 sm:p-7 shadow-xl space-y-4">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 uppercase">
              <Sparkles className="w-3.5 h-3.5" /> Interview Tips &amp; Counselling
            </div>
            <h2 className="font-display text-2xl font-extrabold">Book Personal Guidance</h2>
            {done ? (
              <div className="p-5 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <div className="font-bold text-sm">Booked! We will contact {inlineForm.phone}.</div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSubmitLead({
                    contextTitle: `Interview Tips & ${inlineForm.type} Counselling`,
                    contextType: 'counselling',
                    fullName: inlineForm.name,
                    email: inlineForm.email,
                    phone: inlineForm.phone,
                    whatsapp: inlineForm.phone,
                    state: 'Karnataka',
                    city: 'Bengaluru',
                    board: 'CBSE',
                    preferredProgram: 'Other',
                    firstCollege: 'Counselling Desk',
                    secondCollege: '',
                    studyAbroad: 'NO',
                    counsellingType: inlineForm.type,
                  });
                  setDone(true);
                }}
                className="space-y-3"
              >
                <input
                  required
                  placeholder="Full Name*"
                  value={inlineForm.name}
                  onChange={(e) => setInlineForm({ ...inlineForm, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-xs focus:outline-none"
                />
                <input
                  required
                  type="email"
                  placeholder="Email*"
                  value={inlineForm.email}
                  onChange={(e) => setInlineForm({ ...inlineForm, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-xs focus:outline-none"
                />
                <input
                  required
                  type="tel"
                  placeholder="Phone / WhatsApp (+91)*"
                  value={inlineForm.phone}
                  onChange={(e) => setInlineForm({ ...inlineForm, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-xs focus:outline-none"
                />
                <select
                  value={inlineForm.type}
                  onChange={(e) => setInlineForm({ ...inlineForm, type: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-xs focus:outline-none"
                >
                  <option value="ONLINE">Counselling: ONLINE</option>
                  <option value="OFFLINE">Counselling: OFFLINE (Bengaluru)</option>
                </select>
                <button
                  type="submit"
                  className="btn-sheen w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition"
                >
                  <Send className="w-3.5 h-3.5" /> Submit Counselling Form
                </button>
              </form>
            )}
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-5 space-y-3">
            <div className="font-display font-bold text-sm text-slate-900">Platform Walkthrough Videos</div>
            {DEMO_VIDEOS.map((v) => (
              <button
                key={v.id}
                onClick={() => onOpenModal({ type: 'video', videoTitle: v.title })}
                className="w-full flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 hover:bg-blue-50 transition text-left cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <Play className="w-4 h-4 text-rose-600 shrink-0" />
                  <span className="text-xs font-bold text-slate-800">{v.title}</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">{v.duration}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="grid md:grid-cols-3 gap-5 pt-4">
        {TESTIMONIALS.map((t) => (
          <div key={t.name} className="hover-lift bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
            <p className="text-xs text-slate-600 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
            <div className="pt-2 border-t border-slate-100">
              <div className="font-bold text-xs text-slate-900">{t.name}</div>
              <div className="text-[11px] font-semibold text-emerald-700">{t.target}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
