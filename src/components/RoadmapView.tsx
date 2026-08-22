import React, { useState } from 'react';
import {
  CheckCircle2,
  Sparkles,
  Plus,
  AlertTriangle
} from 'lucide-react';
import type { RoadmapStep, RoadmapVersion, SkillNode } from '../types';
import { SkillDagGraph } from './SkillDagGraph';
import type { ShowcaseDomain } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

interface RoadmapViewProps {
  roadmapVersion: RoadmapVersion;
  showcase?: ShowcaseDomain;
  skills: SkillNode[];
  searchQuery?: string;
  onOpenStepModal?: (step: RoadmapStep) => void;
  onSelectStep?: (step: RoadmapStep) => void;
  onMarkStepCompleted?: (stepId: string) => void;
  onSkipStep?: (stepId: string) => void;
  onOpenSimulator?: () => void;
  onOpenRecovery?: () => void;
  onPlayCourse?: (courseId: string) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  roadmapVersion,
  showcase: _showcase,
  skills,
  searchQuery = '',
  onOpenStepModal,
  onSelectStep,
  onMarkStepCompleted,
  onSkipStep: _onSkipStep,
  onOpenSimulator,
  onOpenRecovery,
  onPlayCourse: _onPlayCourse
}) => {
  const { language, t } = useLanguage();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'in_progress' | 'completed' | 'upcoming'>('all');

  const steps = roadmapVersion.steps;
  const filteredSteps = steps.filter(s => {
    if (selectedFilter !== 'all' && s.status !== selectedFilter) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return s.title.toLowerCase().includes(q) || s.primaryResource.title.toLowerCase().includes(q);
    }
    return true;
  });

  const completedSteps = steps.filter(s => s.status === 'completed').length;
  const progressPct = Math.round((completedSteps / (steps.length || 1)) * 100);

  const handleStepClick = (step: RoadmapStep) => {
    if (onOpenStepModal) onOpenStepModal(step);
    else if (onSelectStep) onSelectStep(step);
  };

  return (
    <div className="space-y-6 sm:space-y-8 pb-20 pt-1 sm:pt-2">

      {/* Top Periwinkle Banner */}
      <div className="bg-fitPurple dark:bg-gradient-to-r dark:from-indigo-700 dark:to-purple-800 rounded-3xl p-5 sm:p-8 text-white fit-purple-glow flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2.5 sm:space-y-3 max-w-lg w-full sm:w-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-[11px] sm:text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t('roadmap.title', 'Adaptive Skill Roadmap')} • {t('roadmap.versionBadge', 'Version')} {roadmapVersion.version}.0</span>
          </div>
          <h2 className="font-display font-extrabold text-xl sm:text-3xl">
            {language === 'hi' ? 'अनुकूली शिक्षा पथ और रोडमैप' : language === 'mr' ? 'अडॅप्टिव्ह शिक्षण मार्ग आणि रोडमॅप' : 'Adaptive Skill Roadmap & DAG'}
          </h2>
          <p className="text-xs text-white/90 leading-relaxed font-medium">
            {t('roadmap.subtitle', 'Your personalized sequence of learning modules, video resources, and practical projects.')} ({roadmapVersion.weeklyHours} {t('common.hrsWeek', 'hrs/week')} • {roadmapVersion.totalWeeks} {t('common.weeks', 'weeks')}).
          </p>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {onOpenSimulator && (
              <button
                onClick={onOpenSimulator}
                className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs text-fitDarkText bg-white hover:bg-slate-50 shadow-md transition-all cursor-pointer"
              >
                <Plus className="w-4 h-4 text-fitPurple" />
                <span>Simulate Pace</span>
              </button>
            )}

            {onOpenRecovery && (
              <button
                onClick={onOpenRecovery}
                className="flex items-center gap-2 px-4 py-2 rounded-full font-bold text-xs text-amber-900 bg-amber-300 hover:bg-amber-200 shadow-md transition-all cursor-pointer"
              >
                <AlertTriangle className="w-4 h-4 text-amber-900" />
                <span>{t('common.recovery', 'Recovery Mode')}</span>
              </button>
            )}
          </div>
        </div>

        {/* Circular Progress Meter */}
        <div className="relative w-28 h-28 sm:w-32 sm:h-32 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
            <path
              className="text-white/20"
              strokeWidth="3.5"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
            <path
              className="text-white"
              strokeDasharray={`${progressPct || 0}, 100`}
              strokeWidth="3.5"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-white">
            <span className="font-extrabold text-xl sm:text-2xl leading-none">{progressPct}%</span>
            <span className="text-[9px] sm:text-[10px] font-bold opacity-80 uppercase mt-0.5">Mastered</span>
          </div>
        </div>
      </div>

      {/* Skill DAG Interactive Graph Visualization */}
      <section className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow">
        <SkillDagGraph skills={skills} />
      </section>

      {/* Steps List Header and Filters */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800 pb-3 sm:pb-4">
          <h3 className="font-display font-extrabold text-lg sm:text-xl text-fitDarkText dark:text-white">
            {language === 'hi' ? 'रोडमैप मॉड्यूल और वीडियो पाठ' : language === 'mr' ? 'रोडमॅप मॉड्यूल्स आणि व्हिडिओ धडे' : 'Roadmap Modules & Video Lessons'}
          </h3>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
            {(['all', 'in_progress', 'completed', 'upcoming'] as const).map(f => (
              <button
                key={f}
                onClick={() => setSelectedFilter(f)}
                className={`px-3 py-1.5 rounded-xl text-[11px] sm:text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedFilter === f
                    ? 'bg-fitPurple text-white shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white'
                }`}
              >
                {f === 'all' && t('roadmap.allSteps', 'All Steps')}
                {f === 'in_progress' && t('roadmap.inProgress', 'In Progress')}
                {f === 'completed' && t('roadmap.completed', 'Completed')}
                {f === 'upcoming' && t('roadmap.upcoming', 'Upcoming')}
              </button>
            ))}
          </div>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {filteredSteps.map((step) => {
            const isDone = step.status === 'completed';
            const isInProgress = step.status === 'in_progress';
            const isSkipped = step.status === 'skipped';

            return (
              <div
                key={step.id}
                className={`p-5 sm:p-6 rounded-3xl border transition-all flex flex-col justify-between space-y-4 bg-white dark:bg-slate-900 fit-card-hover ${
                  isDone
                    ? 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/20'
                    : isInProgress
                    ? 'border-fitPurple/80 dark:border-purple-600 shadow-md shadow-purple-500/10'
                    : isSkipped
                    ? 'border-slate-200 dark:border-slate-800 opacity-60'
                    : 'border-slate-200/80 dark:border-slate-800'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] sm:text-xs font-extrabold px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-fitPurple dark:text-purple-300">
                      Phase {step.phase}: {step.phaseName}
                    </span>

                    <span
                      className={`text-[10px] sm:text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        isDone
                          ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                          : isInProgress
                          ? 'bg-purple-100 dark:bg-purple-950/60 text-fitPurple dark:text-purple-300 animate-pulse'
                          : isSkipped
                          ? 'bg-slate-200 dark:bg-slate-700 text-slate-500'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                      }`}
                    >
                      {isDone && t('roadmap.completed', 'Completed')}
                      {isInProgress && t('roadmap.inProgress', 'In Progress')}
                      {isSkipped && t('roadmap.skipped', 'Skipped')}
                      {!isDone && !isInProgress && !isSkipped && t('roadmap.upcoming', 'Upcoming')}
                    </span>
                  </div>

                  <h4 className="font-display font-extrabold text-base sm:text-lg text-fitDarkText dark:text-white leading-snug">
                    {step.title}
                  </h4>

                  <p className="text-xs text-fitSubText dark:text-slate-400 font-medium line-clamp-2">
                    {step.whyThis}
                  </p>

                  <div className="flex items-center gap-3 text-xs font-bold text-slate-500 dark:text-slate-400 pt-1">
                    <span>🎬 {step.primaryResource.provider}</span>
                    <span>• {step.primaryResource.durationHours} hrs</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => handleStepClick(step)}
                    className="text-xs font-extrabold text-fitPurple dark:text-indigo-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>{t('roadmap.viewDetails', 'View Lesson Details')}</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {!isDone && onMarkStepCompleted && (
                      <button
                        onClick={() => onMarkStepCompleted(step.id)}
                        className="px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-xs font-bold shadow-sm transition-all cursor-pointer"
                      >
                        {t('roadmap.markCompleted', 'Mark Completed')}
                      </button>
                    )}
                    {isDone && (
                      <span className="flex items-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-4 h-4" /> Done
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
