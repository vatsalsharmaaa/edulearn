import React, { useState } from 'react';
import {
  Award,
  CheckCircle2,
  Play,
  ChevronDown,
  ChevronUp,
  Sparkles,
  BookOpen,
  Plus
} from 'lucide-react';
import type { RoadmapStep, RoadmapVersion, SkillNode } from '../types';
import { SkillDagGraph } from './SkillDagGraph';
import type { ShowcaseDomain } from '../data/mockData';

interface RoadmapViewProps {
  roadmapVersion: RoadmapVersion;
  showcase: ShowcaseDomain;
  skills: SkillNode[];
  onSelectStep: (step: RoadmapStep) => void;
  onOpenSimulator: () => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  roadmapVersion,
  showcase,
  skills,
  onSelectStep,
  onOpenSimulator
}) => {
  const [expandedMilestone, setExpandedMilestone] = useState<string | null>(showcase.milestones[0]?.id || null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const steps = roadmapVersion.steps;
  const completedSteps = steps.filter(s => s.status === 'completed').length;
  const progressPct = Math.round((completedSteps / steps.length) * 100);

  const categories = ['All', 'Software OOPs', 'Data Structures', 'UI/UX Design', 'Full-Stack', 'Data Analytics', 'Business'];

  return (
    <div className="space-y-8 pb-20 pt-2">

      {/* Top Periwinkle Banner */}
      <div className="bg-fitPurple dark:bg-gradient-to-r dark:from-indigo-700 dark:to-purple-800 rounded-3xl p-6 sm:p-8 text-white fit-purple-glow flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-3 max-w-lg">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            Active Learning Track • Version {roadmapVersion.version}.0
          </div>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl">
            {showcase.name}
          </h2>
          <p className="text-xs text-white/90 leading-relaxed font-medium">
            Personalized learning plan set with {roadmapVersion.weeklyHours} hours/week commitment ({roadmapVersion.totalWeeks} Weeks total timeline).
          </p>

          <div className="pt-2">
            <button
              onClick={onOpenSimulator}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs text-fitDarkText bg-white hover:bg-slate-50 shadow-md transition-all"
            >
              <Plus className="w-4 h-4 text-fitPurple" />
              <span>Simulate Pace & Pace Adjuster</span>
            </button>
          </div>
        </div>

        {/* Circular Progress Meter */}
        <div className="relative w-32 h-32 flex items-center justify-center shrink-0">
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
              strokeDasharray={`${progressPct || 45}, 100`}
              strokeWidth="3.5"
              strokeLinecap="round"
              stroke="currentColor"
              fill="none"
              d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-white">
            <span className="font-display font-extrabold text-2xl">{progressPct}%</span>
            <span className="text-[10px] font-medium opacity-90">Mastered</span>
          </div>
        </div>
      </div>

      {/* Categories Horizontal Carousel */}
      <section className="space-y-3">
        <h3 className="font-display font-extrabold text-lg text-fitDarkText dark:text-white">Learning Tracks & Categories</h3>

        <div className="flex items-center gap-4 overflow-x-auto no-scrollbar py-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl shrink-0 transition-all font-bold text-xs ${
                selectedCategory === cat
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30 scale-105'
                  : 'bg-white dark:bg-slate-900 text-fitDarkText dark:text-slate-200 border border-slate-200/80 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs ${
                selectedCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800 text-fitPurple dark:text-purple-300'
              }`}>
                <BookOpen className="w-3.5 h-3.5" />
              </div>
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Capstone Preview Banner */}
      <div className="bg-gradient-to-r from-purple-50 via-indigo-50 to-purple-50 dark:from-slate-900 dark:via-indigo-950/40 dark:to-slate-900 p-6 rounded-3xl border border-purple-200/80 dark:border-indigo-900/60 flex flex-col md:flex-row items-center justify-between gap-4 fit-card-shadow">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-2xl bg-fitPurple text-white flex items-center justify-center shrink-0 font-bold shadow-md">
            <Award className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-fitPurple dark:text-indigo-400">
              Day-1 Capstone Portfolio Goal
            </span>
            <h4 className="font-display font-bold text-lg text-fitDarkText dark:text-white">{showcase.capstoneTitle}</h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed">{showcase.capstoneDescription}</p>
          </div>
        </div>
      </div>

      {/* Skill DAG Graph */}
      <SkillDagGraph
        skills={skills}
        onSelectSkillNode={(skillId) => {
          const stepMatch = steps.find(s => s.skillId === skillId);
          if (stepMatch) onSelectStep(stepMatch);
        }}
      />

      {/* Milestone Step Accordions */}
      <div className="space-y-4">
        <h3 className="font-display font-extrabold text-xl text-fitDarkText dark:text-white">Curriculum & Step Details</h3>

        {showcase.milestones.map((milestone) => {
          const isExpanded = expandedMilestone === milestone.id;
          const milestoneSteps = steps.filter(s => s.milestoneId === milestone.id);

          return (
            <div key={milestone.id} className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow overflow-hidden">
              <button
                onClick={() => setExpandedMilestone(isExpanded ? null : milestone.id)}
                className="w-full p-5 text-left bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/80 transition-all flex items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-extrabold text-xs ${
                    milestone.isCapstone
                      ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300'
                      : 'bg-indigo-100 dark:bg-indigo-950/60 text-fitPurple dark:text-indigo-300'
                  }`}>
                    P{milestone.phase}
                  </div>
                  <div>
                    <h4 className="font-bold text-base text-fitDarkText dark:text-white">{milestone.title}</h4>
                    <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">{milestone.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-xs text-fitSubText dark:text-slate-400 font-bold">
                    {milestoneSteps.length} Steps
                  </span>
                  {isExpanded ? <ChevronUp className="w-5 h-5 text-slate-400" /> : <ChevronDown className="w-5 h-5 text-slate-400" />}
                </div>
              </button>

              {isExpanded && (
                <div className="p-5 space-y-4 bg-slate-50/50 dark:bg-slate-950/50">
                  {milestoneSteps.map((step) => {
                    let statusBadge = (
                      <span className="px-3 py-1 text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-full">
                        Upcoming
                      </span>
                    );

                    if (step.status === 'completed') {
                      statusBadge = (
                        <span className="px-3 py-1 text-xs font-bold bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Completed
                        </span>
                      );
                    } else if (step.status === 'in_progress') {
                      statusBadge = (
                        <span className="px-3 py-1 text-xs font-bold bg-indigo-100 dark:bg-indigo-950/60 text-fitPurple dark:text-indigo-300 rounded-full flex items-center gap-1">
                          <Play className="w-3 h-3 fill-fitPurple dark:fill-indigo-300" /> Active Next Step
                        </span>
                      );
                    }

                    return (
                      <div
                        key={step.id}
                        onClick={() => onSelectStep(step)}
                        className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                          <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-full bg-slate-100 dark:bg-slate-800 text-fitDarkText dark:text-white flex items-center justify-center text-xs font-extrabold">
                              {step.order}
                            </span>
                            <h5 className="font-bold text-base text-fitDarkText dark:text-white hover:text-fitPurple dark:hover:text-indigo-400 transition-colors">
                              {step.title}
                            </h5>
                          </div>
                          <div className="flex items-center gap-3">
                            {statusBadge}
                            <span className="text-xs text-fitSubText dark:text-slate-400 font-bold">
                              {step.primaryResource.durationHours} hrs
                            </span>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200/60 dark:border-slate-800">
                          <div>
                            <span className="font-bold text-fitPurple dark:text-indigo-400 block text-[10px] uppercase">Why this step?</span>
                            <p className="text-fitDarkText dark:text-slate-300 font-medium">{step.whyThis}</p>
                          </div>
                          <div>
                            <span className="font-bold text-emerald-600 dark:text-emerald-400 block text-[10px] uppercase">What proves mastery?</span>
                            <p className="text-fitDarkText dark:text-slate-300 font-medium">{step.whatProvesMastery}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
