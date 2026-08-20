import React, { useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  Zap,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import type { DiagnosticQuestion } from '../types';

interface DiagnosticViewProps {
  questions: DiagnosticQuestion[];
  onCompleteDiagnostic: (results: { scorePercentage: number; challengedOutSkills: string[] }) => void;
}

export const DiagnosticView: React.FC<DiagnosticViewProps> = ({
  questions,
  onCompleteDiagnostic
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [challengedOutSkills, setChallengedOutSkills] = useState<string[]>([]);
  const [showExplanation, setShowExplanation] = useState(false);

  const currentQ = questions[currentIndex];
  const isAnswered = selectedAnswers[currentQ?.id] !== undefined;
  const isCorrect = isAnswered && selectedAnswers[currentQ?.id] === currentQ.correctAnswerIndex;

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered) return;
    setSelectedAnswers(prev => ({ ...prev, [currentQ.id]: optionIndex }));
    setShowExplanation(true);
  };

  const handleChallengeOut = () => {
    if (!challengedOutSkills.includes(currentQ.skillId)) {
      setChallengedOutSkills(prev => [...prev, currentQ.skillId]);
    }
    setSelectedAnswers(prev => ({ ...prev, [currentQ.id]: currentQ.correctAnswerIndex }));
    setShowExplanation(true);
  };

  const handleNext = () => {
    setShowExplanation(false);
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      let correctCount = 0;
      questions.forEach(q => {
        if (selectedAnswers[q.id] === q.correctAnswerIndex) {
          correctCount++;
        }
      });
      const pct = Math.round((correctCount / questions.length) * 100);
      onCompleteDiagnostic({ scorePercentage: pct, challengedOutSkills });
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20 pt-2">
      <div className="space-y-2 text-center max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          Step 2: Adaptive Diagnostic Skill Check
        </div>
        <h2 className="font-display font-extrabold text-3xl text-fitDarkText">Calibrate Baseline Knowledge</h2>
        <p className="text-sm text-fitSubText font-medium">
          Answer a quick 5-question skill check. Skip what you don't know, or use <span className="text-fitCoral font-bold">Challenge-Out</span> to test out of topics you've already mastered!
        </p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-fitSubText font-bold">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>Target Skill: <strong className="text-fitPurple">{currentQ?.skillName}</strong></span>
        </div>
        <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-fitPurple h-full transition-all duration-300 rounded-full"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      {currentQ && (
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 fit-card-shadow space-y-6 relative overflow-hidden">
          <div className="flex items-center justify-between gap-4">
            <span className="px-3.5 py-1 bg-slate-100 text-fitDarkText rounded-full text-xs font-bold">
              {currentQ.skillName}
            </span>

            {/* Challenge-Out Pill Button */}
            {currentQ.canChallengeOut && !isAnswered && (
              <button
                onClick={handleChallengeOut}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-fitCoral text-white fit-coral-glow transition-all"
                title="If you already know this skill, challenge out to skip prerequisite material!"
              >
                <Zap className="w-3.5 h-3.5 fill-white" />
                <span>Challenge-Out of {currentQ.skillName}</span>
              </button>
            )}
          </div>

          <h3 className="font-display font-bold text-lg sm:text-xl text-fitDarkText leading-snug">
            {currentQ.question}
          </h3>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((option, idx) => {
              const selected = selectedAnswers[currentQ.id] === idx;
              let optionStyle = 'bg-slate-50 border-slate-200 text-fitDarkText hover:border-fitPurple/50 hover:bg-purple-50/50';

              if (isAnswered) {
                if (idx === currentQ.correctAnswerIndex) {
                  optionStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                } else if (selected) {
                  optionStyle = 'bg-red-50 border-red-400 text-red-900 font-bold';
                } else {
                  optionStyle = 'bg-slate-50 border-slate-200 text-slate-400 opacity-50';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-4.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-all flex items-center justify-between gap-3 ${optionStyle}`}
                >
                  <span>{option}</span>
                  {isAnswered && idx === currentQ.correctAnswerIndex && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  )}
                  {isAnswered && selected && idx !== currentQ.correctAnswerIndex && (
                    <XCircle className="w-5 h-5 text-red-500 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {!isAnswered && (
            <div className="flex justify-end">
              <button
                onClick={() => handleSelectOption(-1)}
                className="text-xs font-bold text-fitSubText hover:text-fitDarkText flex items-center gap-1.5 px-3 py-1.5"
              >
                <HelpCircle className="w-4 h-4 text-fitPurple" />
                <span>I don't know / Learn this from scratch</span>
              </button>
            </div>
          )}

          {showExplanation && (
            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-100 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-fitDarkText">
                {isCorrect ? (
                  <span className="text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Correct Answer!
                  </span>
                ) : (
                  <span className="text-fitPurple flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" /> Explanation & Insight
                  </span>
                )}
              </div>
              <p className="text-fitDarkText font-medium leading-relaxed">{currentQ.explanation}</p>
            </div>
          )}

          {isAnswered && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-xs text-white bg-fitPurple hover:bg-fitPurpleDark fit-purple-glow transition-all"
              >
                <span>{currentIndex < questions.length - 1 ? 'Next Question' : 'View Customized Roadmap'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
