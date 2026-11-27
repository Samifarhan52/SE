import React, { useState } from 'react';
import {
  X, CheckCircle2, KeyRound, Play, ShieldCheck,
  FileText, ExternalLink, Sparkles
} from 'lucide-react';
import {
  INDIAN_STATES, PUC_BOARDS, UG_PROGRAMS, WHATSAPP_NUMBER, SUPPORT_EMAIL
} from '../data/siteContent';
import { ActiveModalState, LeadSubmission } from '../types';

interface LeadFormModalProps {
  modal: ActiveModalState;
  savedProfile: Partial<LeadSubmission> | null;
  onClose: () => void;
  onSubmitLead: (submission: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
}

export const LeadFormModal: React.FC<LeadFormModalProps> = ({
  modal,
  savedProfile,
  onClose,
  onSubmitLead,
}) => {
  const [form, setForm] = useState({
    fullName: savedProfile?.fullName || '',
    email: savedProfile?.email || '',
    phone: savedProfile?.phone || '',
    whatsapp: savedProfile?.whatsapp || '',
    state: savedProfile?.state || 'Karnataka',
    city: savedProfile?.city || '',
    board: savedProfile?.board || 'CBSE',
    preferredProgram: modal.prefillProgram || savedProfile?.preferredProgram || 'ENGINEERING',
    firstCollege: modal.prefillCollege || savedProfile?.firstCollege || '',
    secondCollege: savedProfile?.secondCollege || '',
    studyAbroad: savedProfile?.studyAbroad || 'NO',
    referralCode: '',
    counsellingType: 'ONLINE',
  });
  const [done, setDone] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitLead({
      contextTitle: modal.contextTitle || 'Student Entrance Registration',
      contextType: modal.contextType || 'signup',
      ...form,
    });
    setDone(true);
    if (modal.onUnlocked) {
      setTimeout(() => {
        onClose();
        modal.onUnlocked?.();
      }, 900);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[92vh] grid md:grid-cols-12">
        {/* Left Brand & Direct Admission Support Column */}
        <div className="hidden md:flex md:col-span-5 bg-gradient-to-br from-indigo-950 via-indigo-900 to-slate-900 text-white p-6 flex-col justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/20 text-amber-300 text-[11px] font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Direct Admission &amp; Exam Support
            </div>
            <h3 className="font-display text-2xl font-extrabold leading-tight">
              Application / Entrance / Fee / Management Quota Seat
            </h3>
            <p className="text-xs text-indigo-100 leading-relaxed">
              Complete this quick student registration form to unlock Previous Year Question Papers, live mock tests, and personalized campus fee structures.
            </p>
            <div className="grid grid-cols-2 gap-2 pt-2 text-[11px] font-bold">
              {['CHRIST University', 'ST. JOSEPH’S (SJU)', 'RV Institutions', 'BMSCE', 'MSRIT', 'PES University', 'VIT & Manipal', 'JAIN & NMIMS'].map(
                (col) => (
                  <div key={col} className="px-2.5 py-2 rounded-xl bg-white/10 border border-white/15 truncate">
                    {col}
                  </div>
                )
              )}
            </div>
          </div>

          <div className="pt-4 border-t border-white/15 text-xs text-indigo-100">
            <div>More Information (10 AM – 9 PM):</div>
            <div className="font-bold text-emerald-300 text-sm mt-0.5">+91-9731998555 / 8884058241</div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="md:col-span-7 p-6 overflow-y-auto thin-scroll max-h-[92vh]">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                Form Required to Proceed
              </div>
              <h4 className="font-display text-lg font-extrabold text-slate-900">
                {modal.contextTitle || 'Dear Student, Welcome!'}
              </h4>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          {done ? (
            <div className="py-10 text-center space-y-3">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h5 className="font-display text-xl font-extrabold text-slate-900">
                Registration Verified &amp; Unlocked!
              </h5>
              <p className="text-sm text-slate-600 max-w-sm mx-auto">
                Thank you, <strong>{form.fullName}</strong>. Your request for{' '}
                <strong>{modal.contextTitle}</strong> is saved. You now have unlocked access across the portal.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hi Student Entrance, I just submitted the form for ${modal.contextTitle}. Name: ${form.fullName}, Program: ${form.preferredProgram}, 1st Pref: ${form.firstCollege}`
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500 text-white text-xs font-bold"
                >
                  Connect on WhatsApp <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <button
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
                >
                  Continue Exploring
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  placeholder="Full Name*"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address*"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  type="tel"
                  placeholder="Phone Number*"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                />
                <input
                  required
                  type="tel"
                  placeholder="WhatsApp Number for College Updates*"
                  value={form.whatsapp}
                  onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <select
                  required
                  value={form.state}
                  onChange={(e) => setForm({ ...form, state: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-indigo-500"
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <input
                  required
                  type="text"
                  placeholder="City*"
                  value={form.city}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <select
                  required
                  value={form.board}
                  onChange={(e) => setForm({ ...form, board: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-indigo-500"
                >
                  {PUC_BOARDS.map((b) => (
                    <option key={b} value={b}>
                      PUC / 12th Board: {b}
                    </option>
                  ))}
                </select>
                <select
                  required
                  value={form.preferredProgram}
                  onChange={(e) => setForm({ ...form, preferredProgram: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-indigo-500"
                >
                  {UG_PROGRAMS.map((p) => (
                    <option key={p} value={p}>
                      Preferred Program: {p}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  required
                  type="text"
                  placeholder="First Preference of UG/PG College*"
                  value={form.firstCollege}
                  onChange={(e) => setForm({ ...form, firstCollege: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                />
                <input
                  required
                  type="text"
                  placeholder="Second Preference of UG/PG College*"
                  value={form.secondCollege}
                  onChange={(e) => setForm({ ...form, secondCollege: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-3">
                <select
                  value={form.studyAbroad}
                  onChange={(e) => setForm({ ...form, studyAbroad: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs bg-white focus:outline-none focus:border-indigo-500"
                >
                  <option value="NO">Planning Study Abroad? — NO</option>
                  <option value="YES">Planning Study Abroad? — YES</option>
                  <option value="Maybe">Planning Study Abroad? — Maybe</option>
                </select>
                <input
                  type="text"
                  placeholder="Referral / Coupon Code (Optional)"
                  value={form.referralCode}
                  onChange={(e) => setForm({ ...form, referralCode: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs uppercase tracking-wider shadow-md shadow-emerald-500/25 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-4 h-4" />
                Submit Form &amp; Unlock Access
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export const ActivationKeyModal: React.FC<{
  onClose: () => void;
  onActivated: (key: string) => void;
}> = ({ onClose, onActivated }) => {
  const [key, setKey] = useState('');
  const [status, setStatus] = useState<'idle' | 'success'>('idle');

  const isValid = key.trim().length === 10;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-display font-bold text-slate-900">
            <KeyRound className="w-5 h-5 text-indigo-600" />
            <span>Activation Key</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100 cursor-pointer">
            <X className="w-4 h-4" />
          </button>
        </div>

        {status === 'success' ? (
          <div className="text-center py-4 space-y-2">
            <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
            <div className="font-bold text-slate-900">Key {key.toUpperCase()} Applied!</div>
            <p className="text-xs text-slate-600">All test series &amp; previous year papers are unlocked.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!isValid) return;
              onActivated(key.trim().toUpperCase());
              setStatus('success');
              setTimeout(onClose, 1000);
            }}
            className="space-y-3"
          >
            <p className="text-xs text-slate-600">
              Please enter your 10-digit Activation Key below (try demo key{' '}
              <button
                type="button"
                onClick={() => setKey('SE2026FREE')}
                className="font-mono font-bold text-indigo-600 underline cursor-pointer"
              >
                SE2026FREE
              </button>
              ).
            </p>
            <input
              type="text"
              maxLength={10}
              value={key}
              onChange={(e) => setKey(e.target.value)}
              placeholder="e.g. a65hw6eg43"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 font-mono text-sm focus:outline-none focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={!isValid}
              className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white font-bold text-xs uppercase tracking-wider transition cursor-pointer"
            >
              Apply Key ({key.trim().length}/10)
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export const VideoPreviewModal: React.FC<{
  title: string;
  onClose: () => void;
}> = ({ title, onClose }) => (
  <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-sm flex items-center justify-center p-4">
    <div className="bg-slate-900 text-white rounded-3xl max-w-xl w-full p-6 border border-slate-700 shadow-2xl space-y-4">
      <div className="flex items-center justify-between">
        <div className="font-display font-bold text-base">{title}</div>
        <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/10 cursor-pointer">
          <X className="w-4 h-4" />
        </button>
      </div>
      <div className="aspect-video rounded-2xl bg-gradient-to-br from-indigo-900 to-slate-950 border border-white/10 flex flex-col items-center justify-center text-center p-6 space-y-3">
        <div className="w-14 h-14 rounded-full bg-rose-600 flex items-center justify-center shadow-lg">
          <Play className="w-7 h-7 fill-white text-white ml-0.5" />
        </div>
        <div className="font-display font-bold text-lg">{title}</div>
        <p className="text-xs text-slate-300 max-w-sm">
          Interactive platform walkthrough preview. Watch full tutorials on our official YouTube channel{' '}
          <span className="text-amber-300 font-semibold">@STUDENTENTRANCE</span>.
        </p>
        <a
          href="https://www.youtube.com/@STUDENTENTRANCE"
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white text-slate-900 text-xs font-bold"
        >
          Open YouTube Channel <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  </div>
);

export const LegalModal: React.FC<{
  tab: NonNullable<ActiveModalState['legalTab']>;
  onClose: () => void;
}> = ({ tab, onClose }) => (
  <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
    <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-display font-bold text-lg text-slate-900">{tab}</h3>
        <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100 cursor-pointer">
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="text-xs text-slate-600 leading-relaxed">
        <strong>Student Entrance</strong> provides online entrance exam preparation, mock test series, previous year question paper archives, current affairs, and admission guidance for students and parents. For official queries, email{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-indigo-600 underline">
          {SUPPORT_EMAIL}
        </a>
        .
      </p>
      <button onClick={onClose} className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer">
        Close
      </button>
    </div>
  </div>
);

export const MySubmissionsModal: React.FC<{
  submissions: LeadSubmission[];
  onClose: () => void;
}> = ({ submissions, onClose }) => (
  <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
    <div className="bg-white rounded-3xl max-w-xl w-full p-6 shadow-2xl border border-slate-200 max-h-[85vh] flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 font-display font-bold text-lg text-slate-900">
          <FileText className="w-5 h-5 text-emerald-600" />
          <span>My Submitted Forms &amp; Unlocked Resources ({submissions.length})</span>
        </div>
        <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100 cursor-pointer">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="overflow-y-auto thin-scroll space-y-2.5">
        {submissions.map((s) => (
          <div key={s.id} className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-900">{s.contextTitle}</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px]">
                Verified
              </span>
            </div>
            <div className="text-slate-600">
              {s.fullName} · {s.preferredProgram} · {s.firstCollege || 'General'} ({s.city}, {s.state})
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);
