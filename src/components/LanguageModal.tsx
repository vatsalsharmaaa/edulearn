import React from 'react';
import { Globe, Check, Sparkles, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS, type LanguageCode } from '../i18n/translations';

export const LanguageModal: React.FC = () => {
  const { language, setLanguage, isLanguageModalOpen, closeLanguageModal, t } = useLanguage();

  if (!isLanguageModalOpen) return null;

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
  };

  const handleConfirm = () => {
    closeLanguageModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-[94%] sm:w-full max-w-xl max-h-[85vh] sm:max-h-[90vh] bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-y-auto transform transition-all duration-300 scale-100">

        {/* Top Decorative Gradient Header */}
        <div className="bg-gradient-to-r from-fitPurple via-purple-600 to-indigo-600 p-5 sm:p-6 text-white text-center relative">
          <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-3 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-lg border border-white/30">
            <Globe className="w-7 h-7 sm:w-9 sm:h-9 text-white animate-spin-slow" />
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span>{t('langModal.badge', 'Multilingual Platform Support')}</span>
          </div>

          <h2 className="font-display text-xl sm:text-3xl font-extrabold leading-tight">
            {t('langModal.title', 'Select Your Comfortable Language')}
          </h2>

          <p className="mt-1.5 text-xs sm:text-sm text-purple-100 max-w-md mx-auto font-medium">
            {t('langModal.subtitle', 'Choose your preferred language for personalized navigation, lessons, and eGuru assistance.')}
          </p>
        </div>

        {/* Language Cards Body */}
        <div className="p-4 sm:p-8 space-y-4">
          <div className="grid grid-cols-1 gap-2.5 sm:gap-3">
            {LANGUAGE_OPTIONS.map((opt) => {
              const isSelected = language === opt.code;
              return (
                <button
                  key={opt.code}
                  onClick={() => handleSelectLanguage(opt.code)}
                  className={`group relative flex items-center justify-between p-3.5 sm:p-4 rounded-2xl border-2 transition-all text-left cursor-pointer ${
                    isSelected
                      ? 'border-fitPurple bg-purple-50/80 dark:bg-purple-950/40 shadow-lg shadow-purple-500/10'
                      : 'border-slate-200 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700 bg-slate-50/50 dark:bg-slate-800/40'
                  }`}
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <div className="text-2xl sm:text-4xl select-none group-hover:scale-110 transition-transform">
                      {opt.flag}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-base sm:text-lg text-fitDarkText dark:text-white">
                          {opt.nativeLabel}
                        </span>
                        <span className="text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-md bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                          {opt.label}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs text-fitSubText dark:text-slate-400 mt-0.5">
                        {opt.subtitle}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center border-2 transition-all shrink-0 ${
                      isSelected
                        ? 'bg-fitPurple border-fitPurple text-white shadow-md'
                        : 'border-slate-300 dark:border-slate-700 text-transparent group-hover:border-fitPurple'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[3]" />
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action Footer Button */}
          <div className="pt-3 flex flex-col items-center gap-2.5">
            <button
              onClick={handleConfirm}
              className="w-full py-3 sm:py-3.5 px-4 sm:px-6 rounded-2xl bg-gradient-to-r from-fitPurple to-purple-700 text-white font-extrabold text-xs sm:text-base hover:from-purple-700 hover:to-indigo-700 shadow-xl shadow-purple-500/25 transition-all flex items-center justify-center gap-2 group cursor-pointer"
            >
              <span>{t('langModal.confirm', 'Continue in Selected Language')}</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
            </button>

            <p className="text-[10px] sm:text-[11px] text-center text-slate-400 dark:text-slate-500">
              * You can change your language preferences at any time from the top navigation bar.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
