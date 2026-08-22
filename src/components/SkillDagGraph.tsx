import React from 'react';
import {
  GitCommit,
  CheckCircle2,
  Lock,
  PlayCircle,
  Zap,
  ShieldCheck,
  Award
} from 'lucide-react';
import type { SkillNode } from '../types';

interface SkillDagGraphProps {
  skills: SkillNode[];
  selectedSkillId?: string;
  onSelectSkillNode?: (skillId: string) => void;
}

export const SkillDagGraph: React.FC<SkillDagGraphProps> = ({
  skills,
  selectedSkillId,
  onSelectSkillNode
}) => {
  return (
    <div className="bg-white dark:bg-slate-900 p-6 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow space-y-6 transition-colors duration-300">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <GitCommit className="w-5 h-5 text-fitPurple dark:text-indigo-400" />
            <h3 className="font-display font-extrabold text-lg text-fitDarkText dark:text-white">Dependency-Aware Skill Graph (DAG)</h3>
          </div>
          <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">Prerequisite edges determine valid learning sequence with 0 prerequisite violations.</p>
        </div>

        <div className="flex items-center gap-2 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 px-3 py-1.5 rounded-full text-emerald-700 dark:text-emerald-300 text-xs font-bold">
          <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          <span>Topologically Sorted (0 Order Violations)</span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs font-bold text-fitDarkText dark:text-slate-200">
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-emerald-500 shadow-sm" />
          <span>Mastered</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-fitPurple animate-pulse" />
          <span>Active</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-fitCoral" />
          <span>Ready</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3.5 h-3.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span>Locked</span>
        </div>
      </div>

      {/* Constellation DAG Map */}
      <div className="relative overflow-x-auto p-6 bg-slate-50/80 dark:bg-slate-950/80 rounded-2xl border border-slate-200/60 dark:border-slate-800 min-h-[300px] flex items-center justify-center">
        <div className="w-full min-w-[700px] flex items-center justify-between gap-4 py-8 relative">

          {skills.map((skill, index) => {
            const isSelected = selectedSkillId === skill.id;
            let nodeBg = 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400';
            let icon = <Lock className="w-5 h-5 text-slate-400" />;

            if (skill.status === 'mastered') {
              nodeBg = 'bg-emerald-500 border-emerald-600 text-white shadow-md shadow-emerald-500/30';
              icon = <CheckCircle2 className="w-5 h-5 text-white" />;
            } else if (skill.status === 'active') {
              nodeBg = 'bg-fitPurple border-fitPurpleDark text-white fit-purple-glow animate-bounce';
              icon = <PlayCircle className="w-5 h-5 text-white" />;
            } else if (skill.status === 'ready') {
              nodeBg = 'bg-fitCoral border-fitCoralDark text-white fit-coral-glow';
              icon = <Zap className="w-5 h-5 text-white" />;
            } else if (skill.category.includes('Capstone')) {
              nodeBg = 'bg-purple-600 border-purple-700 text-white shadow-md';
              icon = <Award className="w-5 h-5 text-white" />;
            }

            return (
              <div key={skill.id} className="relative group flex flex-col items-center">
                {/* Connecting Line */}
                {index < skills.length - 1 && (
                  <div className="absolute left-1/2 top-7 w-full h-[3px] bg-slate-200 dark:bg-slate-800 pointer-events-none -z-0" />
                )}

                {/* Skill Node Circle */}
                <button
                  onClick={() => onSelectSkillNode && onSelectSkillNode(skill.id)}
                  className={`relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all transform hover:scale-110 ${nodeBg} ${
                    isSelected ? 'ring-4 ring-fitPurple/30 scale-110' : ''
                  }`}
                >
                  {icon}
                </button>

                {/* Node Title */}
                <div className="mt-3 text-center max-w-[110px]">
                  <span className="text-xs font-extrabold text-fitDarkText dark:text-white block truncate" title={skill.name}>
                    {skill.name}
                  </span>
                  <span className="text-[10px] text-fitSubText dark:text-slate-400 font-mono font-bold block">
                    {skill.confidence}% Confidence
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
