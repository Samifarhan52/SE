import React, { useState } from 'react';
import {
  ArrowLeft, ArrowRight, CheckCircle2, Clock, FileText,
  Layers, Mail, MessageCircle, PhoneCall, ShieldCheck, Sparkles, Building2
} from 'lucide-react';
import officialLogo from '../assets/official-logo.png';
import {
  INDIAN_STATES, PUC_BOARDS, SUPPORT_EMAIL, UG_PROGRAMS, WHATSAPP_NUMBER
} from '../data/siteContent';
import { LeadSubmission, PageRoute } from '../types';

interface EnquiryFormPageProps {
  contextTitle?: string;
  prefillProgram?: string;
  prefillCollege?: string;
  savedProfile: Partial<LeadSubmission> | null;
  onNavigate: (route: PageRoute) => void;
  onSubmitEnquiry: (submission: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
}

export const EnquiryFormPage: React.FC<EnquiryFormPageProps> = ({
  contextTitle,
  prefillProgram,
  prefillCollege,
  savedProfile,
  onNavigate,
  onSubmitEnquiry,
}) => {
  const [form, setForm] = useState({
    fullName: savedProfile?.fullName || '',
    email: savedProfile?.email || '',
    phone: savedProfile?.phone || '',
    whatsapp: savedProfile?.whatsapp || '',
    state: savedProfile?.state || 'Karnataka',
    city: savedProfile?.city || '',
    board: savedProfile?.board || 'CBSE',
    preferredProgram: prefillProgram || savedProfile?.preferredProgram || 'ENGINEERING',
    firstCollege: prefillCollege || savedProfile?.firstCollege || '',
    secondCollege: savedProfile?.secondCollege || '',
    studyAbroad: savedProfile?.studyAbroad || 'NO',
    referralCode: '',
    counsellingType: 'ONLINE',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitEnquiry({
      contextTitle: contextTitle || 'Student Entrance & Direct Admission Enquiry',
      contextType: 'counselling',
      ...form,
    });
    onNavigate({ page: 'thank-you' });
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFDF5]/50 py-8 sm:py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        <button
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-blue-600 text-xs font-bold text-[#0F294A] hover:text-blue-700 shadow-2xs transition cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-2xl shadow-blue-950/10 overflow-hidden grid lg:grid-cols-12">
          {/* Left Sapphire Info Column */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#0F294A] via-[#133560] to-[#1D4ED8] text-white p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="bg-white rounded-2xl px-4 py-2.5 w-fit shadow-md">
                <img src={officialLogo} alt="Student Entrance" className="h-9 w-auto object-contain" />
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> Official Student &amp; Parent Desk
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                {contextTitle || 'Entrance Prep, Past Papers & Direct Admission Form'}
              </h1>

              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                Fill in your details below to unlock 2015–2025 Previous Year Question Papers, live timed mock tests, and personalized campus fee &amp; admission support across India’s top universities.
              </p>

              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-bold">
                {[
                  'CHRIST University',
                  'RV Institutions',
                  'BMSCE & MSRIT',
                  'PES University',
                  'VIT & Manipal',
                  'NLSIU & NLU Delhi',
                ].map((campus) => (
                  <div key={campus} className="px-3 py-2 rounded-xl bg-white/10 border border-white/15 truncate">
                    {campus}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-1.5 text-xs">
              <div className="text-blue-200">Need immediate assistance? (10:00 AM – 9:00 PM)</div>
              <div className="font-display font-extrabold text-base text-emerald-300">
                +91-9731998555 / 8884058241
              </div>
              <div className="text-blue-100/80">{SUPPORT_EMAIL}</div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 p-7 sm:p-10">
            <div className="mb-6">
              <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-700">
                Application &amp; Counselling Request
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#0F294A] mt-0.5">
                Complete Your Details
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Full Name*</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Ananya Sharma"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Email Address*</label>
                  <input
                    required
                    type="email"
                    placeholder="ananya@gmail.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Mobile Number*</label>
                  <input
                    required
                    type="tel"
                    placeholder="10-digit Mobile Number"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">WhatsApp Number*</label>
                  <input
                    required
                    type="tel"
                    placeholder="For PYP & Fee Guide Updates"
                    value={form.whatsapp}
                    onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">State*</label>
                  <select
                    required
                    value={form.state}
                    onChange={(e) => setForm({ ...form, state: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-blue-600"
                  >
                    {INDIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">City / Town*</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Bengaluru"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">12th / PUC Board*</label>
                  <select
                    required
                    value={form.board}
                    onChange={(e) => setForm({ ...form, board: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-blue-600"
                  >
                    {PUC_BOARDS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Target Stream / Program*</label>
                  <select
                    required
                    value={form.preferredProgram}
                    onChange={(e) => setForm({ ...form, preferredProgram: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-blue-600"
                  >
                    {UG_PROGRAMS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">1st College Preference*</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. Christ University / RVCE"
                    value={form.firstCollege}
                    onChange={(e) => setForm({ ...form, firstCollege: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">2nd College Preference*</label>
                  <input
                    required
                    type="text"
                    placeholder="e.g. BMSCE / PES / MSRIT"
                    value={form.secondCollege}
                    onChange={(e) => setForm({ ...form, secondCollege: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-3.5">
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Study Abroad?</label>
                  <select
                    value={form.studyAbroad}
                    onChange={(e) => setForm({ ...form, studyAbroad: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-blue-600"
                  >
                    <option value="NO">No — India</option>
                    <option value="YES">Yes — Abroad</option>
                    <option value="Maybe">Maybe</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Counselling Mode</label>
                  <select
                    value={form.counsellingType}
                    onChange={(e) => setForm({ ...form, counsellingType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-blue-600"
                  >
                    <option value="ONLINE">Online / Phone Call</option>
                    <option value="OFFICE">Bengaluru Office Visit</option>
                  </select>
                </div>
                <div>
                  <label className="text-[11px] font-bold text-slate-600 block mb-1">Coupon / Referral</label>
                  <input
                    type="text"
                    placeholder="Optional code"
                    value={form.referralCode}
                    onChange={(e) => setForm({ ...form, referralCode: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-600 block mb-1">
                  Target Exams or Questions (Optional)
                </label>
                <textarea
                  rows={2}
                  placeholder="Share specific entrance exams (CLAT, JEE, KCET, CUET) or college fee queries..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                />
              </div>

              <button
                type="submit"
                className="btn-sheen w-full py-4 rounded-xl bg-emerald-600 hover:bg-blue-700 text-white font-extrabold text-sm uppercase tracking-wider shadow-lg shadow-emerald-600/25 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Submit Enquiry &amp; Proceed</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ThankYouPageProps {
  submission: LeadSubmission | null;
  onNavigate: (route: PageRoute) => void;
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({ submission, onNavigate }) => {
  const referenceId = submission ? `SE-2026-${submission.id.slice(-5)}` : 'SE-2026-84920';

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-b from-[#EFF6FF] via-white to-[#ECFDF5]/60 py-10 sm:py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl border border-blue-100 shadow-2xl shadow-blue-950/10 overflow-hidden animate-page-enter">
          {/* Top Emerald & Royal Blue Confirmation Banner */}
          <div className="bg-gradient-to-br from-[#0F294A] via-[#133560] to-[#059669] text-white p-8 sm:p-12 text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-white text-emerald-600 flex items-center justify-center mx-auto shadow-xl">
              <CheckCircle2 className="w-11 h-11" />
            </div>

            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-extrabold uppercase tracking-[0.16em] text-emerald-200">
              Application Confirmed · Ref #{referenceId}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
              Thank You{submission?.fullName ? `, ${submission.fullName}` : ''}!
            </h1>

            <p className="text-sm sm:text-base text-blue-100 max-w-2xl mx-auto leading-relaxed">
              Your details have been received by the <strong className="text-white">Student Entrance Academic &amp; Admission Desk</strong>. Our dedicated counsellor will contact you soon on{' '}
              <strong className="text-emerald-300">
                {submission?.phone || 'your registered mobile number'}
              </strong>{' '}
              with tailored exam resources, past year papers, and campus fee guidance.
            </p>
          </div>

          <div className="p-7 sm:p-10 space-y-8">
            {/* What Happens Next Timeline */}
            <div className="space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-[0.16em] text-blue-700 text-center">
                What Happens Next
              </div>
              <div className="grid sm:grid-cols-3 gap-4">
                {[
                  {
                    icon: CheckCircle2,
                    step: '01 · Verified',
                    title: 'Profile Recorded',
                    desc: 'Your target entrance stream and campus shortlist are logged securely.',
                    tint: 'bg-emerald-50 text-emerald-700',
                  },
                  {
                    icon: Clock,
                    step: '02 · Within Hours',
                    title: 'We Will Contact You Soon',
                    desc: 'An academic advisor reaches out between 10:00 AM – 9:00 PM via Call / WhatsApp.',
                    tint: 'bg-blue-50 text-blue-700',
                  },
                  {
                    icon: FileText,
                    step: '03 · Unlocked Now',
                    title: 'Start Practicing',
                    desc: 'Access 2,510+ Past Question Papers & timed CBT mocks right away.',
                    tint: 'bg-indigo-50 text-indigo-700',
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.step}
                      className="rounded-2xl bg-slate-50 border border-slate-200/80 p-5 space-y-2.5"
                    >
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.tint}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                        {item.step}
                      </div>
                      <div className="font-display font-bold text-base text-[#0F294A]">{item.title}</div>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Submission Summary (if present) */}
            {submission && (
              <div className="rounded-2xl bg-[#EFF6FF]/60 border border-blue-100 p-5 sm:p-6 space-y-3">
                <div className="text-xs font-extrabold uppercase tracking-wider text-[#0F294A]">
                  Your Submitted Summary
                </div>
                <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs">
                  <div>
                    <div className="text-slate-500">Target Program</div>
                    <div className="font-bold text-[#0F294A] mt-0.5">{submission.preferredProgram}</div>
                  </div>
                  <div>
                    <div className="text-slate-500">College Preferences</div>
                    <div className="font-bold text-[#0F294A] mt-0.5">
                      {submission.firstCollege} · {submission.secondCollege}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Location</div>
                    <div className="font-bold text-[#0F294A] mt-0.5">
                      {submission.city}, {submission.state}
                    </div>
                  </div>
                  <div>
                    <div className="text-slate-500">Contact</div>
                    <div className="font-bold text-emerald-700 mt-0.5">{submission.phone}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Next Actions */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => onNavigate({ page: 'pyps' })}
                className="btn-sheen px-6 py-3.5 rounded-xl bg-blue-700 hover:bg-[#0F294A] text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md transition cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Explore Past Question Papers</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate({ page: 'exams' })}
                className="px-6 py-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>Browse All 27 Streams</span>
              </button>

              <button
                onClick={() => onNavigate({ page: 'colleges' })}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-slate-100 text-[#0F294A] border border-slate-200 font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition cursor-pointer"
              >
                <Building2 className="w-4 h-4 text-blue-700" />
                <span>Partner Colleges</span>
              </button>

              <button
                onClick={() => onNavigate({ page: 'home' })}
                className="px-5 py-3.5 rounded-xl text-slate-600 hover:text-[#0F294A] font-bold text-xs sm:text-sm cursor-pointer"
              >
                Return to Home Page
              </button>
            </div>

            {/* Direct Helpline Strip */}
            <div className="pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
              <div className="flex items-center gap-4 flex-wrap">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <PhoneCall className="w-4 h-4 text-blue-700" />
                  Helpline: +91-9731998555 (10 AM – 9 PM)
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <Mail className="w-4 h-4 text-blue-700" />
                  {SUPPORT_EMAIL}
                </span>
              </div>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                  `Hi Student Entrance Team, I submitted enquiry #${referenceId} (${submission?.fullName || 'Student'}).`
                )}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold transition"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
