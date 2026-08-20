import React, { useState } from 'react';
import {
  Frown,
  X,
  Zap,
  Scissors,
  Calendar,
  GitCommit
} from 'lucide-react';
import type { RoadmapVersion, ReplanLog } from '../types';
import { adaptRoadmap } from '../engine/planner';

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
  if (!isOpen) return null;

  const [selectedMode, setSelectedMode] = useState<'catch_up' | 'reduce_scope' | 'move_deadline'>('reduce_scope');
  const [reasonText, setReasonText] = useState('Need pace adjustment for busy week');

  const previewReplan = adaptRoadmap(currentVersion, selectedMode, reasonText);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      {/* Floating Centered White Modal (Matches Image 3 exact UI layout) */}
      <div className="relative w-full max-w-md bg-white p-8 rounded-4xl border border-slate-100 shadow-2xl space-y-6 animate-popIn text-center">

        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 transition-all"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Large Soft Purple Circle with Sad Emoji Face (Exact match to Image 3) */}
        <div className="w-24 h-24 mx-auto rounded-full bg-fitLavender border-4 border-purple-100 flex items-center justify-center text-fitPurple shadow-md">
          <Frown className="w-14 h-14 stroke-[1.8]" />
        </div>

        {/* Question Heading (Matches Image 3) */}
        <div className="space-y-2">
          <h3 className="font-display font-extrabold text-2xl text-fitDarkText leading-tight">
            Are you sure you want to quit this process?
          </h3>
          <p className="text-xs text-fitSubText font-medium">
            Choose a recovery strategy below. We adjust your timeline while protecting your Capstone milestone.
          </p>
        </div>

        {/* Strategy Choice */}
        <div className="grid grid-cols-3 gap-2 text-left">
          <button
            onClick={() => setSelectedMode('catch_up')}
            className={`p-3 rounded-2xl border transition-all space-y-1 ${
              selectedMode === 'catch_up'
                ? 'bg-purple-50 border-fitPurple text-fitPurple font-bold shadow-sm'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
            }`}
          >
            <Zap className="w-4 h-4 text-fitPurple" />
            <div className="text-[11px] font-bold">1. Catch Up</div>
          </button>

          <button
            onClick={() => setSelectedMode('reduce_scope')}
            className={`p-3 rounded-2xl border transition-all space-y-1 ${
              selectedMode === 'reduce_scope'
                ? 'bg-purple-50 border-fitPurple text-fitPurple font-bold shadow-sm'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
            }`}
          >
            <Scissors className="w-4 h-4 text-fitPurple" />
            <div className="text-[11px] font-bold">2. Scope</div>
          </button>

          <button
            onClick={() => setSelectedMode('move_deadline')}
            className={`p-3 rounded-2xl border transition-all space-y-1 ${
              selectedMode === 'move_deadline'
                ? 'bg-purple-50 border-fitPurple text-fitPurple font-bold shadow-sm'
                : 'bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100'
            }`}
          >
            <Calendar className="w-4 h-4 text-fitPurple" />
            <div className="text-[11px] font-bold">3. Extend</div>
          </button>
        </div>

        {/* Adaptation Reason Input */}
        <div className="text-left space-y-1">
          <label className="text-[11px] font-bold text-fitSubText">Reason for adaptation</label>
          <input
            type="text"
            value={reasonText}
            onChange={(e) => setReasonText(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-medium text-fitDarkText focus:outline-none focus:border-fitPurple"
          />
        </div>

        {/* Replan Version Diff Box */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200/80 text-xs space-y-1.5 text-left">
          <div className="flex items-center justify-between font-bold text-fitDarkText">
            <span className="flex items-center gap-1.5 text-fitPurple">
              <GitCommit className="w-4 h-4" /> Replan Version v{currentVersion.version} → v{previewReplan.updatedVersion.version}
            </span>
            <span className="text-[10px] text-fitSubText">Impact: {previewReplan.replanLog.timeImpactWeeks} Wks</span>
          </div>
          <p className="text-[11px] text-fitSubText font-medium">
            New total timeline: <strong className="text-fitDarkText">{previewReplan.updatedVersion.totalWeeks} Weeks</strong>
          </p>
        </div>

        {/* Main Solid Periwinkle Button (Matches Image 3 "Quit" button style) */}
        <div className="space-y-3 pt-1">
          <button
            onClick={() => {
              onAcceptReplan(previewReplan.updatedVersion, previewReplan.replanLog);
              onClose();
            }}
            className="w-full py-4 rounded-2xl font-extrabold text-sm text-white bg-fitPurple hover:bg-fitPurpleDark fit-purple-glow transition-all"
          >
            Quit / Confirm Replan
          </button>

          {/* Secondary Text Link (Matches Image 3 "Continue" text link style) */}
          <button
            onClick={onClose}
            className="w-full py-2 font-bold text-xs text-fitSubText hover:text-fitDarkText transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};
