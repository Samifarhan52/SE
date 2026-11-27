import React, { useState } from 'react';
import {
  ChevronRight, Clock, Lock, Unlock,
  Play, ArrowLeft, QrCode
} from 'lucide-react';
import { getExamMetrics } from '../data/examsCatalog';
import { MEGA_PACKAGES, SUBSCRIPTION_PLANS } from '../data/siteContent';
import { ActiveModalState, ExamStream, PageRoute } from '../types';
import { StreamShowcaseExplorer } from './StreamShowcaseExplorer';

interface ExamExplorerProps {
  mode: 'streams' | 'detail';
  initialStreamId?: number;
  selectedExam?: { exam: string; stream: ExamStream } | null;
  onNavigate: (r: PageRoute) => void;
  onSelectExam: (exam: string, stream: ExamStream) => void;
  onOpenModal: (modal: ActiveModalState) => void;
  isLeadVerified: boolean;
  unlockedItems: string[];
  onUnlockItem: (itemKey: string) => void;
}

export const ExamExplorer: React.FC<ExamExplorerProps> = ({
  mode,
  initialStreamId,
  selectedExam,
  onNavigate,
  onSelectExam,
  onOpenModal,
  isLeadVerified,
  unlockedItems,
  onUnlockItem,
}) => {
  const [detailTab, setDetailTab] = useState<'Mock Tests' | 'Sectional Tests' | 'Current Affairs' | 'Previous Year Papers'>('Previous Year Papers');
  const [packageTab, setPackageTab] = useState<'stream' | 'mega'>('stream');
  const [selectedPlanDays, setSelectedPlanDays] = useState<number>(30);
  const [megaDays, setMegaDays] = useState<number>(365);

  const requireFormThen = (title: string, contextType: 'pyp' | 'mock-test' | 'quiz' | 'plan', itemKey: string, action: () => void) => {
    if (isLeadVerified || unlockedItems.includes(itemKey)) {
      onUnlockItem(itemKey);
      action();
    } else {
      onOpenModal({
        type: 'lead-gate',
        contextTitle: title,
        contextType,
        examName: selectedExam?.exam,
        onUnlocked: () => {
          onUnlockItem(itemKey);
          action();
        },
      });
    }
  };

  if (mode === 'detail' && selectedExam) {
    const metrics = getExamMetrics(selectedExam.exam);
    const activePlan = SUBSCRIPTION_PLANS.find((p) => p.days === selectedPlanDays) ?? SUBSCRIPTION_PLANS[0];
    const perMonth = Math.round(activePlan.price / (activePlan.days / 30));

    return (
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
              <button onClick={() => onNavigate({ page: 'home' })} className="hover:text-blue-600 font-semibold cursor-pointer">
                Home
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <button
                onClick={() => onNavigate({ page: 'exams', streamId: selectedExam.stream.id })}
                className="hover:text-blue-600 font-semibold cursor-pointer"
              >
                {selectedExam.stream.name}
              </button>
              <ChevronRight className="w-3.5 h-3.5" />
              <span className="text-slate-900 font-bold">{selectedExam.exam}</span>
            </div>

            <button
              onClick={() => onNavigate({ page: 'exams', streamId: selectedExam.stream.id })}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-slate-200 hover:border-slate-900 text-xs font-bold text-slate-700 cursor-pointer transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to {selectedExam.stream.name}
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm grid lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-8 space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                <span>{selectedExam.stream.name}</span>
                <span>·</span>
                <span>{metrics.attempts.toLocaleString()} Practicing</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900">
                {selectedExam.exam}
              </h1>
              <p className="text-sm text-slate-600 max-w-2xl">
                Access daily free quizzes, {metrics.mockTests} mock tests, sectional tests, and Previous Year Question Papers ({metrics.pypYears[metrics.pypYears.length - 1]}–{metrics.pypYears[0]}).
              </p>
              <div className="flex flex-wrap gap-2.5 pt-1">
                <button
                  onClick={() =>
                    requireFormThen(
                      `Start Live Quiz — ${selectedExam.exam}`,
                      'quiz',
                      `quiz:${selectedExam.exam}`,
                      () =>
                        onOpenModal({
                          type: 'quiz',
                          examName: selectedExam.exam,
                          contextTitle: `${selectedExam.exam} — Live Practice Test`,
                        })
                    )
                  }
                  className="btn-sheen inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs shadow-sm transition cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" />
                  Take Interactive Mock Quiz Now
                </button>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#0B1120] text-white rounded-2xl p-5 flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-white text-slate-900 flex items-center justify-center shrink-0">
                <QrCode className="w-11 h-11" />
              </div>
              <div>
                <div className="text-xs font-bold text-emerald-400 uppercase tracking-wider">24/7 App</div>
                <div className="font-display font-bold text-sm mt-0.5">Student Entrance App</div>
                <div className="text-xs text-slate-300 mt-1">Study {selectedExam.exam} on Android &amp; iOS.</div>
              </div>
            </div>
          </div>

          {/* Daily Quizzes */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <h2 className="font-display text-xl font-extrabold text-slate-900">Free Daily Quizzes</h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500 text-white text-xs font-bold">Free</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {['26/Nov/2026', '25/Nov/2026', '24/Nov/2026', '23/Nov/2026'].map((dateStr) => (
                <div key={dateStr} className="hover-lift rounded-2xl border border-slate-200 p-4 bg-[#FAF9F6] flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="font-display font-bold text-sm text-slate-900">
                        {selectedExam.exam} ({dateStr})
                      </div>
                      <Clock className="w-4 h-4 text-slate-400 shrink-0" />
                    </div>
                    <div className="text-xs text-slate-600">20 Questions · 20 Marks · 10 Min</div>
                  </div>
                  <button
                    onClick={() =>
                      requireFormThen(
                        `Start Quiz: ${selectedExam.exam} (${dateStr})`,
                        'quiz',
                        `quiz:${selectedExam.exam}:${dateStr}`,
                        () =>
                          onOpenModal({
                            type: 'quiz',
                            examName: selectedExam.exam,
                            contextTitle: `${selectedExam.exam} — Quiz (${dateStr})`,
                          })
                      )
                    }
                    className="w-full py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs transition cursor-pointer"
                  >
                    Start Quiz
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Test Series & PYPs */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-3 space-y-1.5">
              {(['Previous Year Papers', 'Mock Tests', 'Sectional Tests', 'Current Affairs'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setDetailTab(tab)}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-between ${
                    detailTab === tab ? 'bg-[#0B1120] text-white' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span>{tab}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ))}
            </div>

            <div className="lg:col-span-9 bg-[#FAF9F6] rounded-2xl border border-slate-200 p-5">
              <h3 className="font-display font-bold text-lg text-slate-900 mb-4">{detailTab}</h3>

              {detailTab === 'Previous Year Papers' && (
                <div className="space-y-2.5">
                  {metrics.pypYears.map((yr) => {
                    const pypKey = `pyp:${selectedExam.exam}:${yr}`;
                    const unlocked = isLeadVerified || unlockedItems.includes(pypKey);
                    return (
                      <div key={yr} className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="font-display font-bold text-sm text-slate-900">
                            {selectedExam.exam} — {yr} Question Paper
                          </div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            120 Questions · 120 Marks · Solved PDF &amp; Interactive CBT
                          </div>
                        </div>
                        <button
                          onClick={() =>
                            requireFormThen(
                              `Unlock ${selectedExam.exam} ${yr} Previous Year Paper`,
                              'pyp',
                              pypKey,
                              () =>
                                onOpenModal({
                                  type: 'quiz',
                                  examName: selectedExam.exam,
                                  contextTitle: `${selectedExam.exam} (${yr} Paper)`,
                                })
                            )
                          }
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                            unlocked ? 'bg-emerald-500 hover:bg-emerald-600 text-white' : 'bg-blue-600 hover:bg-blue-700 text-white'
                          }`}
                        >
                          {unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                          {unlocked ? 'Start Paper' : 'Fill Form to Unlock'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}

              {detailTab === 'Mock Tests' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { title: `${selectedExam.exam} Full Mock Tests`, count: `${metrics.mockTests} Test Papers` },
                    { title: `${selectedExam.exam} Practice Papers`, count: `${metrics.practicePapers} Test Papers` },
                  ].map((card) => (
                    <div key={card.title} className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
                      <div className="font-display font-bold text-slate-900">{card.title}</div>
                      <div className="text-xs text-slate-500">{card.count}</div>
                      <button
                        onClick={() =>
                          requireFormThen(card.title, 'mock-test', `mock:${card.title}`, () =>
                            onOpenModal({ type: 'quiz', examName: selectedExam.exam, contextTitle: card.title })
                          )
                        }
                        className="w-full py-2 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold cursor-pointer transition"
                      >
                        Start Test
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {detailTab === 'Sectional Tests' && (
                <div className="grid sm:grid-cols-2 gap-3">
                  {['Core Domain Concepts', 'Quantitative Aptitude', 'Logical Reasoning', 'English & GK'].map((sec) => (
                    <div key={sec} className="bg-white rounded-xl border border-slate-200 p-3.5 flex items-center justify-between gap-2">
                      <div className="text-xs font-bold text-slate-900">{sec}</div>
                      <button
                        onClick={() =>
                          requireFormThen(`${selectedExam.exam} — ${sec}`, 'mock-test', `sec:${selectedExam.exam}:${sec}`, () =>
                            onOpenModal({ type: 'quiz', examName: selectedExam.exam, contextTitle: `${selectedExam.exam} — ${sec}` })
                          )
                        }
                        className="px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
                      >
                        Practice
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {detailTab === 'Current Affairs' && (
                <div className="grid sm:grid-cols-3 gap-3">
                  {['2026', '2025', '2024', '2023', '2022', '2021'].map((yr) => (
                    <button
                      key={yr}
                      onClick={() =>
                        requireFormThen(`Current Affairs ${yr}`, 'pyp', `ca:${yr}`, () =>
                          onOpenModal({ type: 'quiz', examName: selectedExam.exam, contextTitle: `Current Affairs ${yr}` })
                        )
                      }
                      className="bg-white rounded-xl border border-slate-200 hover:border-blue-400 p-3.5 text-left cursor-pointer transition"
                    >
                      <div className="font-bold text-xs text-slate-900">Current Affairs {yr}</div>
                      <div className="text-[11px] text-blue-600 font-semibold mt-1">Open Capsule →</div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Unlock Packages */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display text-xl font-extrabold text-slate-900">Unlock Packages</h3>
              <div className="inline-flex rounded-xl bg-slate-100 p-1">
                <button
                  onClick={() => setPackageTab('stream')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${packageTab === 'stream' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'}`}
                >
                  {selectedExam.stream.name}
                </button>
                <button
                  onClick={() => setPackageTab('mega')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${packageTab === 'mega' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'}`}
                >
                  Mega Package
                </button>
              </div>
            </div>

            {packageTab === 'stream' ? (
              <div className="flex flex-wrap items-center justify-between gap-4 bg-[#FAF9F6] rounded-2xl p-5 border border-slate-200">
                <div className="flex flex-wrap gap-2">
                  {SUBSCRIPTION_PLANS.map((p) => (
                    <button
                      key={p.days}
                      onClick={() => setSelectedPlanDays(p.days)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                        selectedPlanDays === p.days ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {p.duration}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <div>
                    <div className="font-display text-2xl font-extrabold text-slate-900">₹{activePlan.price}</div>
                    <div className="text-[11px] text-emerald-700 font-semibold">₹{perMonth}/month</div>
                  </div>
                  <button
                    onClick={() =>
                      onOpenModal({
                        type: 'lead-gate',
                        contextTitle: `Buy ${selectedExam.stream.name} (${activePlan.duration}) — ₹${activePlan.price}`,
                        contextType: 'plan',
                      })
                    }
                    className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid sm:grid-cols-4 gap-3">
                {MEGA_PACKAGES.map((pkg) => (
                  <div
                    key={pkg.days}
                    onClick={() => setMegaDays(pkg.days)}
                    className={`rounded-2xl p-4 border cursor-pointer ${
                      megaDays === pkg.days ? 'bg-blue-50 border-blue-500' : 'bg-[#FAF9F6] border-slate-200'
                    }`}
                  >
                    <div className="font-bold text-xs">{pkg.label}</div>
                    <div className="font-display text-xl font-extrabold mt-1">₹{pkg.price}</div>
                    <button
                      onClick={() =>
                        onOpenModal({
                          type: 'lead-gate',
                          contextTitle: `Mega Package (${pkg.label}) — ₹${pkg.price}`,
                          contextType: 'plan',
                        })
                      }
                      className="mt-2 w-full py-1.5 rounded-lg bg-slate-900 text-white text-xs font-bold cursor-pointer"
                    >
                      Select
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // All 27 Streams Explorer Page
  return (
    <section className="py-10">
      <div className="max-w-7xl mx-auto px-4 space-y-6">
        <button
          onClick={() => onNavigate({ page: 'home' })}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Home
        </button>
        <StreamShowcaseExplorer
          initialStreamId={initialStreamId}
          onSelectExam={onSelectExam}
          onOpenModal={onOpenModal}
          isLeadVerified={isLeadVerified}
        />
      </div>
    </section>
  );
};
