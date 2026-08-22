import React, { useState } from 'react';
import {
  X,
  Trophy,
  CheckCircle2,
  Sparkles,
  Calendar,
  Clock,
  ArrowRight
} from 'lucide-react';
import type { SundayRegistration, LearnerProfile } from '../types';
import confetti from 'canvas-confetti';
import { useLanguage } from '../context/LanguageContext';

interface SundayRegisterModalProps {
  isOpen: boolean;
  onClose: () => void;
  userProfile: LearnerProfile | null;
  registration: SundayRegistration | null;
  onSaveRegistration: (reg: SundayRegistration) => void;
}

export const SundayRegisterModal: React.FC<SundayRegisterModalProps> = ({
  isOpen,
  onClose,
  userProfile,
  registration,
  onSaveRegistration
}) => {
  const { language, t } = useLanguage();
  if (!isOpen) return null;

  const [track, setTrack] = useState<string>(registration?.registeredTrack || 'software-oops');
  const [userName, setUserName] = useState<string>(registration?.userName || userProfile?.name || 'Jerome');
  const [collegeName, setCollegeName] = useState<string>(registration?.collegeName || userProfile?.college || 'University Scholar');

  const tracks = [
    {
      id: 'software-oops',
      title: language === 'hi' ? 'सॉफ्टवेयर इंजीनियरिंग और ऊप्स' : language === 'mr' ? 'सॉफ्टवेअर इंजिनिअरिंग आणि ओओपीएस' : 'Software Engineering & OOPs',
      description: 'SOLID Principles, Design Patterns, Python/Java Classes & Inheritance.',
      badge: 'Popular Track'
    },
    {
      id: 'dsa-track',
      title: language === 'hi' ? 'डेटा स्ट्रक्चर्स और एल्गोरिदम (DSA)' : language === 'mr' ? 'डेटा स्ट्रक्चर्स आणि अल्गोरिदम (DSA)' : 'Data Structures & Algorithms (DSA)',
      description: 'Arrays, Trees, Graphs, Dynamic Programming, Big-O Complexity.',
      badge: 'High Competition'
    },
    {
      id: 'uiux-track',
      title: language === 'hi' ? 'यूआई/यूएक्स और उत्पाद डिजाइन' : language === 'mr' ? 'यूआय/यूएक्स आणि प्रॉडक्ट डिझाइन' : 'UI/UX & Product Design',
      description: 'Figma Auto Layout, Design Tokens, User Journey Mapping, UX Research.',
      badge: 'Creative Track'
    }
  ];

  const handleConfirmRegistration = (e: React.FormEvent) => {
    e.preventDefault();
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.warn('Confetti error:', err);
    }

    const newReg: SundayRegistration = {
      isRegistered: true,
      registeredTrack: track,
      registeredAt: new Date().toISOString(),
      ticketId: `SUN-SPT-${Math.floor(100000 + Math.random() * 900000)}`,
      userName: userName.trim(),
      collegeName: collegeName.trim()
    };

    onSaveRegistration(newReg);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-[94%] sm:w-full max-w-lg max-h-[85vh] overflow-y-auto bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl space-y-5 sm:space-y-6 text-fitDarkText dark:text-white">

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 sm:pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold shrink-0">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-extrabold text-lg sm:text-xl">
                {t('sundayArena.registerBtn', 'Register for Sunday Challenge')}
              </h3>
              <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">
                Reserve your seat for the upcoming Sunday Contest (10:00 AM IST)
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

        {/* Schedule Info Box */}
        <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-2xl flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-300 font-bold">
            <Calendar className="w-4 h-4 shrink-0 text-amber-600 dark:text-amber-400" />
            <span>Next Sunday • 10:00 AM IST</span>
          </div>
          <div className="flex items-center gap-1 text-amber-700 dark:text-amber-300 font-bold">
            <Clock className="w-4 h-4 shrink-0" />
            <span>10 Mins Timed Quiz</span>
          </div>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleConfirmRegistration} className="space-y-4 text-xs">
          <div className="space-y-1.5">
            <label className="font-bold text-fitDarkText dark:text-slate-200">Learner Name</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 font-bold text-fitDarkText dark:text-white focus:outline-none focus:border-fitPurple"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="font-bold text-fitDarkText dark:text-slate-200">University / College</label>
            <input
              type="text"
              value={collegeName}
              onChange={(e) => setCollegeName(e.target.value)}
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3.5 py-2.5 font-bold text-fitDarkText dark:text-white focus:outline-none focus:border-fitPurple"
              required
            />
          </div>

          {/* Contest Track Choice */}
          <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <label className="font-extrabold uppercase tracking-wider text-[11px] text-fitSubText dark:text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-fitPurple dark:text-indigo-400" />
              <span>Select Sunday Contest Track</span>
            </label>

            <div className="space-y-2">
              {tracks.map((tItem) => {
                const isSelected = track === tItem.id;
                return (
                  <button
                    type="button"
                    key={tItem.id}
                    onClick={() => setTrack(tItem.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border-2 transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      isSelected
                        ? 'border-fitPurple bg-purple-50/80 dark:bg-purple-950/40 text-fitDarkText dark:text-white shadow-md'
                        : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 text-slate-600 dark:text-slate-300 hover:border-purple-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-fitDarkText dark:text-white">{tItem.title}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-900/60 text-fitPurple dark:text-purple-300">
                          {tItem.badge}
                        </span>
                      </div>
                      <p className="text-[11px] text-fitSubText dark:text-slate-400 mt-0.5 font-medium">
                        {tItem.description}
                      </p>
                    </div>

                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${isSelected ? 'bg-fitPurple border-fitPurple text-white' : 'border-slate-300'}`}>
                      {isSelected && <CheckCircle2 className="w-4 h-4" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-purple-600 to-fitPurple text-white font-extrabold text-xs sm:text-sm hover:from-amber-600 hover:to-purple-700 shadow-xl shadow-purple-500/25 transition-all cursor-pointer flex items-center justify-center gap-2 group"
            >
              <span>Confirm Seat Reservation & Get Ticket</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
