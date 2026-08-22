import React, { useState } from 'react';
import {
  X,
  UserCheck,
  ArrowRight,
  Globe
} from 'lucide-react';
import type { LearnerProfile } from '../types';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUserProfile: LearnerProfile | null;
  onSaveProfile: (profile: LearnerProfile) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  currentUserProfile,
  onSaveProfile
}) => {
  const { language, setLanguage, t } = useLanguage();
  if (!isOpen) return null;

  const [name, setName] = useState(currentUserProfile?.name || 'Jerome');
  const [email, setEmail] = useState(currentUserProfile?.email || 'jerome@edulearn.org');
  const [college, setCollege] = useState(currentUserProfile?.college || 'University Scholar');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch (e) {
      console.warn('Confetti error:', e);
    }

    const newProfile: LearnerProfile = {
      id: currentUserProfile?.id || `usr-${Date.now()}`,
      name: name.trim(),
      age: currentUserProfile?.age || 20,
      email: email.trim(),
      college: college.trim() || 'University Scholar',
      educationLevel: currentUserProfile?.educationLevel || 'Undergraduate',
      role: currentUserProfile?.role || 'Software Engineer',
      weeklyHours: currentUserProfile?.weeklyHours || 8,
      targetTimelineWeeks: currentUserProfile?.targetTimelineWeeks || 12,
      budgetPreference: currentUserProfile?.budgetPreference || 'free',
      preferredFormat: currentUserProfile?.preferredFormat || 'interactive',
      language: language,
      avatarEmoji: '👨‍💻',
      createdAt: currentUserProfile?.createdAt || new Date().toISOString().split('T')[0]
    };

    try {
      localStorage.setItem('edulearn_user_profile', JSON.stringify(newProfile));
    } catch (e) {
      console.warn('Error saving profile to localStorage:', e);
    }

    onSaveProfile(newProfile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/70 backdrop-blur-md animate-fadeIn">
      <div className="relative w-[94%] sm:w-full max-w-lg max-h-[85vh] overflow-y-auto bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl space-y-5 sm:space-y-6 text-fitDarkText dark:text-white">

        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 sm:pb-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-fitPurple dark:text-purple-300 flex items-center justify-center font-bold shrink-0">
              <UserCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-lg sm:text-xl">{t('auth.title', 'Learner Profile Settings')}</h3>
              <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">
                {t('auth.subtitle', 'Update your personal details, target career goal, and preferred learning language.')}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-white transition-all cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-fitDarkText dark:text-slate-200">{t('auth.nameLabel', 'Full Name')}</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 font-semibold text-fitDarkText dark:text-white focus:outline-none focus:border-fitPurple"
              required
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="font-bold text-fitDarkText dark:text-slate-200">{t('auth.emailLabel', 'Email Address')}</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 font-semibold text-fitDarkText dark:text-white focus:outline-none focus:border-fitPurple"
              />
            </div>
            <div className="space-y-1.5">
              <label className="font-bold text-fitDarkText dark:text-slate-200">{t('auth.collegeLabel', 'University / Institution')}</label>
              <input
                type="text"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 font-semibold text-fitDarkText dark:text-white focus:outline-none focus:border-fitPurple"
              />
            </div>
          </div>

          {/* Comfortable Language Selector */}
          <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="font-bold text-fitDarkText dark:text-slate-200 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-fitPurple dark:text-purple-400" />
              <span>{t('common.selectLanguage', 'Select Preferred Language')}</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  type="button"
                  key={opt.code}
                  onClick={() => setLanguage(opt.code)}
                  className={`py-2 px-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    language === opt.code
                      ? 'bg-fitPurple text-white border-fitPurple shadow-sm'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-fitDarkText dark:text-slate-300 hover:border-purple-300'
                  }`}
                >
                  <span>{opt.flag}</span>
                  <span>{opt.nativeLabel}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl bg-fitPurple hover:bg-fitPurpleDark text-white font-extrabold text-xs shadow-lg shadow-purple-500/25 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{t('auth.saveProfile', 'Save Profile & Update Preferences')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
