import React, { useState } from 'react';
import {
  ArrowRight, Flame, FileText, ClipboardCheck, Users,
  Play, ChevronDown, ChevronUp, Layers, Sparkles
} from 'lucide-react';
import { TRENDING_EXAMS } from '../data/siteContent';
import { ActiveModalState, PageRoute } from '../types';

interface TrendingExamsSectionProps {
  onNavigate: (route: PageRoute) => void;
  onOpenModal: (modal: ActiveModalState) => void;
  onOpenTrendingExam: (examName: string, streamName: string) => void;
}

type FilterTab = 'All' | 'Engineering' | 'Law' | 'Management' | 'CUET' | 'Medical' | 'Commerce & IT';

const FILTER_TABS: FilterTab[] = [
  'All',
  'Engineering',
  'Law',
  'Management',
  'CUET',
  'Medical',
  'Commerce & IT',
];

function matchesFilter(item: (typeof TRENDING_EXAMS)[number], tab: FilterTab): boolean {
  if (tab === 'All') return true;
  if (tab === 'Engineering') return item.stream === 'Engineering Entrance';
  if (tab === 'Law') return item.tag === 'Law';
  if (tab === 'Management') return item.stream === 'Management';
  if (tab === 'CUET') return item.stream === 'CUET';
  if (tab === 'Medical') return item.stream === 'Medical';
  return item.tag === 'IT' || item.tag === 'Commerce';
}

export const TrendingExamsSection: React.FC<TrendingExamsSectionProps> = ({
  onNavigate,
  onOpenModal,
  onOpenTrendingExam,
}) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('All');
  const [showAll, setShowAll] = useState(false);

  const filtered = TRENDING_EXAMS.filter((item) => matchesFilter(item, activeTab));
  const spotlight = filtered[0] ?? TRENDING_EXAMS[0];
  const gridItems = activeTab === 'All' && !showAll ? filtered.slice(0, 6) : filtered;

  return (
    <section
      id="trending-exams"
      className="relative py-14 sm:py-18 bg-gradient-to-b from-[#EFF6FF]/90 via-[#F8FAFC] to-white border-y border-blue-100 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 space-y-8">
        {/* SECTION HEADER */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-blue-200 shadow-2xs text-xs font-extrabold uppercase tracking-[0.14em] text-blue-700">
              <Flame className="w-4 h-4 text-emerald-600" />
              <span>Trending Entrance Tests · 2026–27</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F294A] tracking-tight leading-[1.1]">
              Most Popular Entrance Exams Across India
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Jump straight into verified 2015–2025 Previous Year Papers, syllabus breakdowns, and timed CBT mock tests for India’s highest-attempted exams.
            </p>
          </div>

          <button
            onClick={() => onNavigate({ page: 'exams' })}
            className="btn-sheen self-start lg:self-auto px-6 py-3.5 rounded-2xl bg-[#0F294A] hover:bg-blue-700 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-lg shadow-blue-950/10 transition cursor-pointer shrink-0 group"
          >
            <Layers className="w-4 h-4 text-emerald-400" />
            <span>Explore All 27 Streams (1,659+ Exams)</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* INTERACTIVE FILTER PILLS */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => {
                  setActiveTab(tab);
                  setShowAll(false);
                }}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                  active
                    ? 'bg-blue-700 text-white shadow-md shadow-blue-700/20'
                    : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-400 hover:text-blue-700'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* #1 FEATURED TRENDING SPOTLIGHT BANNER */}
        <div className="rounded-3xl bg-gradient-to-br from-[#0F294A] via-[#133560] to-[#1D4ED8] text-white p-6 sm:p-8 lg:p-10 shadow-xl shadow-blue-950/15 border border-blue-800/60 grid lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500 text-white text-xs font-extrabold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" /> #1 Trending Spotlight
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold text-blue-100">
                {spotlight.stream}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-white p-1.5 shadow-lg border-2 border-emerald-400/70 shrink-0 flex items-center justify-center">
                <img
                  src={spotlight.image}
                  alt={spotlight.name}
                  className="w-full h-full object-contain rounded-xl"
                />
              </div>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight">
                {spotlight.name}
              </h3>
            </div>

            <p className="text-sm text-blue-100/90 max-w-xl leading-relaxed">
              Instant access to {spotlight.tests}+ CBT practice tests, solved Previous Year Question Papers ({spotlight.pyps}), cutoff insights, and campus admission guidance.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                onClick={() => onOpenTrendingExam(spotlight.name, spotlight.stream)}
                className="btn-sheen px-6 py-3.5 rounded-xl bg-white hover:bg-emerald-500 text-[#0F294A] hover:text-white font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 transition cursor-pointer"
              >
                <span>Open {spotlight.name} Page</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() =>
                  onOpenModal({
                    type: 'quiz',
                    examName: spotlight.name,
                    contextTitle: `${spotlight.name} Live CBT Practice`,
                  })
                }
                className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 transition cursor-pointer"
              >
                <Play className="w-4 h-4 text-emerald-300" />
                <span>Try Live CBT Quiz</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-3 gap-3">
            {[
              { icon: ClipboardCheck, label: 'Mock Tests', val: `${spotlight.tests}+`, accent: 'text-emerald-300' },
              { icon: FileText, label: 'Past Papers', val: spotlight.pyps, accent: 'text-sky-300' },
              { icon: Users, label: 'Active Today', val: `${spotlight.attempted}+`, accent: 'text-amber-300' },
            ].map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="rounded-2xl bg-white/10 border border-white/15 backdrop-blur-xs p-4 flex flex-col justify-between gap-2"
                >
                  <Icon className={`w-5 h-5 ${stat.accent}`} />
                  <div>
                    <div className="font-display text-lg sm:text-xl font-extrabold text-white">{stat.val}</div>
                    <div className="text-[11px] font-semibold text-blue-200">{stat.label}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* SPACIOUS 3-COLUMN TRENDING EXAMS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gridItems.map((item) => {
            const rank = TRENDING_EXAMS.findIndex((e) => e.name === item.name) + 1;
            return (
              <div
                key={item.name}
                className="hover-lift group bg-white rounded-3xl border border-slate-200/90 hover:border-blue-600 p-6 shadow-sm hover:shadow-xl hover:shadow-blue-900/10 flex flex-col justify-between gap-5 transition-all"
              >
                <div className="space-y-4">
                  {/* Top Row: Rank Badge + Stream Tag + Active Indicator */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-xl bg-[#0F294A] text-white font-display font-extrabold text-xs">
                        #{rank} Trending
                      </span>
                      <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                        {item.tag}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      {item.attempted} active
                    </span>
                  </div>

                  {/* Official Exam Logo + Name & Stream */}
                  <div className="flex items-center gap-3.5">
                    <div
                      onClick={() => onOpenTrendingExam(item.name, item.stream)}
                      className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 shadow-xs p-1.5 shrink-0 flex items-center justify-center cursor-pointer group-hover:scale-105 group-hover:border-blue-400 transition"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-contain rounded-xl"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3
                        onClick={() => onOpenTrendingExam(item.name, item.stream)}
                        className="font-display text-lg sm:text-xl font-extrabold text-[#0F294A] group-hover:text-blue-700 transition cursor-pointer leading-snug"
                      >
                        {item.name}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500 mt-0.5 truncate">
                        {item.stream}
                      </p>
                    </div>
                  </div>

                  {/* Metrics Box */}
                  <div className="grid grid-cols-2 gap-3 bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                    <div>
                      <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Mock Tests</div>
                      <div className="font-display text-base font-extrabold text-[#0F294A] mt-0.5">
                        {item.tests}+ Tests
                      </div>
                    </div>
                    <div className="border-l border-slate-200 pl-3">
                      <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">Past Papers</div>
                      <div className="font-display text-base font-extrabold text-emerald-700 mt-0.5">
                        {item.pyps}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2.5 pt-2 border-t border-slate-100">
                  <button
                    onClick={() => onOpenTrendingExam(item.name, item.stream)}
                    className="flex-1 py-3 px-4 rounded-xl bg-[#0F294A] hover:bg-blue-700 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 transition cursor-pointer"
                  >
                    <span>Open Exam &amp; PYPs</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <button
                    onClick={() =>
                      onOpenModal({
                        type: 'quiz',
                        examName: item.name,
                        contextTitle: `${item.name} Practice Test`,
                      })
                    }
                    className="py-3 px-3.5 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 hover:border-emerald-600 font-bold text-xs inline-flex items-center gap-1 transition cursor-pointer shrink-0"
                  >
                    <Play className="w-3.5 h-3.5" />
                    <span>Quiz</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* EXPAND / COLLAPSE ALL 12 BUTTON (when viewing 'All') */}
        {activeTab === 'All' && filtered.length > 6 && (
          <div className="flex justify-center pt-2">
            <button
              onClick={() => setShowAll((prev) => !prev)}
              className="px-6 py-3 rounded-full bg-white hover:bg-blue-700 text-[#0F294A] hover:text-white border border-blue-200 hover:border-blue-700 font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-sm transition cursor-pointer"
            >
              {showAll ? (
                <>
                  <span>Show Top 6 Trending Tests</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span>View All {filtered.length} Trending Entrance Tests ({filtered.length - 6} More)</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
