import React, { useState } from 'react';
import {
  X,
  UserCheck,
  Mail,
  GraduationCap,
  Sparkles,
  ArrowRight,
  BookOpen,
  Calendar,
  Building
} from 'lucide-react';
import type { LearnerProfile } from '../types';
import confetti from 'canvas-confetti';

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
  if (!isOpen) return null;

  const [mode, setMode] = useState<'signup' | 'login'>('signup');

  // Sign up state
  const [name, setName] = useState(currentUserProfile?.name || '');
  const [age, setAge] = useState<number | ''>(currentUserProfile?.age || 20);
  const [email, setEmail] = useState(currentUserProfile?.email || '');
  const [college, setCollege] = useState(currentUserProfile?.college || '');
  const [educationLevel, setEducationLevel] = useState(currentUserProfile?.educationLevel || 'B.Tech / Undergraduate');
  const [targetRole, setTargetRole] = useState(currentUserProfile?.role || 'Software Engineer (OOPs & Systems)');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const newProfile: LearnerProfile = {
      id: currentUserProfile?.id || `usr-${Date.now()}`,
      name: name.trim(),
      age: Number(age) || 20,
      email: email.trim(),
      college: college.trim() || 'University Scholar',
      educationLevel: educationLevel || 'Undergraduate',
      role: targetRole || 'Software Engineer',
      weeklyHours: currentUserProfile?.weeklyHours || 8,
      targetTimelineWeeks: currentUserProfile?.targetTimelineWeeks || 12,
      budgetPreference: currentUserProfile?.budgetPreference || 'free',
      preferredFormat: currentUserProfile?.preferredFormat || 'interactive',
      language: 'English',
      avatarEmoji: '👨‍💻',
      createdAt: currentUserProfile?.createdAt || new Date().toISOString().split('T')[0]
    };

    // Save to localStorage for database persistence across reloads & deployment
    try {
      localStorage.setItem('edulearn_user_profile', JSON.stringify(newProfile));
    } catch (err) {
      console.warn('LocalStorage save failed:', err);
    }

    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 }
    });

    onSaveProfile(newProfile);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white p-6 sm:p-8 rounded-4xl border border-slate-100 shadow-2xl space-y-6 text-fitDarkText">

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-fitPurple text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              EduLearn Student Account & Profile
            </div>
            <h3 className="font-display font-extrabold text-2xl text-fitDarkText">
              {mode === 'signup' ? 'Create Your Learner Profile' : 'Sign In to Your Account'}
            </h3>
            <p className="text-xs text-fitSubText font-medium">
              Enter your details so your personalized learning path, past progress, and passport credentials persist across sessions.
            </p>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 text-slate-400 hover:text-slate-700 transition-all shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1 text-left">
            <label className="text-xs font-bold text-fitDarkText flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-fitPurple" /> Full Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Ananya Sharma"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium text-fitDarkText focus:outline-none focus:border-fitPurple"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1 text-left">
              <label className="text-xs font-bold text-fitDarkText flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-fitPurple" /> Age
              </label>
              <input
                type="number"
                min={10}
                max={99}
                required
                placeholder="21"
                value={age}
                onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium text-fitDarkText focus:outline-none focus:border-fitPurple"
              />
            </div>

            <div className="space-y-1 text-left">
              <label className="text-xs font-bold text-fitDarkText flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-fitPurple" /> Email Address
              </label>
              <input
                type="email"
                required
                placeholder="ananya@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium text-fitDarkText focus:outline-none focus:border-fitPurple"
              />
            </div>
          </div>

          <div className="space-y-1 text-left">
            <label className="text-xs font-bold text-fitDarkText flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-fitPurple" /> College / University / School Name
            </label>
            <input
              type="text"
              required
              placeholder="e.g. IIT Delhi / Delhi University / Stanford"
              value={college}
              onChange={(e) => setCollege(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium text-fitDarkText focus:outline-none focus:border-fitPurple"
            />
          </div>

          <div className="space-y-1 text-left">
            <label className="text-xs font-bold text-fitDarkText flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 text-fitPurple" /> Education Level / Degree
            </label>
            <select
              value={educationLevel}
              onChange={(e) => setEducationLevel(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium text-fitDarkText focus:outline-none focus:border-fitPurple cursor-pointer"
            >
              <option value="High School Senior">High School Senior</option>
              <option value="B.Tech Computer Science">B.Tech Computer Science</option>
              <option value="B.Sc / Undergraduate">B.Sc / Undergraduate</option>
              <option value="Master Degree / Postgraduate">Master Degree / Postgraduate</option>
              <option value="Working Professional Upskilling">Working Professional Upskilling</option>
            </select>
          </div>

          <div className="space-y-1 text-left">
            <label className="text-xs font-bold text-fitDarkText flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5 text-fitPurple" /> Target Career Track
            </label>
            <input
              type="text"
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-xs font-medium text-fitDarkText focus:outline-none focus:border-fitPurple"
            />
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className="w-full py-4 rounded-2xl font-extrabold text-sm text-white bg-fitPurple hover:bg-fitPurpleDark fit-purple-glow transition-all flex items-center justify-center gap-2"
            >
              <span>Save & Personalize My Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>

        <div className="text-center pt-2 border-t border-slate-100">
          <button
            onClick={() => setMode(mode === 'signup' ? 'login' : 'signup')}
            className="text-xs font-bold text-fitPurple hover:underline"
          >
            {mode === 'signup' ? 'Already have a profile? Sign In' : 'Need a new profile? Sign Up'}
          </button>
        </div>
      </div>
    </div>
  );
};
