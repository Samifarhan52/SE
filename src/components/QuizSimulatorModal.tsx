import React, { useState, useEffect } from 'react';
import { X, Clock, CheckCircle2, XCircle, RotateCcw, Award } from 'lucide-react';
import { SAMPLE_MCQS } from '../data/siteContent';

interface QuizSimulatorModalProps {
  examName: string;
  title: string;
  onClose: () => void;
  onBookCounselling: () => void;
}

export const QuizSimulatorModal: React.FC<QuizSimulatorModalProps> = ({
  examName,
  title,
  onClose,
  onBookCounselling,
}) => {
  const lower = examName.toLowerCase();
  const key =
    lower.includes('clat') || lower.includes('llb') || lower.includes('law') || lower.includes('ailet') || lower.includes('slat')
      ? 'law'
      : lower.includes('jee') || lower.includes('kcet') || lower.includes('comedk') || lower.includes('bits') || lower.includes('vit')
      ? 'engineering'
      : 'default';

  const questions = SAMPLE_MCQS[key];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(600);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [submitted]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const q = questions[currentIdx];

  const score = questions.reduce(
    (acc, item, idx) => (answers[idx] === item.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden max-h-[90vh] flex flex-col">
        {/* Top Bar */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-wider text-emerald-400">
              Interactive CBT Simulator
            </div>
            <h3 className="font-display font-bold text-base sm:text-lg truncate">{title}</h3>
          </div>
          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-amber-300 font-mono text-xs font-bold">
              <Clock className="w-3.5 h-3.5" />
              {mins}:{secs}
            </div>
            <button onClick={onClose} className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto thin-scroll space-y-5 flex-1">
          {!submitted ? (
            <>
              {/* Question Palette */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700">
                  {q.subject}
                </span>
                <div className="flex items-center gap-1.5">
                  {questions.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setCurrentIdx(i)}
                      className={`w-7 h-7 rounded-lg text-xs font-bold cursor-pointer transition ${
                        i === currentIdx
                          ? 'bg-indigo-600 text-white'
                          : answers[i] !== undefined
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-base font-bold text-slate-900 leading-relaxed">
                Q{currentIdx + 1}. {q.question}
              </div>

              <div className="space-y-2.5">
                {q.options.map((opt, idx) => {
                  const chosen = answers[currentIdx] === idx;
                  return (
                    <button
                      key={idx}
                      onClick={() => setAnswers((prev) => ({ ...prev, [currentIdx]: idx }))}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition cursor-pointer flex items-center gap-3 ${
                        chosen
                          ? 'bg-indigo-50 border-indigo-500 text-indigo-950 font-semibold'
                          : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                      }`}
                    >
                      <span
                        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                          chosen ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {String.fromCharCode(65 + idx)}
                      </span>
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="space-y-4">
              <div className="rounded-2xl bg-gradient-to-r from-indigo-600 to-emerald-600 text-white p-5 flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                    Test Result &amp; Rank Analysis
                  </div>
                  <div className="font-display text-2xl font-extrabold mt-0.5">
                    Score: {score} / {questions.length} ({Math.round((score / questions.length) * 100)}%)
                  </div>
                  <div className="text-xs text-indigo-100 mt-1">
                    Estimated Percentile: {score === questions.length ? '99.2%' : score >= 2 ? '88.5%' : '64.0%'}
                  </div>
                </div>
                <Award className="w-12 h-12 text-amber-300 shrink-0" />
              </div>

              <div className="space-y-3">
                {questions.map((item, idx) => {
                  const userAns = answers[idx];
                  const correct = userAns === item.correctIndex;
                  return (
                    <div key={item.id} className="rounded-xl border border-slate-200 p-4 bg-slate-50 space-y-1.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-sm font-bold text-slate-900">
                          Q{idx + 1}. {item.question}
                        </div>
                        {correct ? (
                          <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                        ) : (
                          <XCircle className="w-5 h-5 text-rose-500 shrink-0" />
                        )}
                      </div>
                      <div className="text-xs text-slate-600">
                        Your Answer:{' '}
                        <span className="font-semibold">
                          {userAns !== undefined ? item.options[userAns] : 'Not Attempted'}
                        </span>{' '}
                        · Correct Answer:{' '}
                        <span className="font-semibold text-emerald-700">{item.options[item.correctIndex]}</span>
                      </div>
                      <div className="text-xs text-indigo-800 bg-indigo-50 rounded-lg p-2.5">
                        <strong>Explanation:</strong> {item.explanation}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3">
          {!submitted ? (
            <>
              <button
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 disabled:opacity-40 cursor-pointer"
              >
                Previous
              </button>
              <div className="flex items-center gap-2">
                {currentIdx < questions.length - 1 ? (
                  <button
                    onClick={() => setCurrentIdx((i) => i + 1)}
                    className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
                  >
                    Save &amp; Next
                  </button>
                ) : (
                  <button
                    onClick={() => setSubmitted(true)}
                    className="px-5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                  >
                    Submit Test
                  </button>
                )}
              </div>
            </>
          ) : (
            <>
              <button
                onClick={() => {
                  setAnswers({});
                  setCurrentIdx(0);
                  setSubmitted(false);
                  setSecondsLeft(600);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Retake Test
              </button>
              <button
                onClick={onBookCounselling}
                className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold cursor-pointer"
              >
                Get Full 2015–2025 Papers &amp; Counselling →
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
