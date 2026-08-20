import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  ExternalLink,
  Award,
  Star,
  BookOpen
} from 'lucide-react';
import type { RoadmapStep, Resource } from '../types';
import confetti from 'canvas-confetti';

interface StepDetailModalProps {
  step: RoadmapStep | null;
  onClose: () => void;
  onMarkStepCompleted: (stepId: string) => void;
  onSkipStep: (stepId: string) => void;
  onReplaceResource: (stepId: string, newResource: Resource) => void;
}

export const StepDetailModal: React.FC<StepDetailModalProps> = ({
  step,
  onClose,
  onMarkStepCompleted,
  onSkipStep,
  onReplaceResource
}) => {
  if (!step) return null;

  const [activeResource, setActiveResource] = useState<Resource>(step.primaryResource);

  const handleComplete = () => {
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 }
    });
    onMarkStepCompleted(step.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white p-6 sm:p-8 rounded-4xl border border-slate-100 shadow-2xl space-y-6 text-fitDarkText">

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-fitPurple rounded-full">
                {step.phaseName}
              </span>
              <span className="text-xs text-fitSubText font-bold">Step #{step.order}</span>
            </div>
            <h3 className="font-display font-extrabold text-2xl text-fitDarkText">{step.title}</h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Recommendation Nutrition Label */}
        <div className="p-5 rounded-3xl bg-fitSky border border-sky-200 space-y-3">
          <div className="flex items-center justify-between border-b border-sky-200/80 pb-2">
            <span className="font-display font-bold text-xs uppercase tracking-wider text-fitSkyText flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-fitSkyText" />
              Recommendation Nutrition Label
            </span>
            <span className="text-[10px] bg-white text-fitSkyText px-2.5 py-0.5 rounded-full font-bold shadow-sm">
              Match Score: 98.4%
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-fitSubText block text-[10px] font-medium">Provider</span>
              <span className="font-bold text-fitDarkText">{activeResource.provider}</span>
            </div>
            <div>
              <span className="text-fitSubText block text-[10px] font-medium">Effort</span>
              <span className="font-bold text-fitSkyText">{activeResource.durationHours} Hours</span>
            </div>
            <div>
              <span className="text-fitSubText block text-[10px] font-medium">Format & Cost</span>
              <span className="font-bold text-emerald-700 capitalize">
                {activeResource.type} ({activeResource.isFree ? '$0 Free' : 'Paid'})
              </span>
            </div>
            <div>
              <span className="text-fitSubText block text-[10px] font-medium">Quality Score</span>
              <span className="font-bold text-amber-600 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" /> {activeResource.qualityScore} / 5.0
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-sky-200/80 text-[11px]">
            <span className="px-2.5 py-0.5 bg-white text-slate-700 rounded-full font-mono font-bold shadow-sm">
              Freshness: {activeResource.freshness}
            </span>
            {activeResource.accessibility.map((tag, idx) => (
              <span key={idx} className="px-2.5 py-0.5 bg-white text-fitSkyText rounded-full font-bold shadow-sm">
                ✓ {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Explainable Path Rationale */}
        <div className="space-y-3">
          <h4 className="font-display font-bold text-sm text-fitDarkText uppercase tracking-wider">
            Explainable Path Rationale
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-xs font-bold text-fitPurple block">1. Why this recommendation?</span>
              <p className="text-xs text-fitDarkText font-medium leading-relaxed">{step.whyThis}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-xs font-bold text-emerald-600 block">2. Why now at this step?</span>
              <p className="text-xs text-fitDarkText font-medium leading-relaxed">{step.whyNow}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-xs font-bold text-amber-600 block">3. What will I be able to do?</span>
              <p className="text-xs text-fitDarkText font-medium leading-relaxed">{step.whatYouWillDo}</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-1">
              <span className="text-xs font-bold text-purple-600 block">4. What proves mastery?</span>
              <p className="text-xs text-fitDarkText font-medium leading-relaxed">{step.whatProvesMastery}</p>
            </div>
          </div>
        </div>

        {/* Capstone Connection */}
        <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 text-xs space-y-1">
          <span className="font-bold text-purple-700 flex items-center gap-1.5">
            <Award className="w-4 h-4" /> Capstone Connection
          </span>
          <p className="text-fitDarkText font-medium">{step.capstoneConnection}</p>
        </div>

        {/* Alternative Resource Switcher */}
        {step.alternativeResources.length > 0 && (
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="text-xs font-bold text-fitSubText block">Alternative Resources (One-Click Swap):</span>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setActiveResource(step.primaryResource)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeResource.id === step.primaryResource.id
                    ? 'bg-fitPurple text-white shadow-md'
                    : 'bg-slate-100 text-fitDarkText hover:bg-slate-200'
                }`}
              >
                Primary: {step.primaryResource.title}
              </button>
              {step.alternativeResources.map((alt) => (
                <button
                  key={alt.id}
                  onClick={() => {
                    setActiveResource(alt);
                    onReplaceResource(step.id, alt);
                  }}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    activeResource.id === alt.id
                      ? 'bg-fitPurple text-white shadow-md'
                      : 'bg-slate-100 text-fitDarkText hover:bg-slate-200'
                  }`}
                >
                  Alt: {alt.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <a
            href={activeResource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-3 rounded-2xl font-bold text-xs text-fitDarkText bg-slate-100 hover:bg-slate-200 transition-all"
          >
            <span>Open Resource</span>
            <ExternalLink className="w-4 h-4 text-fitPurple" />
          </a>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onSkipStep(step.id);
                onClose();
              }}
              className="px-4 py-3 rounded-2xl text-xs font-bold text-slate-500 hover:text-slate-800 bg-slate-100"
            >
              Skip Step
            </button>

            <button
              onClick={handleComplete}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs text-white bg-emerald-600 hover:bg-emerald-500 shadow-md shadow-emerald-600/30 transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Mark Step Completed</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
