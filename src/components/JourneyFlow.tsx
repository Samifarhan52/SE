import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import step1Img from '../assets/journey/step1-start.jpg';
import step2Img from '../assets/journey/step2-papers.jpg';
import step3Img from '../assets/journey/step3-practice.jpg';
import step4Img from '../assets/journey/step4-admission.jpg';
import { ActiveModalState, PageRoute } from '../types';

interface JourneyFlowProps {
  onNavigate: (r: PageRoute) => void;
  onOpenModal: (m: ActiveModalState) => void;
}

interface JourneyStep {
  step: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  highlights: string[];
  ctaLabel: string;
  onAction: () => void;
}

export const JourneyFlow: React.FC<JourneyFlowProps> = ({ onNavigate, onOpenModal }) => {
  const [activeStep, setActiveStep] = useState(0);

  const steps: JourneyStep[] = [
    {
      step: '01',
      tag: 'Start in 60 Seconds',
      title: 'Choose Your Goal & Register',
      subtitle: 'Pick from 27 entrance streams and fill our concise student profile form to personalize your dashboard.',
      image: step1Img,
      highlights: ['All 27 entrance streams', 'Personalized exam feed', 'Instant starter access'],
      ctaLabel: 'Fill Quick Start Form',
      onAction: () =>
        onOpenModal({
          type: 'lead-gate',
          contextTitle: 'Step 1: Start Your Student Entrance Journey',
          contextType: 'signup',
        }),
    },
    {
      step: '02',
      tag: '2015–2025 Archive',
      title: 'Unlock Past Papers & E-Library',
      subtitle: 'Download solved Previous Year Question Papers, topic-wise notes, and daily Current Affairs capsules.',
      image: step2Img,
      highlights: ['2,510+ Past Question Papers', '1,000+ E-Library PDFs', 'Year & subject filters'],
      ctaLabel: 'Open Past Papers Vault',
      onAction: () => onNavigate({ page: 'pyps' }),
    },
    {
      step: '03',
      tag: 'Interactive CBT',
      title: 'Practice Mock Tests Daily',
      subtitle: 'Build speed and accuracy with 10-minute daily quizzes and timed full-length mock examinations.',
      image: step3Img,
      highlights: ['18,300+ Mock Tests', 'Live countdown timer', 'Instant rank & explanations'],
      ctaLabel: 'Launch Live Mock Test',
      onAction: () =>
        onOpenModal({
          type: 'quiz',
          examName: 'CLAT UG',
          contextTitle: 'Step 3: Interactive Practice Test',
        }),
    },
    {
      step: '04',
      tag: 'Campus Counselling',
      title: 'Secure University Admission',
      subtitle: 'Compare campus fee structures, practice interview tips, and connect directly with admission counsellors.',
      image: step4Img,
      highlights: ['Detailed fee structures', 'Mock interview preparation', 'Direct & merit seat help'],
      ctaLabel: 'Explore Partner Colleges',
      onAction: () => onNavigate({ page: 'colleges' }),
    },
  ];

  const current = steps[activeStep];

  return (
    <section id="journey" className="space-y-8 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-blue-700 mb-1.5">
            <Sparkles className="w-3.5 h-3.5" /> Student Preparation Pathway
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F294A] tracking-tight">
            How You Start &amp; Prepare With Us
          </h2>
        </div>

        <div className="flex items-center gap-1.5 bg-white p-1 rounded-full border border-slate-200">
          {steps.map((s, idx) => (
            <button
              key={s.step}
              onClick={() => setActiveStep(idx)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                activeStep === idx
                  ? 'bg-[#0F294A] text-white'
                  : 'text-slate-500 hover:text-[#0F294A]'
              }`}
            >
              Step {s.step}
            </button>
          ))}
        </div>
      </div>

      {/* Interactive 2-Column Split-Stage Showcase (No generic 4-card row!) */}
      <div className="grid lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interactive Vertical Step Accordion */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-3">
          {steps.map((s, idx) => {
            const active = idx === activeStep;
            return (
              <button
                key={s.step}
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                className={`w-full text-left rounded-2xl p-4 sm:p-5 border transition-all duration-300 cursor-pointer flex items-start gap-4 ${
                  active
                    ? 'bg-white border-blue-600 shadow-lg shadow-blue-600/10 translate-x-1'
                    : 'bg-slate-50/70 border-slate-200/80 hover:bg-white hover:border-blue-300'
                }`}
              >
                <span
                  className={`font-display text-2xl font-extrabold leading-none shrink-0 transition-colors ${
                    active ? 'text-blue-700' : 'text-slate-300'
                  }`}
                >
                  {s.step}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className={`font-display font-bold text-base ${active ? 'text-[#0F294A]' : 'text-slate-700'}`}>
                      {s.title}
                    </h3>
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                        active ? 'bg-blue-50 text-blue-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {s.tag}
                    </span>
                  </div>
                  {active && (
                    <p className="text-xs text-slate-600 leading-relaxed mt-1.5 animate-page-enter">
                      {s.subtitle}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Large Editorial Visual Stage */}
        <div className="lg:col-span-7">
          <div
            key={current.step}
            className="animate-page-enter h-full rounded-3xl bg-[#0F294A] text-white border border-blue-900/40 overflow-hidden shadow-2xl flex flex-col justify-between"
          >
            <div className="relative h-64 sm:h-80 overflow-hidden">
              <img
                src={current.image}
                alt={current.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F294A] via-[#0F294A]/30 to-transparent" />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-emerald-600 text-white text-[11px] font-extrabold uppercase tracking-wider shadow">
                Step {current.step} · {current.tag}
              </div>
            </div>

            <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-3">
                <h3 className="font-display text-2xl font-extrabold text-white">{current.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {current.highlights.map((h) => (
                    <span
                      key={h}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-200 bg-white/10 border border-white/10 px-3 py-1.5 rounded-xl"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      {h}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={current.onAction}
                className="btn-sheen shrink-0 px-6 py-3.5 rounded-xl bg-white hover:bg-blue-600 text-[#0F294A] hover:text-white font-extrabold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition cursor-pointer"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
