import React from 'react';
import {
  X,
  CheckCircle2,
  ExternalLink,
  Award,
  Star
} from 'lucide-react';
import type { RoadmapStep, Resource } from '../types';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';

interface StepDetailModalProps {
  step: RoadmapStep | null;
  onClose: () => void;
  onMarkStepCompleted: (stepId: string) => void;
  onSkipStep: (stepId: string) => void;
  onReplaceResource?: (stepId: string, newResource: Resource) => void;
}

export const StepDetailModal: React.FC<StepDetailModalProps> = ({
  step,
  onClose,
  onMarkStepCompleted,
  onSkipStep,
  onReplaceResource: _onReplaceResource
}) => {
  const { language, t } = useLanguage();
  if (!step) return null;

  const activeResource = step.primaryResource;

  const handleComplete = () => {
    try {
      confetti({
        particleCount: 90,
        spread: 75,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.warn('Confetti error:', e);
    }
    onMarkStepCompleted(step.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-[94%] sm:w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl space-y-5 sm:space-y-6 text-fitDarkText dark:text-white">

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3 sm:pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-3 py-0.5 sm:py-1 text-[10px] font-bold uppercase tracking-wider bg-purple-100 dark:bg-purple-950/60 text-fitPurple dark:text-purple-300 rounded-full">
                {step.phaseName}
              </span>
              <span className="text-xs text-fitSubText dark:text-slate-400 font-bold">Step #{step.order}</span>
            </div>
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-fitDarkText dark:text-white">{step.title}</h3>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-all cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content Sections */}
        <div className="space-y-5 text-xs sm:text-sm">
          {/* Section 1: Why Learn This */}
          <div className="space-y-1.5">
            <h4 className="font-extrabold uppercase tracking-wider text-[11px] text-fitSubText dark:text-slate-400">
              {t('stepDetail.whyThis', 'Why Learn This Skill?')}
            </h4>
            <p className="text-fitDarkText dark:text-slate-200 font-medium leading-relaxed bg-purple-50/50 dark:bg-purple-950/30 p-3.5 sm:p-4 rounded-2xl border border-purple-100/80 dark:border-purple-900/40">
              {step.whyThis}
            </p>
          </div>

          {/* Section 2: What You Will Accomplish */}
          <div className="space-y-1.5">
            <h4 className="font-extrabold uppercase tracking-wider text-[11px] text-fitSubText dark:text-slate-400">
              {t('stepDetail.whatYouWillDo', 'What You Will Accomplish')}
            </h4>
            <p className="text-fitDarkText dark:text-slate-200 font-medium leading-relaxed bg-slate-50 dark:bg-slate-800 p-3.5 sm:p-4 rounded-2xl border border-slate-200/80 dark:border-slate-700">
              {step.whatYouWillDo}
            </p>
          </div>

          {/* Section 3: Proof of Mastery */}
          <div className="space-y-1.5">
            <h4 className="font-extrabold uppercase tracking-wider text-[11px] text-fitSubText dark:text-slate-400 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-emerald-500 shrink-0" />
              {t('stepDetail.proofMastery', 'Proof of Mastery Task')}
            </h4>
            <p className="text-emerald-900 dark:text-emerald-200 font-medium leading-relaxed bg-emerald-50 dark:bg-emerald-950/40 p-3.5 sm:p-4 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/50">
              {step.whatProvesMastery}
            </p>
          </div>

          {/* Section 4: Primary Learning Resource */}
          <div className="space-y-2.5">
            <h4 className="font-extrabold uppercase tracking-wider text-[11px] text-fitSubText dark:text-slate-400">
              {t('stepDetail.primaryResource', 'Primary Learning Resource')}
            </h4>
            <div className="p-3.5 sm:p-4 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 space-y-3 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <h5 className="font-bold text-sm text-fitDarkText dark:text-white">{activeResource.title}</h5>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500 dark:text-slate-400 font-medium">
                    <span>Provider: {activeResource.provider}</span>
                    <span>• {activeResource.durationHours} hrs</span>
                    <span className="flex items-center gap-1 text-amber-500 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-400" /> {activeResource.qualityScore}
                    </span>
                  </div>
                </div>

                <a
                  href={activeResource.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-fitPurple text-white text-xs font-bold hover:bg-fitPurpleDark transition-all w-full sm:w-auto shrink-0"
                >
                  <span>{t('stepDetail.watchNow', 'Watch & Practice Now')}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-2.5 sm:gap-4">
          <button
            onClick={() => {
              onSkipStep(step.id);
              onClose();
            }}
            className="w-full sm:w-auto px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 text-xs font-bold transition-all cursor-pointer"
          >
            {language === 'hi' ? 'यह चरण छोड़ें' : language === 'mr' ? 'हा टप्पा वगळा' : 'Skip Step'}
          </button>

          <button
            onClick={handleComplete}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-xs shadow-lg shadow-emerald-500/25 transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{t('roadmap.markCompleted', 'Mark Completed')}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
