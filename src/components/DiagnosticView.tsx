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
import { useLanguage } from '../context/LanguageContext';

interface DiagnosticViewProps {
  questions?: DiagnosticQuestion[];
  domain?: any;
  onCompleteDiagnostic: (results: { scorePercentage: number; challengedOutSkills: string[] }) => void;
}

export const DiagnosticView: React.FC<DiagnosticViewProps> = ({
  questions: propQuestions,
  domain: _domain,
  onCompleteDiagnostic
}) => {
  const { language, t } = useLanguage();

  const questions: DiagnosticQuestion[] = propQuestions || [
    {
      id: 'q1',
      skillId: 'oops-foundations',
      skillName: 'OOPs Principles & Classes',
      question: 'Which OOP principle is primarily responsible for bundling data and methods that operate on that data into a single unit?',
      options: ['Abstraction', 'Encapsulation', 'Polymorphism', 'Inheritance'],
      correctAnswerIndex: 1,
      explanation: 'Encapsulation wraps state (attributes) and behavior (methods) inside classes, hiding internal details from outside interference.',
      canChallengeOut: true
    },
    {
      id: 'q2',
      skillId: 'design-patterns',
      skillName: 'Design Patterns',
      question: 'Which Creational Design Pattern ensures that a class has only one instance while providing a global point of access to it?',
      options: ['Factory Method', 'Observer Pattern', 'Singleton Pattern', 'Strategy Pattern'],
      correctAnswerIndex: 2,
      explanation: 'Singleton restricts instantiation of a class to one single instance and provides a global access point.',
      canChallengeOut: true
    }
  ];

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
    <div className="max-w-3xl mx-auto space-y-6 sm:space-y-8 pb-20 pt-1 sm:pt-2">
      <div className="space-y-2 text-center max-w-xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>{t('diagnostic.title', 'Skill Diagnostic Assessment')}</span>
        </div>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-fitDarkText dark:text-white">
          {language === 'hi' ? 'बुनियादी ज्ञान का अंशांकन करें' : language === 'mr' ? 'मूलभूत ज्ञानाचे मूल्यांकन करा' : 'Calibrate Baseline Knowledge'}
        </h2>
        <p className="text-xs sm:text-sm text-fitSubText dark:text-slate-400 font-medium leading-relaxed">
          {t('diagnostic.subtitle', 'Test your prior knowledge to challenge out of basic topics and compress your learning timeline.')}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs text-fitSubText dark:text-slate-400 font-bold">
          <span>{t('diagnostic.question', 'Question')} {currentIndex + 1} {t('diagnostic.of', 'of')} {questions.length}</span>
          <span className="truncate max-w-[150px] sm:max-w-none">Target: <strong className="text-fitPurple dark:text-indigo-400">{currentQ?.skillName}</strong></span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-fitPurple h-full transition-all duration-300 rounded-full"
            style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      {currentQ && (
        <div className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow space-y-5 sm:space-y-6 relative overflow-hidden">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <span className="px-3.5 py-1 bg-slate-100 dark:bg-slate-800 text-fitDarkText dark:text-white rounded-full text-xs font-bold">
              {currentQ.skillName}
            </span>

            {/* Challenge-Out Pill Button */}
            {currentQ.canChallengeOut && !isAnswered && (
              <button
                onClick={handleChallengeOut}
                className="flex items-center justify-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-fitCoral text-white fit-coral-glow transition-all cursor-pointer w-full sm:w-auto"
                title="If you already know this skill, challenge out to skip prerequisite material!"
              >
                <Zap className="w-3.5 h-3.5 fill-white" />
                <span>
                  {language === 'hi' ? `${currentQ.skillName} से छूट पाएं` : language === 'mr' ? `${currentQ.skillName} मधून सवलत मिळवा` : `Challenge-Out of ${currentQ.skillName}`}
                </span>
              </button>
            )}
          </div>

          <h3 className="font-display font-bold text-base sm:text-xl text-fitDarkText dark:text-white leading-snug">
            {currentQ.question}
          </h3>

          {/* Options */}
          <div className="space-y-2.5 sm:space-y-3">
            {currentQ.options.map((option, idx) => {
              const selected = selectedAnswers[currentQ.id] === idx;
              let optionStyle = 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-fitDarkText dark:text-white hover:border-fitPurple/50 hover:bg-purple-50/50 dark:hover:bg-purple-950/40';

              if (isAnswered) {
                if (idx === currentQ.correctAnswerIndex) {
                  optionStyle = 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-200 font-bold';
                } else if (selected) {
                  optionStyle = 'bg-red-50 dark:bg-red-950/60 border-red-400 text-red-900 dark:text-red-200 font-bold';
                } else {
                  optionStyle = 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-400 opacity-50';
                }
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  disabled={isAnswered}
                  className={`w-full text-left p-3.5 sm:p-4.5 rounded-2xl text-xs sm:text-sm font-semibold border transition-all flex items-center justify-between gap-3 cursor-pointer ${optionStyle}`}
                >
                  <span>{option}</span>
                  {isAnswered && idx === currentQ.correctAnswerIndex && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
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
                className="text-xs font-bold text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white flex items-center gap-1.5 px-3 py-1.5 cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-fitPurple dark:text-indigo-400" />
                <span>
                  {language === 'hi' ? 'मुझे नहीं पता / खरोंच से सीखें' : language === 'mr' ? 'मला माहित नाही / सुरुवातीपासून शिका' : "I don't know / Learn this from scratch"}
                </span>
              </button>
            </div>
          )}

          {showExplanation && (
            <div className="p-3.5 sm:p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800 space-y-2 text-xs">
              <div className="flex items-center gap-2 font-bold text-fitDarkText dark:text-white">
                {isCorrect ? (
                  <span className="text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" />
                    {language === 'hi' ? 'सही उत्तर!' : language === 'mr' ? 'बरोबर उत्तर!' : 'Correct Answer!'}
                  </span>
                ) : (
                  <span className="text-fitPurple dark:text-indigo-300 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4" />
                    {language === 'hi' ? 'स्पष्टीकरण और अंतर्दृष्टि' : language === 'mr' ? 'स्पष्टीकरण आणि माहिती' : 'Explanation & Insight'}
                  </span>
                )}
              </div>
              <p className="text-fitDarkText dark:text-slate-200 font-medium leading-relaxed">{currentQ.explanation}</p>
            </div>
          )}

          {isAnswered && (
            <div className="pt-2 flex justify-end">
              <button
                onClick={handleNext}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl font-extrabold text-xs text-white bg-fitPurple hover:bg-fitPurpleDark fit-purple-glow transition-all cursor-pointer w-full sm:w-auto"
              >
                <span>
                  {currentIndex < questions.length - 1
                    ? (t('diagnostic.submitBtn', 'Submit Answer & Next'))
                    : (t('diagnostic.proceedRoadmap', 'Generate Personal Roadmap'))}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
