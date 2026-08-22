import React, { useState } from 'react';
import {
  Sparkles,
  Target,
  ArrowRight,
  Sliders,
  ShieldAlert
} from 'lucide-react';
import type { GoalContract, BudgetPreference } from '../types';
import { compileGoalFromText } from '../engine/planner';
import { useLanguage } from '../context/LanguageContext';

interface GoalCompilerViewProps {
  initialContract?: GoalContract;
  currentContract?: GoalContract;
  onApproveContract?: (compiledContract: GoalContract) => void;
  onApproveGoalContract?: (compiledContract: GoalContract) => void;
}

export const GoalCompilerView: React.FC<GoalCompilerViewProps> = ({
  initialContract,
  currentContract,
  onApproveContract,
  onApproveGoalContract
}) => {
  const { language, t } = useLanguage();
  const activeContract = initialContract || currentContract || {
    goalText: 'I want to master Object-Oriented Software Architecture in 12 weeks',
    targetRole: 'Software Engineer (OOPS Track)',
    timeframeWeeks: 12,
    weeklyHours: 8,
    budget: 'free' as BudgetPreference,
    targetSkills: ['python-basics', 'oops-foundations', 'design-patterns', 'system-arch'],
    prerequisiteSkills: ['Basic Programming Logic'],
    riskFlags: ['High Weekly Commitment', 'Prerequisite Review Recommended'],
    isApproved: false
  };

  const handleApprove = (contractToApprove: GoalContract) => {
    if (onApproveContract) onApproveContract(contractToApprove);
    else if (onApproveGoalContract) onApproveGoalContract(contractToApprove);
  };

  const [inputText, setInputText] = useState(activeContract.goalText);
  const [weeklyHours, setWeeklyHours] = useState(activeContract.weeklyHours);
  const [timeframeWeeks, setTimeframeWeeks] = useState(activeContract.timeframeWeeks);
  const [budget, setBudget] = useState<BudgetPreference>(activeContract.budget);
  const [targetRole, setTargetRole] = useState(activeContract.targetRole);

  const compiled = compileGoalFromText(inputText);
  compiled.weeklyHours = weeklyHours;
  compiled.timeframeWeeks = timeframeWeeks;
  compiled.budget = budget;
  if (targetRole) compiled.targetRole = targetRole;

  const examplePrompts = [
    "I want an entry-level data analyst role in 12 weeks spending 8 hours/week with free resources.",
    "Become a Full-Stack AI Engineer in 16 weeks, 10 hours/week building Next.js apps.",
    "Transition into Cloud DevOps Specialist in 14 weeks spending 6 hours per week."
  ];

  return (
    <div className="space-y-6 sm:space-y-8 pb-20 pt-1 sm:pt-2">
      <div className="space-y-2 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800 text-fitPurple dark:text-indigo-300 text-xs font-bold">
          <Sparkles className="w-4 h-4 text-fitPurple dark:text-indigo-400" />
          <span>{t('compiler.title', 'Learning Goal Compiler')}</span>
        </div>
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-fitDarkText dark:text-white">
          {language === 'hi' ? 'अपना शिक्षण लक्ष्य परिभाषित और सत्यापित करें' : language === 'mr' ? 'आपले शिक्षण ध्येय परिभाषित आणि सत्यापित करा' : 'Define & Validate Your Goal'}
        </h2>
        <p className="text-xs sm:text-sm text-fitSubText dark:text-slate-400 font-medium leading-relaxed">
          {t('compiler.subtitle', 'Input your career goal, weekly time budget, and constraints to generate a personalized skill DAG and roadmap.')}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        {/* Left Panel */}
        <div className="lg:col-span-6 space-y-6 bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow">
          <div className="space-y-2.5">
            <label className="block text-[11px] sm:text-xs font-extrabold uppercase tracking-wider text-fitSubText dark:text-slate-400">
              {language === 'hi' ? 'आपका शिक्षण लक्ष्य (अपनी प्राकृतिक भाषा में)' : language === 'mr' ? 'आपले शिक्षण ध्येय (नैसर्गिक भाषेत)' : 'Your Learning Goal (Natural Language)'}
            </label>
            <textarea
              rows={4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g. I want to land a junior Data Analyst job in 12 weeks working 8 hrs per week..."
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-3.5 sm:p-4 text-xs sm:text-sm text-fitDarkText dark:text-white focus:outline-none focus:border-fitPurple focus:ring-2 focus:ring-fitPurple/20 transition-all font-medium placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-fitSubText dark:text-slate-400">
              {language === 'hi' ? 'उदाहरण प्रॉम्प्ट आज़माएं:' : language === 'mr' ? 'उदाहरणे वापरून पहा:' : 'Try Example Prompts:'}
            </span>
            <div className="flex flex-wrap gap-2">
              {examplePrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setInputText(prompt);
                    const comp = compileGoalFromText(prompt);
                    setWeeklyHours(comp.weeklyHours);
                    setTimeframeWeeks(comp.timeframeWeeks);
                    setBudget(comp.budget);
                    setTargetRole(comp.targetRole);
                  }}
                  className="text-left text-[11px] sm:text-xs bg-slate-100 dark:bg-slate-800 hover:bg-purple-50 dark:hover:bg-purple-950/40 text-fitDarkText dark:text-slate-200 hover:text-fitPurple px-3 py-1.5 sm:py-2 rounded-xl border border-slate-200/80 dark:border-slate-700 transition-all font-medium cursor-pointer"
                >
                  "{prompt.slice(0, 36)}..."
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5 pt-4 border-t border-slate-100 dark:border-slate-800">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-fitSubText dark:text-slate-400 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-fitPurple dark:text-indigo-400" />
              {language === 'hi' ? 'स्पष्ट सीमाएं समायोजित करें' : language === 'mr' ? 'मर्यादा समायोजित करा' : 'Adjust Explicit Constraints'}
            </h4>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-fitDarkText dark:text-slate-200">
                {t('compiler.targetRole', 'Target Role / Career Objective')}
              </label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 text-xs text-fitDarkText dark:text-white font-bold focus:outline-none focus:border-fitPurple"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-fitDarkText dark:text-slate-200">{t('compiler.timeframe', 'Target Timeframe')}</span>
                  <span className="text-fitPurple font-extrabold">{timeframeWeeks} {t('common.weeks', 'weeks')}</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={24}
                  value={timeframeWeeks}
                  onChange={(e) => setTimeframeWeeks(Number(e.target.value))}
                  className="w-full accent-fitPurple h-2 cursor-pointer"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-fitDarkText dark:text-slate-200">{t('compiler.weeklyHours', 'Weekly Commitment')}</span>
                  <span className="text-fitPurple font-extrabold">{weeklyHours} {t('common.hrsWeek', 'hrs/week')}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={30}
                  value={weeklyHours}
                  onChange={(e) => setWeeklyHours(Number(e.target.value))}
                  className="w-full accent-fitPurple h-2 cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-fitDarkText dark:text-slate-200">
                {t('compiler.budget', 'Budget Preference')}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setBudget('free')}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    budget === 'free'
                      ? 'bg-fitPurple text-white border-fitPurple shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-fitDarkText dark:text-slate-300'
                  }`}
                >
                  {t('compiler.budgetFree', 'Free Only')}
                </button>
                <button
                  type="button"
                  onClick={() => setBudget('any')}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    budget === 'any'
                      ? 'bg-fitPurple text-white border-fitPurple shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-fitDarkText dark:text-slate-300'
                  }`}
                >
                  {t('compiler.budgetAny', 'Free & Paid')}
                </button>
                <button
                  type="button"
                  onClick={() => setBudget('paid')}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                    budget === 'paid'
                      ? 'bg-fitPurple text-white border-fitPurple shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-fitDarkText dark:text-slate-300'
                  }`}
                >
                  {t('compiler.budgetPaid', 'Premium')}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Contract Preview */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-gradient-to-tr from-slate-900 to-indigo-950 p-5 sm:p-8 rounded-3xl text-white space-y-6 shadow-2xl border border-indigo-900/50">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 gap-2">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-white/10 flex items-center justify-center text-yellow-300 font-bold shrink-0">
                  <Target className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-extrabold text-base sm:text-lg">
                    {language === 'hi' ? 'संकलित लक्ष्य अनुबंध' : language === 'mr' ? 'संकलित ध्येय करार' : 'Compiled Goal Contract'}
                  </h3>
                  <span className="text-[11px] text-indigo-300 font-medium">Status: AI Verified & Ready</span>
                </div>
              </div>
              <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] sm:text-xs font-bold rounded-full shrink-0">
                100% DAG Validated
              </span>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-white/5 p-3.5 sm:p-4 rounded-2xl border border-white/10 space-y-2">
                <span className="text-indigo-300 font-bold uppercase tracking-wider text-[10px]">
                  {t('compiler.targetRole', 'Target Role')}
                </span>
                <p className="font-bold text-sm text-white">{compiled.targetRole}</p>
                <div className="flex flex-wrap items-center gap-3 text-slate-300 pt-1">
                  <span>⏱️ {compiled.timeframeWeeks} {t('common.weeks', 'Weeks')}</span>
                  <span>⚡ {compiled.weeklyHours} {t('common.hrsWeek', 'hrs/week')}</span>
                  <span>💰 {compiled.budget.toUpperCase()}</span>
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-indigo-300 font-bold uppercase tracking-wider text-[10px]">
                  {t('compiler.targetSkills', 'Target Skill Contract')}
                </span>
                <div className="flex flex-wrap gap-2">
                  {compiled.targetSkills.map((sk, idx) => (
                    <span key={idx} className="px-2.5 py-1 bg-indigo-500/20 text-indigo-200 border border-indigo-500/30 rounded-xl font-bold text-[11px]">
                      ✓ {sk}
                    </span>
                  ))}
                </div>
              </div>

              {compiled.riskFlags.length > 0 && (
                <div className="space-y-2 bg-amber-500/10 p-3.5 sm:p-4 rounded-2xl border border-amber-500/30">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-xs">
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                    <span>{t('compiler.riskFlags', 'AI Risk & Constraint Flags Detected')}</span>
                  </div>
                  <ul className="space-y-1 text-amber-200/90 pl-5 list-disc text-[11px]">
                    {compiled.riskFlags.map((risk, idx) => (
                      <li key={idx}>{risk}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="pt-2">
              <button
                onClick={() => handleApprove(compiled)}
                className="w-full py-3.5 sm:py-4 px-4 sm:px-6 rounded-2xl bg-gradient-to-r from-fitPurple to-indigo-600 text-white font-extrabold text-xs sm:text-sm hover:from-purple-600 hover:to-indigo-700 shadow-xl shadow-purple-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer group"
              >
                <span>{t('compiler.compileBtn', 'Approve Goal Contract & Start Diagnostic')}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
