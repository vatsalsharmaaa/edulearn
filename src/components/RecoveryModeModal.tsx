import React, { useState } from 'react';
import {
  Frown,
  X,
  Zap,
  Scissors,
  Calendar
} from 'lucide-react';
import type { RoadmapVersion, ReplanLog } from '../types';
import { adaptRoadmap } from '../engine/planner';
import { useLanguage } from '../context/LanguageContext';

interface RecoveryModeModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentVersion: RoadmapVersion;
  onAcceptReplan: (newVersion: RoadmapVersion, log: ReplanLog) => void;
}

export const RecoveryModeModal: React.FC<RecoveryModeModalProps> = ({
  isOpen,
  onClose,
  currentVersion,
  onAcceptReplan
}) => {
  const { t } = useLanguage();
  if (!isOpen) return null;

  const [selectedMode, setSelectedMode] = useState<'catch_up' | 'reduce_scope' | 'move_deadline'>('reduce_scope');
  const [reasonText] = useState('Need pace adjustment for busy week');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-md bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl space-y-6 animate-popIn text-center text-fitDarkText dark:text-white">

        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-all cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-24 h-24 mx-auto rounded-full bg-amber-50 dark:bg-amber-950/60 border-4 border-amber-200 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-md">
          <Frown className="w-14 h-14 stroke-[1.8]" />
        </div>

        <div className="space-y-2">
          <h3 className="font-display font-extrabold text-2xl text-fitDarkText dark:text-white leading-tight">
            {t('recovery.title', 'Schedule Recovery & Adaptive Replan')}
          </h3>
          <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">
            {t('recovery.subtitle', 'Falling behind or feeling overwhelmed? Let AI recalculate your roadmap to keep you stress-free.')}
          </p>
        </div>

        <div className="space-y-3 text-left">
          <label className="text-xs font-bold uppercase tracking-wider text-fitSubText dark:text-slate-400">
            {t('recovery.strategy', 'Select Replan Strategy')}
          </label>
          <div className="space-y-2">
            <button
              onClick={() => setSelectedMode('catch_up')}
              className={`w-full p-3 rounded-2xl border text-xs font-bold flex items-center gap-3 transition-all cursor-pointer ${
                selectedMode === 'catch_up'
                  ? 'border-fitPurple bg-purple-50 dark:bg-purple-950/40 text-fitPurple dark:text-purple-300'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Zap className="w-4 h-4 text-fitPurple" />
              <span>{t('recovery.compress', 'Compress Schedule (+3 hrs/week)')}</span>
            </button>

            <button
              onClick={() => setSelectedMode('move_deadline')}
              className={`w-full p-3 rounded-2xl border text-xs font-bold flex items-center gap-3 transition-all cursor-pointer ${
                selectedMode === 'move_deadline'
                  ? 'border-fitPurple bg-purple-50 dark:bg-purple-950/40 text-fitPurple dark:text-purple-300'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Calendar className="w-4 h-4 text-amber-500" />
              <span>{t('recovery.extend', 'Extend Timeframe (+2 Weeks)')}</span>
            </button>

            <button
              onClick={() => setSelectedMode('reduce_scope')}
              className={`w-full p-3 rounded-2xl border text-xs font-bold flex items-center gap-3 transition-all cursor-pointer ${
                selectedMode === 'reduce_scope'
                  ? 'border-fitPurple bg-purple-50 dark:bg-purple-950/40 text-fitPurple dark:text-purple-300'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Scissors className="w-4 h-4 text-emerald-500" />
              <span>{t('recovery.dropOptional', 'Drop Non-Core Electives')}</span>
            </button>
          </div>
        </div>

        <button
          onClick={() => {
            const { updatedVersion, replanLog } = adaptRoadmap(currentVersion, selectedMode, reasonText);
            onAcceptReplan(updatedVersion, replanLog);
            onClose();
          }}
          className="w-full py-3.5 px-6 rounded-2xl bg-fitPurple hover:bg-fitPurpleDark text-white font-extrabold text-xs shadow-lg shadow-purple-500/25 transition-all cursor-pointer"
        >
          {t('recovery.executeBtn', 'Execute Adaptive Replan')}
        </button>
      </div>
    </div>
  );
};
