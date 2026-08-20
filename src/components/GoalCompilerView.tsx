import React, { useState } from 'react';
import {
  Sparkles,
  CheckCircle2,
  Target,
  ArrowRight,
  Sliders,
  ShieldAlert
} from 'lucide-react';
import type { GoalContract, BudgetPreference } from '../types';
import { compileGoalFromText } from '../engine/planner';

interface GoalCompilerViewProps {
  currentContract: GoalContract;
  onApproveGoalContract: (compiledContract: GoalContract) => void;
}

export const GoalCompilerView: React.FC<GoalCompilerViewProps> = ({
  currentContract,
  onApproveGoalContract
}) => {
  const [inputText, setInputText] = useState(currentContract.goalText);
  const [weeklyHours, setWeeklyHours] = useState(currentContract.weeklyHours);
  const [timeframeWeeks, setTimeframeWeeks] = useState(currentContract.timeframeWeeks);
  const [budget, setBudget] = useState<BudgetPreference>(currentContract.budget);
  const [targetRole, setTargetRole] = useState(currentContract.targetRole);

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
    <div className="space-y-8 pb-20 pt-2">
      <div className="space-y-2 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-fitPurple text-xs font-bold">
          <Sparkles className="w-4 h-4 text-fitPurple" />
          Step 1: Goal Compiler & Live Goal Contract
        </div>
        <h2 className="font-display font-extrabold text-3xl text-fitDarkText">Define & Validate Your Goal</h2>
        <p className="text-sm text-fitSubText font-medium">
          State your career goal in natural language. EduLearn parses it into measurable target skills, constraints, and risk flags. You approve the contract before roadmap generation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Panel */}
        <div className="lg:col-span-6 space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 fit-card-shadow">
          <div className="space-y-3">
            <label className="block text-xs font-extrabold uppercase tracking-wider text-fitSubText">
              Your Learning Goal (Natural Language)
            </label>
            <textarea
              rows={4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g. I want to land a junior Data Analyst job in 12 weeks working 8 hrs per week..."
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm text-fitDarkText focus:outline-none focus:border-fitPurple focus:ring-2 focus:ring-fitPurple/20 transition-all font-medium placeholder:text-slate-400"
            />
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-fitSubText">Try Example Prompts:</span>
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
                  className="text-left text-xs bg-slate-100 hover:bg-purple-50 text-fitDarkText hover:text-fitPurple px-3.5 py-2 rounded-xl border border-slate-200/80 transition-all font-medium"
                >
                  "{prompt.slice(0, 42)}..."
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-5 pt-4 border-t border-slate-100">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-fitSubText flex items-center gap-2">
              <Sliders className="w-4 h-4 text-fitPurple" />
              Adjust Explicit Constraints
            </h4>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-fitDarkText">Target Role / Outcome</label>
              <input
                type="text"
                value={targetRole}
                onChange={(e) => setTargetRole(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-bold text-fitDarkText focus:outline-none focus:border-fitPurple"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-fitSubText">Weekly Availability:</span>
                <span className="text-fitPurple">{weeklyHours} Hours / Week</span>
              </div>
              <input
                type="range"
                min={2}
                max={30}
                value={weeklyHours}
                onChange={(e) => setWeeklyHours(Number(e.target.value))}
                className="w-full accent-fitPurple bg-slate-200 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-fitSubText">Target Timeline Deadline:</span>
                <span className="text-fitPurple">{timeframeWeeks} Weeks</span>
              </div>
              <input
                type="range"
                min={4}
                max={24}
                value={timeframeWeeks}
                onChange={(e) => setTimeframeWeeks(Number(e.target.value))}
                className="w-full accent-fitPurple bg-slate-200 h-2 rounded-lg cursor-pointer"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-fitDarkText">Resource Budget Preference</label>
              <div className="grid grid-cols-3 gap-2">
                {(['free', 'paid', 'any'] as BudgetPreference[]).map((b) => (
                  <button
                    key={b}
                    onClick={() => setBudget(b)}
                    className={`py-2.5 text-xs font-bold rounded-xl capitalize transition-all ${
                      budget === b
                        ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                        : 'bg-slate-100 text-fitSubText hover:bg-slate-200'
                    }`}
                  >
                    {b === 'free' ? '$0 Free Only' : b === 'paid' ? 'Paid / Bootcamps' : 'Any Budget'}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel: Goal Contract Card */}
        <div className="lg:col-span-6 space-y-6 bg-white p-6 sm:p-8 rounded-3xl border border-purple-200 fit-card-shadow relative overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-fitPurple" />
              <h3 className="font-display font-extrabold text-lg text-fitDarkText">Live "Goal Contract"</h3>
            </div>
            <span className="px-3 py-1 text-xs font-bold bg-emerald-100 text-emerald-700 rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Validated
            </span>
          </div>

          <div className="space-y-4 text-xs">
            <div className="grid grid-cols-2 gap-3 p-4 bg-purple-50/60 rounded-2xl border border-purple-100">
              <div>
                <span className="text-fitSubText block text-[10px] uppercase font-bold">Target Role</span>
                <span className="font-bold text-fitDarkText text-sm">{compiled.targetRole}</span>
              </div>
              <div>
                <span className="text-fitSubText block text-[10px] uppercase font-bold">Estimated Effort</span>
                <span className="font-bold text-fitPurple text-sm">
                  {compiled.timeframeWeeks * compiled.weeklyHours} Total Hours ({compiled.weeklyHours} hrs/wk)
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-extrabold text-fitSubText uppercase tracking-wider text-[10px] block">
                Target Skills Required ({compiled.targetSkills.length})
              </span>
              <div className="flex flex-wrap gap-2">
                {compiled.targetSkills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-indigo-50 text-fitPurple border border-indigo-100 rounded-xl text-xs font-bold"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <span className="font-extrabold text-fitSubText uppercase tracking-wider text-[10px] block">
                Prerequisites to Verify
              </span>
              <div className="flex flex-wrap gap-2">
                {compiled.prerequisiteSkills.map((pre, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-slate-100 text-fitDarkText rounded-xl text-xs font-semibold"
                  >
                    {pre}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2 p-4 bg-amber-50 border border-amber-200 rounded-2xl text-amber-800">
              <span className="font-bold uppercase tracking-wider text-[10px] flex items-center gap-1.5 text-amber-700">
                <ShieldAlert className="w-4 h-4" />
                Detected Constraints & Risks
              </span>
              <ul className="space-y-1 pl-4 list-disc text-[11px] font-medium">
                {compiled.riskFlags.map((risk, idx) => (
                  <li key={idx}>{risk}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-2">
            <button
              onClick={() => onApproveGoalContract(compiled)}
              className="w-full flex items-center justify-center gap-2 py-4 px-4 rounded-2xl font-extrabold text-sm text-white bg-fitPurple hover:bg-fitPurpleDark fit-purple-glow transition-all"
            >
              <span>Approve Goal Contract & Proceed to Diagnostic</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-[11px] text-center text-fitSubText font-medium">
              Rule: EduLearn never generates a roadmap before you approve the interpreted contract.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
