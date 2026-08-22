import React from 'react';
import {
  GitCommit,
  CheckCircle2,
  Lock,
  PlayCircle,
  Zap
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
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
        <div>
          <div className="flex items-center gap-2">
            <GitCommit className="w-5 h-5 text-fitPurple dark:text-indigo-400" />
            <h3 className="font-display font-extrabold text-base sm:text-lg text-fitDarkText dark:text-white">
              Skill Dependency DAG Graph
            </h3>
          </div>
          <p className="text-xs text-fitSubText dark:text-slate-400 font-medium mt-0.5">
            Topologically sorted skill DAG guaranteeing zero prerequisite violations.
          </p>
        </div>

        <span className="sm:hidden px-2.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 text-fitPurple dark:text-purple-300 text-[10px] font-bold">
          Swipe sideways ↔️
        </span>
      </div>

      {/* Horizontal Node Flow with Touch Scroll Bar */}
      <div className="overflow-x-auto no-scrollbar pb-3 pt-1">
        <div className="flex items-center gap-4 sm:gap-6 min-w-[560px] sm:min-w-0 justify-between px-2">
          {skills.map((skill, index) => {
            const isSelected = selectedSkillId === skill.id;
            const isMastered = skill.status === 'mastered';
            const isActive = skill.status === 'active';
            const isReady = skill.status === 'ready';

            let nodeBg = 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-400';
            let statusBadge = 'bg-slate-200 text-slate-600';
            let icon = <Lock className="w-4 h-4 sm:w-5 sm:h-5 text-slate-400" />;

            if (isMastered) {
              nodeBg = 'bg-emerald-500 border-emerald-400 text-white shadow-lg shadow-emerald-500/20';
              statusBadge = 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 font-bold';
              icon = <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-white" />;
            } else if (isActive) {
              nodeBg = 'bg-fitPurple border-fitPurple text-white shadow-lg shadow-fitPurple/30 animate-pulse';
              statusBadge = 'bg-purple-100 dark:bg-purple-950/80 text-fitPurple dark:text-purple-300 font-bold';
              icon = <PlayCircle className="w-5 h-5 sm:w-6 sm:h-6 text-white" />;
            } else if (isReady) {
              nodeBg = 'bg-amber-100 dark:bg-amber-950/60 border-amber-400 text-amber-700 dark:text-amber-300';
              statusBadge = 'bg-amber-50 text-amber-700 font-bold';
              icon = <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600 fill-amber-500" />;
            }

            return (
              <div key={skill.id} className="relative group flex flex-col items-center shrink-0">
                {/* Connecting Line */}
                {index < skills.length - 1 && (
                  <div className="absolute left-1/2 top-6 sm:top-7 w-full h-[3px] bg-slate-200 dark:bg-slate-800 pointer-events-none -z-0" />
                )}

                {/* Skill Node Circle */}
                <button
                  onClick={() => onSelectSkillNode && onSelectSkillNode(skill.id)}
                  className={`relative z-10 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center border-2 transition-all transform hover:scale-110 cursor-pointer ${nodeBg} ${
                    isSelected ? 'ring-4 ring-fitPurple/30 scale-110' : ''
                  }`}
                >
                  {icon}
                </button>

                {/* Node Title */}
                <div className="mt-2 sm:mt-3 text-center max-w-[100px] sm:max-w-[110px]">
                  <span className="text-[11px] sm:text-xs font-extrabold text-fitDarkText dark:text-white block truncate" title={skill.name}>
                    {skill.name}
                  </span>
                  <span className={`text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full inline-block mt-0.5 capitalize ${statusBadge}`}>
                    {skill.status}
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
