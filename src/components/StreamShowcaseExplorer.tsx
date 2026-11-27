import React, { useState, useRef, useEffect } from 'react';
import {
  ChevronLeft, ChevronRight, FileText, ArrowRight, Search, Lock, CheckCircle2,
  Scale, Cpu, Briefcase, GraduationCap, Stethoscope, Landmark, Palette, Globe,
  Terminal, BookOpen, Award, Cog, Shield, Users, Building2, Banknote,
  FileCheck, ClipboardCheck, BadgeCheck, TrainFront, Layers, FlaskConical,
  ShieldCheck, Sparkles, Code2, Car, Compass
} from 'lucide-react';
import { EXAM_STREAMS, getExamMetrics } from '../data/examsCatalog';
import { ActiveModalState, ExamStream, PageRoute } from '../types';

interface StreamShowcaseExplorerProps {
  initialStreamId?: number;
  onSelectExam: (examName: string, stream: ExamStream) => void;
  onNavigate?: (r: PageRoute) => void;
  onOpenModal: (m: ActiveModalState) => void;
  isLeadVerified: boolean;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Scale, Cpu, Briefcase, GraduationCap, Stethoscope, Landmark, Palette, Globe,
  Terminal, BookOpen, Award, Cog, Shield, Users, Building2, Banknote,
  FileCheck, ClipboardCheck, BadgeCheck, TrainFront, Layers, FlaskConical,
  ShieldCheck, Sparkles, Code2, Car, Compass,
};

function getShortExamCode(name: string): string {
  const upper = name.toUpperCase();
  const known = [
    'CLAT', 'AILET', 'DU LLB', 'SLAT', 'KLEE', 'MH CET', 'PU LAW', 'CA ', 'CMA', 'AIBE',
    'JEE', 'BITSAT', 'KCET', 'COMEDK', 'VITEEE', 'SRMJEEE', 'MHT CET', 'WBJEE', 'NATA',
    'CAT', 'XAT', 'SNAP', 'NMAT', 'CMAT', 'MAT', 'IPM', 'SET', 'NPAT', 'CUET',
    'NEET', 'AIIMS', 'JIPMER', 'GPAT', 'NID', 'NIFT', 'UCEED', 'CEED', 'SAT', 'GRE', 'GMAT', 'IELTS',
    'GATE', 'UPSC', 'SSC', 'IBPS', 'SBI', 'RBI', 'RRB', 'NDA', 'CDS', 'UGC NET', 'CTET', 'ISRO',
  ];
  for (const k of known) {
    if (upper.includes(k)) return k.trim();
  }
  const firstWord = name.replace(/[()]/g, '').trim().split(/\s+/)[0] || 'EXAM';
  return firstWord.slice(0, 7).toUpperCase();
}

export const StreamShowcaseExplorer: React.FC<StreamShowcaseExplorerProps> = ({
  initialStreamId,
  onSelectExam,
  onNavigate,
  onOpenModal,
  isLeadVerified,
}) => {
  const [activeStreamId, setActiveStreamId] = useState<number>(initialStreamId ?? EXAM_STREAMS[0].id);
  const [activeSubIdx, setActiveSubIdx] = useState<number>(0);
  const [filterText, setFilterText] = useState('');
  const stripRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialStreamId) {
      setActiveStreamId(initialStreamId);
      setActiveSubIdx(0);
      setFilterText('');
    }
  }, [initialStreamId]);

  const activeStream = EXAM_STREAMS.find((s) => s.id === activeStreamId) ?? EXAM_STREAMS[0];
  const activeSub = activeStream.subcategories[activeSubIdx] ?? activeStream.subcategories[0];
  const ActiveStreamIcon = ICON_MAP[activeStream.icon] ?? Layers;

  const visibleExams = activeSub.exams.filter((ex) =>
    ex.toLowerCase().includes(filterText.trim().toLowerCase())
  );

  const scrollStrip = (dir: -1 | 1) => {
    stripRef.current?.scrollBy({ left: dir * 420, behavior: 'smooth' });
  };

  return (
    <section className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200/80 text-[11px] font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3 h-3" /> Exam &amp; Past Paper Explorer
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Browse By Stream, Subject &amp; Exam
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Select an entrance stream below to filter sub-categories, mock tests, and Previous Year Question Papers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollStrip(-1)}
            className="p-2.5 rounded-full bg-white border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 transition cursor-pointer shadow-2xs"
            aria-label="Scroll streams left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scrollStrip(1)}
            className="p-2.5 rounded-full bg-white border border-slate-200 hover:border-indigo-600 hover:text-indigo-600 transition cursor-pointer shadow-2xs"
            aria-label="Scroll streams right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          {onNavigate && (
            <button
              onClick={() => onNavigate({ page: 'exams', streamId: activeStream.id })}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm shadow-indigo-600/20 transition cursor-pointer"
            >
              All 27 Streams <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Top Stream Cards Strip (Clean soft-tinted icon medallions, refined active ring) */}
      <div
        ref={stripRef}
        className="flex gap-3.5 overflow-x-auto thin-scroll pb-2 pt-1 scroll-smooth"
      >
        {EXAM_STREAMS.map((stream) => {
          const isActive = stream.id === activeStream.id;
          const Icon = ICON_MAP[stream.icon] ?? Layers;
          const totalInStream = stream.subcategories.reduce((acc, s) => acc + s.exams.length, 0);
          return (
            <button
              key={stream.id}
              onClick={() => {
                setActiveStreamId(stream.id);
                setActiveSubIdx(0);
                setFilterText('');
              }}
              className={`group shrink-0 w-44 rounded-2xl p-4 text-center flex flex-col items-center justify-between gap-2.5 transition-all duration-200 cursor-pointer border ${
                isActive
                  ? 'bg-white border-indigo-600 ring-4 ring-indigo-600/10 shadow-lg -translate-y-0.5'
                  : 'bg-white border-slate-200/90 hover:border-indigo-300 hover:-translate-y-0.5 hover:shadow-md'
              }`}
            >
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-200 group-hover:scale-105"
                style={{
                  backgroundColor: isActive ? stream.color : `${stream.color}15`,
                  color: isActive ? '#ffffff' : stream.color,
                }}
              >
                <Icon className="w-6 h-6" />
              </div>

              <div className="space-y-0.5 w-full">
                <div className={`font-display font-bold text-xs line-clamp-2 leading-snug ${isActive ? 'text-indigo-700' : 'text-slate-800'}`}>
                  {stream.name}
                </div>
                <div className="text-[11px] font-medium text-slate-400">
                  {totalInStream} Exams
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Framed 2-Column Split Workspace */}
      <div className="rounded-3xl bg-white border border-slate-200 shadow-lg shadow-slate-200/50 overflow-hidden grid lg:grid-cols-12">
        {/* Left Sub-Category Sidebar */}
        <div className="lg:col-span-4 bg-slate-50/80 border-b lg:border-b-0 lg:border-r border-slate-200 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder={`Filter ${activeSub.name}...`}
                className="w-full pl-8 pr-3 py-2.5 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <div className="space-y-1.5 max-h-[410px] overflow-y-auto thin-scroll pr-1">
              {activeStream.subcategories.map((sub, idx) => {
                const selected = idx === activeSubIdx;
                return (
                  <button
                    key={sub.name}
                    onClick={() => {
                      setActiveSubIdx(idx);
                      setFilterText('');
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 transition-all duration-150 cursor-pointer ${
                      selected
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                        : 'text-slate-700 hover:bg-white hover:text-indigo-700'
                    }`}
                  >
                    <span className="line-clamp-2">{sub.name}</span>
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full font-bold shrink-0 ${
                        selected ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
                      }`}
                    >
                      {sub.exams.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-4 space-y-2.5">
            <div className="text-[10px] font-bold uppercase tracking-wider text-indigo-300">
              Complete Stream Pass
            </div>
            <div className="text-xs text-slate-200 leading-relaxed">
              Unlock all mock tests, daily quizzes &amp; 2018–2025 Previous Year Papers for {activeStream.name}.
            </div>
            <button
              onClick={() =>
                onOpenModal({
                  type: 'lead-gate',
                  contextTitle: `Unlock All ${activeStream.name} Mock Tests & PYPs`,
                  contextType: 'pyp',
                })
              }
              className="w-full py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs transition cursor-pointer"
            >
              Fill Form &amp; Unlock Stream
            </button>
          </div>
        </div>

        {/* Right Exam Cards Grid */}
        <div className="lg:col-span-8 p-5 sm:p-6 bg-white max-h-[540px] overflow-y-auto thin-scroll">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: `${activeStream.color}15`, color: activeStream.color }}
              >
                <ActiveStreamIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
                  {activeStream.name}
                </span>
                <h3 className="font-display font-extrabold text-lg text-slate-900 leading-tight">
                  {activeSub.name}
                </h3>
              </div>
            </div>
            <span className="text-xs font-semibold text-slate-400">
              {visibleExams.length} exam{visibleExams.length === 1 ? '' : 's'}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {visibleExams.map((exam) => {
              const m = getExamMetrics(exam);
              const totalTests = m.mockTests + m.practicePapers + 45;
              const shortCode = getShortExamCode(exam);
              return (
                <div
                  key={exam}
                  className="hover-lift group bg-white rounded-2xl border border-slate-200 hover:border-indigo-400 p-4 flex flex-col justify-between gap-3.5 shadow-2xs"
                >
                  <div className="space-y-3">
                    {/* Top Emblem + Short Code Header */}
                    <div className="flex items-center justify-between gap-2">
                      <div className="inline-flex items-center gap-2">
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ backgroundColor: `${activeStream.color}15`, color: activeStream.color }}
                        >
                          <ActiveStreamIcon className="w-4 h-4" />
                        </div>
                        <span className="text-[11px] font-extrabold tracking-wide text-slate-700">
                          {shortCode}
                        </span>
                      </div>

                      {isLeadVerified ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                          <CheckCircle2 className="w-3 h-3" /> Unlocked
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/80 text-[10px] font-semibold">
                          ’18–’25 PYPs
                        </span>
                      )}
                    </div>

                    {/* Exam Title */}
                    <h4 className="font-display font-bold text-sm text-slate-900 line-clamp-2 min-h-[2.5rem] group-hover:text-indigo-700 transition">
                      {exam}
                    </h4>

                    {/* Refined Metadata Pill */}
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/80 font-bold text-[11px]">
                        <FileText className="w-3 h-3 text-amber-600" />
                        {totalTests} Tests
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">Mock &amp; PYPs</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-1.5 pt-2.5 border-t border-slate-100">
                    <button
                      onClick={() => onSelectExam(exam, activeStream)}
                      className="btn-sheen flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs inline-flex items-center justify-center gap-1 shadow-xs transition cursor-pointer"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                    <button
                      onClick={() =>
                        onOpenModal({
                          type: 'lead-gate',
                          contextTitle: `Unlock Past Papers & Mock Tests: ${exam}`,
                          contextType: 'pyp',
                          examName: exam,
                        })
                      }
                      className="p-2 rounded-xl bg-slate-50 hover:bg-emerald-50 text-slate-600 hover:text-emerald-700 border border-slate-200 hover:border-emerald-300 transition cursor-pointer"
                      title="Fill Form & Unlock Past Papers"
                    >
                      <Lock className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
