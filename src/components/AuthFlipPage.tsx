import React, { useState } from 'react';
import {
  ArrowRight, CheckCircle2, Eye, EyeOff, KeyRound, Lock, LogIn,
  Mail, Phone, RefreshCw, ShieldCheck, Smartphone, Sparkles,
  UserCheck, UserPlus, ArrowLeft, GraduationCap, MapPin, Building2
} from 'lucide-react';
import officialLogo from '../assets/official-logo.png';
import { INDIAN_STATES, PUC_BOARDS, UG_PROGRAMS } from '../data/siteContent';
import { LeadSubmission, PageRoute } from '../types';

interface AuthFlipPageProps {
  mode: 'login' | 'signup';
  loggedInUser: string | null;
  savedProfile: Partial<LeadSubmission> | null;
  onFlipMode: (nextMode: 'login' | 'signup') => void;
  onNavigate: (route: PageRoute) => void;
  onLoggedIn: (name: string) => void;
  onSubmitLead: (submission: Omit<LeadSubmission, 'id' | 'createdAt'>) => void;
}

export const AuthFlipPage: React.FC<AuthFlipPageProps> = ({
  mode,
  loggedInUser,
  savedProfile,
  onFlipMode,
  onNavigate,
  onLoggedIn,
  onSubmitLead,
}) => {
  const isSignup = mode === 'signup';

  // --- LOGIN STATE ---
  const [loginMethod, setLoginMethod] = useState<'password' | 'otp'>('password');
  const [identifier, setIdentifier] = useState(savedProfile?.email || '');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPw, setShowLoginPw] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [forgotSent, setForgotSent] = useState(false);
  const [otpPhone, setOtpPhone] = useState(savedProfile?.phone || '');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [loginSuccessName, setLoginSuccessName] = useState<string | null>(null);

  // --- SIGNUP STATE ---
  const [signupStep, setSignupStep] = useState<1 | 2>(1);
  const [showSignupPw, setShowSignupPw] = useState(false);
  const [signupDone, setSignupDone] = useState(false);
  const [form, setForm] = useState({
    fullName: savedProfile?.fullName || '',
    email: savedProfile?.email || '',
    phone: savedProfile?.phone || '',
    whatsapp: savedProfile?.whatsapp || '',
    password: '',
    state: savedProfile?.state || 'Karnataka',
    city: savedProfile?.city || '',
    board: savedProfile?.board || 'CBSE',
    preferredProgram: savedProfile?.preferredProgram || 'ENGINEERING',
    firstCollege: savedProfile?.firstCollege || '',
    secondCollege: savedProfile?.secondCollege || '',
    studyAbroad: savedProfile?.studyAbroad || 'NO',
    referralCode: '',
  });

  const pwStrength = (() => {
    const p = form.password;
    if (!p) return { score: 0, label: 'Enter a password', color: 'bg-slate-200', text: 'text-slate-400' };
    let score = 1;
    if (p.length >= 8) score += 1;
    if (/[A-Z]/.test(p) && /[0-9]/.test(p)) score += 1;
    if (/[^A-Za-z0-9]/.test(p) || p.length >= 11) score += 1;
    if (score <= 1) return { score: 25, label: 'Weak', color: 'bg-rose-500', text: 'text-rose-600' };
    if (score === 2) return { score: 55, label: 'Fair', color: 'bg-amber-500', text: 'text-amber-600' };
    if (score === 3) return { score: 80, label: 'Strong', color: 'bg-blue-600', text: 'text-blue-700' };
    return { score: 100, label: 'Very Strong', color: 'bg-emerald-500', text: 'text-emerald-600' };
  })();

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const displayName =
      loginMethod === 'password'
        ? (identifier.includes('@') ? identifier.split('@')[0] : identifier) || savedProfile?.fullName || 'Student'
        : savedProfile?.fullName || `Student (${otpPhone.slice(-4) || 'Verified'})`;
    onLoggedIn(displayName);
    setLoginSuccessName(displayName);
  };

  const handleSignupStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    setSignupStep(2);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmitLead({
      contextTitle: 'Student Portal Registration',
      contextType: 'signup',
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      whatsapp: form.whatsapp || form.phone,
      state: form.state,
      city: form.city,
      board: form.board,
      preferredProgram: form.preferredProgram,
      firstCollege: form.firstCollege,
      secondCollege: form.secondCollege,
      studyAbroad: form.studyAbroad,
      referralCode: form.referralCode,
    });
    onLoggedIn(form.fullName || 'Student');
    setSignupDone(true);
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-gradient-to-br from-[#EFF6FF] via-white to-[#ECFDF5]/60 py-8 sm:py-12 px-4">
      <div className="max-w-5xl mx-auto space-y-6">
        {/* TOP UTILITY BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={() => onNavigate({ page: 'home' })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 hover:border-blue-600 text-xs font-bold text-[#0F294A] hover:text-blue-700 shadow-2xs transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>

          {/* Top Interactive Mode Flip Switcher */}
          <div className="inline-flex items-center p-1.5 rounded-full bg-white border border-slate-200 shadow-sm">
            <button
              type="button"
              onClick={() => onFlipMode('login')}
              className={`px-5 py-2 rounded-full text-xs font-extrabold transition inline-flex items-center gap-1.5 cursor-pointer ${
                !isSignup
                  ? 'bg-[#0F294A] text-white shadow-sm'
                  : 'text-slate-600 hover:text-blue-700'
              }`}
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Student Log In</span>
            </button>
            <button
              type="button"
              onClick={() => onFlipMode('signup')}
              className={`px-5 py-2 rounded-full text-xs font-extrabold transition inline-flex items-center gap-1.5 cursor-pointer ${
                isSignup
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-emerald-700'
              }`}
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Free Sign Up</span>
            </button>
          </div>
        </div>

        {/* 3D PERSPECTIVE FLIP CONTAINER */}
        <div className="auth-perspective" style={{ perspective: '1800px' }}>
          <div
            className={`auth-flipper grid grid-cols-1 ${isSignup ? 'is-flipped' : ''}`}
            style={{
              transformStyle: 'preserve-3d',
              transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1)',
              transform: isSignup ? 'rotateY(180deg)' : 'rotateY(0deg)',
              willChange: 'transform',
            }}
          >
            {/* ==================== FRONT FACE: LOGIN ==================== */}
            <div
              aria-hidden={isSignup}
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(0deg)',
              }}
              className={`auth-face auth-face-front col-start-1 row-start-1 bg-white rounded-3xl border border-slate-200/90 shadow-2xl shadow-blue-950/10 overflow-hidden grid md:grid-cols-12 ${
                isSignup ? 'pointer-events-none' : ''
              }`}
            >
              {/* Left Brand Column */}
              <div className="md:col-span-5 bg-gradient-to-br from-[#0F294A] via-[#133560] to-[#1D4ED8] text-white p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="bg-white rounded-2xl px-4 py-2.5 w-fit shadow-md">
                    <img
                      src={officialLogo}
                      alt="Student Entrance"
                      className="h-9 w-auto object-contain"
                    />
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" /> Secure Student Workspace
                  </div>

                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                    Welcome Back to Your Exam Prep Hub
                  </h1>
                  <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
                    Access your unlocked 2015–2025 Previous Year Papers, live CBT mock scores, saved colleges, and 1-on-1 counselling history.
                  </p>

                  <div className="grid grid-cols-2 gap-2.5 pt-2">
                    <div className="rounded-2xl bg-white/10 border border-white/15 p-3">
                      <div className="font-display text-lg font-extrabold text-emerald-300">2,510+</div>
                      <div className="text-[11px] text-blue-100">Solved Past Papers</div>
                    </div>
                    <div className="rounded-2xl bg-white/10 border border-white/15 p-3">
                      <div className="font-display text-lg font-extrabold text-sky-300">18,300+</div>
                      <div className="text-[11px] text-blue-100">Timed Mock Tests</div>
                    </div>
                  </div>
                </div>

                {/* Flip Prompt on Visual Card */}
                <div className="pt-5 border-t border-white/15 space-y-2.5">
                  <div className="text-xs text-blue-200">Don’t have a Student Entrance account yet?</div>
                  <button
                    type="button"
                    onClick={() => onFlipMode('signup')}
                    className="w-full py-3 px-4 rounded-xl bg-white/15 hover:bg-emerald-500 border border-white/25 hover:border-emerald-400 text-white font-extrabold text-xs inline-flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Flip to Free Registration</span>
                  </button>
                </div>
              </div>

              {/* Right Interactive Login Form */}
              <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-6">
                {loginSuccessName ? (
                  <div className="my-auto py-8 text-center space-y-5 animate-page-enter">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                      <UserCheck className="w-8 h-8" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
                        Signed In Successfully
                      </div>
                      <h2 className="font-display text-2xl font-extrabold text-[#0F294A] mt-1">
                        Welcome back, {loginSuccessName}!
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-md mx-auto">
                        Your exam workspace, unlocked Previous Year Papers, and test simulator are ready.
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'pyps' })}
                        className="px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        Open Past Papers Vault <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'exams' })}
                        className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-[#0F294A] font-bold text-xs cursor-pointer transition"
                      >
                        Browse All 27 Streams
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-blue-700">
                            Student Portal Access
                          </div>
                          <h2 className="font-display text-2xl font-extrabold text-[#0F294A] mt-0.5">
                            Sign In to Continue
                          </h2>
                        </div>
                        {loggedInUser && (
                          <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                            Active: {loggedInUser}
                          </span>
                        )}
                      </div>

                      {/* Auth Method Switch: Password vs Mobile OTP */}
                      <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-slate-100 border border-slate-200/70">
                        <button
                          type="button"
                          onClick={() => setLoginMethod('password')}
                          className={`py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
                            loginMethod === 'password'
                              ? 'bg-white text-[#0F294A] shadow-xs'
                              : 'text-slate-600 hover:text-[#0F294A]'
                          }`}
                        >
                          <Lock className="w-3.5 h-3.5 text-blue-700" />
                          <span>Email / Password</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setLoginMethod('otp')}
                          className={`py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
                            loginMethod === 'otp'
                              ? 'bg-white text-[#0F294A] shadow-xs'
                              : 'text-slate-600 hover:text-[#0F294A]'
                          }`}
                        >
                          <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Mobile OTP Sign In</span>
                        </button>
                      </div>

                      <form onSubmit={handleLoginSubmit} className="space-y-4">
                        {loginMethod === 'password' ? (
                          <>
                            <div className="space-y-1.5">
                              <label className="text-xs font-bold text-slate-700 block">
                                Email Address or Registered Mobile*
                              </label>
                              <div className="relative">
                                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                  required
                                  type="text"
                                  placeholder="e.g. ananya.sharma@gmail.com or 9876543210"
                                  value={identifier}
                                  onChange={(e) => setIdentifier(e.target.value)}
                                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10"
                                />
                              </div>
                            </div>

                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between">
                                <label className="text-xs font-bold text-slate-700">Password*</label>
                                <button
                                  type="button"
                                  onClick={() => setForgotSent(true)}
                                  className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
                                >
                                  Forgot Password?
                                </button>
                              </div>
                              <div className="relative">
                                <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                <input
                                  required
                                  type={showLoginPw ? 'text' : 'password'}
                                  placeholder="Enter your password"
                                  value={loginPassword}
                                  onChange={(e) => setLoginPassword(e.target.value)}
                                  className="w-full pl-10 pr-11 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-500/10"
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowLoginPw((v) => !v)}
                                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer"
                                  aria-label="Toggle Password Visibility"
                                >
                                  {showLoginPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                              </div>
                            </div>

                            {forgotSent && (
                              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900">
                                Password reset link will be sent to your registered email / WhatsApp on +91-9731998555 desk verification.
                              </div>
                            )}

                            <div className="flex items-center justify-between text-xs">
                              <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                                <input
                                  type="checkbox"
                                  checked={rememberMe}
                                  onChange={(e) => setRememberMe(e.target.checked)}
                                  className="rounded border-slate-300 text-blue-700 focus:ring-blue-600"
                                />
                                <span>Keep me logged in on this browser</span>
                              </label>
                              <button
                                type="button"
                                onClick={() => {
                                  setIdentifier('aspirant@studententrance.com');
                                  setLoginPassword('DemoPass@2026');
                                }}
                                className="font-bold text-emerald-700 hover:underline cursor-pointer"
                              >
                                Fill Demo Login
                              </button>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="space-y-1.5">
                              <label className="text-xs font-bold text-slate-700 block">
                                10-Digit Mobile Number*
                              </label>
                              <div className="flex gap-2">
                                <div className="relative flex-1">
                                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                                  <input
                                    required
                                    type="tel"
                                    placeholder="e.g. 9876543210"
                                    value={otpPhone}
                                    onChange={(e) => setOtpPhone(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-blue-600"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setOtpSent(true);
                                    setOtpCode('482910');
                                  }}
                                  className="px-4 py-3 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold text-xs shrink-0 transition cursor-pointer"
                                >
                                  {otpSent ? 'Resend OTP' : 'Send OTP'}
                                </button>
                              </div>
                            </div>

                            {otpSent && (
                              <div className="space-y-1.5 animate-page-enter">
                                <label className="text-xs font-bold text-emerald-700 block">
                                  Enter 6-Digit OTP (Demo Auto-Filled: 482910)
                                </label>
                                <input
                                  required
                                  type="text"
                                  maxLength={6}
                                  placeholder="Enter 6-digit OTP"
                                  value={otpCode}
                                  onChange={(e) => setOtpCode(e.target.value)}
                                  className="w-full px-4 py-3 rounded-xl border border-emerald-400 font-mono text-base tracking-[0.35em] text-center focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                                />
                              </div>
                            )}
                          </>
                        )}

                        <button
                          type="submit"
                          className="btn-sheen w-full py-3.5 rounded-xl bg-blue-700 hover:bg-[#0F294A] text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-blue-700/20 transition cursor-pointer"
                        >
                          <LogIn className="w-4 h-4" />
                          <span>Log In to Student Entrance</span>
                        </button>
                      </form>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-500">New student preparing for 2026–27 tests?</span>
                      <button
                        type="button"
                        onClick={() => onFlipMode('signup')}
                        className="font-extrabold text-emerald-700 hover:text-emerald-800 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Switch &amp; Flip to Free Sign Up →</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* ==================== BACK FACE: ADVANCED 2-STEP SIGN UP ==================== */}
            <div
              aria-hidden={!isSignup}
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className={`auth-face auth-face-back col-start-1 row-start-1 bg-white rounded-3xl border border-slate-200/90 shadow-2xl shadow-emerald-950/10 overflow-hidden grid md:grid-cols-12 ${
                !isSignup ? 'pointer-events-none' : ''
              }`}
            >
              {/* Left Emerald-Sapphire Showcase */}
              <div className="md:col-span-5 bg-gradient-to-br from-[#0F294A] via-[#133560] to-[#059669] text-white p-7 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="bg-white rounded-2xl px-4 py-2.5 w-fit shadow-md">
                    <img
                      src={officialLogo}
                      alt="Student Entrance"
                      className="h-9 w-auto object-contain"
                    />
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/20 text-emerald-200 text-[11px] font-bold uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" /> All-India Free Registration
                  </div>

                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight">
                    Create Your Free Student Entrance Account
                  </h2>

                  <div className="space-y-2.5 text-xs sm:text-sm text-blue-50">
                    {[
                      'Unlock 2,510+ Past Papers (2015–2025)',
                      'Attempt Daily Timed CBT Quizzes & Mocks',
                      'Download Direct Campus & Management Fee Guides',
                      'Personal 10 AM – 9 PM Counselling Helpline',
                    ].map((benefit) => (
                      <div key={benefit} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Flip Back to Login Trigger */}
                <div className="pt-5 border-t border-white/20 space-y-2.5">
                  <div className="text-xs text-emerald-100">Already registered with Student Entrance?</div>
                  <button
                    type="button"
                    onClick={() => onFlipMode('login')}
                    className="w-full py-3 px-4 rounded-xl bg-white hover:bg-blue-700 text-[#0F294A] hover:text-white font-extrabold text-xs inline-flex items-center justify-center gap-2 transition cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>Flip Back to Student Log In</span>
                  </button>
                </div>
              </div>

              {/* Right 2-Step Sign Up Form */}
              <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-5">
                {signupDone ? (
                  <div className="my-auto py-8 text-center space-y-5 animate-page-enter">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <div>
                      <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-600">
                        Account Created &amp; Verified
                      </div>
                      <h3 className="font-display text-2xl font-extrabold text-[#0F294A] mt-1">
                        Welcome Aboard, {form.fullName}!
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-md mx-auto">
                        Your target stream (<strong>{form.preferredProgram}</strong>) &amp; preferences ({form.firstCollege}) are saved. All locked PYPs &amp; fee guides are now open!
                      </p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'pyps' })}
                        className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer transition"
                      >
                        Start Solving Past Papers <ArrowRight className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigate({ page: 'colleges' })}
                        className="px-5 py-3 rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold text-xs cursor-pointer transition"
                      >
                        View Partner Colleges
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      {/* Header + Step Progress */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-emerald-700">
                            Step {signupStep} of 2 · Free Student Registration
                          </div>
                          <h3 className="font-display text-2xl font-extrabold text-[#0F294A] mt-0.5">
                            {signupStep === 1 ? 'Create Your Student Profile' : 'Academic & College Preferences'}
                          </h3>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setSignupStep(1)}
                            className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                              signupStep === 1 ? 'bg-[#0F294A] text-white' : 'bg-emerald-50 text-emerald-700'
                            }`}
                          >
                            1. Account
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (form.fullName && form.email && form.phone) setSignupStep(2);
                            }}
                            className={`px-3 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                              signupStep === 2 ? 'bg-[#0F294A] text-white' : 'bg-slate-100 text-slate-500'
                            }`}
                          >
                            2. Colleges
                          </button>
                        </div>
                      </div>

                      {signupStep === 1 ? (
                        <form onSubmit={handleSignupStep1Next} className="space-y-3.5 animate-page-enter">
                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-bold text-slate-600 block mb-1">Full Name*</label>
                              <input
                                required
                                type="text"
                                placeholder="e.g. Rohan Kulkarni"
                                value={form.fullName}
                                onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-bold text-slate-600 block mb-1">Email Address*</label>
                              <input
                                required
                                type="email"
                                placeholder="rohan@gmail.com"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                              />
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-bold text-slate-600 block mb-1">Phone Number*</label>
                              <input
                                required
                                type="tel"
                                placeholder="10-digit Mobile*"
                                value={form.phone}
                                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-bold text-slate-600 block mb-1">WhatsApp Number*</label>
                              <input
                                required
                                type="tel"
                                placeholder="For Exam & Alert PDFs*"
                                value={form.whatsapp}
                                onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                              />
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <label className="text-[11px] font-bold text-slate-600">Create Password*</label>
                                <span className={`text-[10px] font-bold ${pwStrength.text}`}>{pwStrength.label}</span>
                              </div>
                              <div className="relative">
                                <input
                                  required
                                  type={showSignupPw ? 'text' : 'password'}
                                  placeholder="Min 6 characters"
                                  value={form.password}
                                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                                  className="w-full pl-3.5 pr-9 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                                />
                                <button
                                  type="button"
                                  onClick={() => setShowSignupPw((v) => !v)}
                                  className="p-1 text-slate-400 hover:text-slate-700 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
                                  aria-label="Show password"
                                >
                                  {showSignupPw ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                </button>
                              </div>
                              <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden mt-1.5">
                                <div
                                  className={`h-full transition-all duration-300 ${pwStrength.color}`}
                                  style={{ width: `${pwStrength.score}%` }}
                                />
                              </div>
                            </div>

                            <div>
                              <label className="text-[11px] font-bold text-slate-600 block mb-1">
                                Target Program / Stream*
                              </label>
                              <select
                                required
                                value={form.preferredProgram}
                                onChange={(e) => setForm({ ...form, preferredProgram: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-blue-600"
                              >
                                {UG_PROGRAMS.map((p) => (
                                  <option key={p} value={p}>
                                    {p}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <button
                            type="submit"
                            className="btn-sheen w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 transition cursor-pointer"
                          >
                            <span>Continue to Academic Preferences</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </form>
                      ) : (
                        <form onSubmit={handleSignupSubmit} className="space-y-3.5 animate-page-enter">
                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                                <MapPin className="w-3 h-3 text-blue-600" /> State*
                              </label>
                              <select
                                required
                                value={form.state}
                                onChange={(e) => setForm({ ...form, state: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-blue-600"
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
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                              />
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                                <GraduationCap className="w-3 h-3 text-blue-600" /> 12th / PUC Board*
                              </label>
                              <select
                                required
                                value={form.board}
                                onChange={(e) => setForm({ ...form, board: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-blue-600"
                              >
                                {PUC_BOARDS.map((b) => (
                                  <option key={b} value={b}>
                                    {b}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="text-[11px] font-bold text-slate-600 block mb-1">Planning Study Abroad?</label>
                              <select
                                value={form.studyAbroad}
                                onChange={(e) => setForm({ ...form, studyAbroad: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm bg-white focus:outline-none focus:border-blue-600"
                              >
                                <option value="NO">No — India Colleges</option>
                                <option value="YES">Yes — Study Abroad</option>
                                <option value="Maybe">Exploring Both</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid sm:grid-cols-2 gap-3">
                            <div>
                              <label className="text-[11px] font-bold text-slate-600 mb-1 flex items-center gap-1">
                                <Building2 className="w-3 h-3 text-emerald-600" /> 1st College Preference*
                              </label>
                              <input
                                required
                                type="text"
                                placeholder="e.g. RVCE / Christ / NLSIU"
                                value={form.firstCollege}
                                onChange={(e) => setForm({ ...form, firstCollege: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                              />
                            </div>
                            <div>
                              <label className="text-[11px] font-bold text-slate-600 block mb-1">2nd College Preference*</label>
                              <input
                                required
                                type="text"
                                placeholder="e.g. BMSCE / PES / VIT"
                                value={form.secondCollege}
                                onChange={(e) => setForm({ ...form, secondCollege: e.target.value })}
                                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[11px] font-bold text-slate-600 block mb-1">
                              Referral / Activation Coupon (Optional)
                            </label>
                            <input
                              type="text"
                              placeholder="Optional referral code"
                              value={form.referralCode}
                              onChange={(e) => setForm({ ...form, referralCode: e.target.value })}
                              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs sm:text-sm focus:outline-none focus:border-blue-600"
                            />
                          </div>

                          <div className="flex items-center gap-3 pt-1">
                            <button
                              type="button"
                              onClick={() => setSignupStep(1)}
                              className="px-4 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs cursor-pointer transition"
                            >
                              ← Back
                            </button>
                            <button
                              type="submit"
                              className="btn-sheen flex-1 py-3.5 rounded-xl bg-blue-700 hover:bg-emerald-600 text-white font-extrabold text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-blue-700/20 transition cursor-pointer"
                            >
                              <ShieldCheck className="w-4 h-4" />
                              <span>Create Free Account &amp; Unlock Portal</span>
                            </button>
                          </div>
                        </form>
                      )}
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="text-slate-500">Already registered with Student Entrance?</span>
                      <button
                        type="button"
                        onClick={() => onFlipMode('login')}
                        className="font-extrabold text-blue-700 hover:text-blue-800 inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Flip Back to Log In →</span>
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
