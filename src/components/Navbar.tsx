import React from 'react';
import {
  Search,
  Sparkles,
  CheckCircle2,
  Sliders,
  Award,
  AlertTriangle,
  Home,
  BookOpen,
  GraduationCap,
  UserCheck,
  Sun,
  Moon
} from 'lucide-react';
import type { ShowcaseDomain } from '../data/mockData';
import type { LearnerProfile } from '../types';

interface NavbarProps {
  activeTab: 'landing' | 'compiler' | 'diagnostic' | 'roadmap' | 'simulator' | 'passport';
  setActiveTab: (tab: 'landing' | 'compiler' | 'diagnostic' | 'roadmap' | 'simulator' | 'passport') => void;
  selectedDomain: ShowcaseDomain;
  onSelectDomain: (domainId: string) => void;
  showcases: ShowcaseDomain[];
  onOpenRecovery: () => void;
  onToggleAICoach: () => void;
  version: number;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  userProfile: LearnerProfile | null;
  onOpenAuth: () => void;
  theme: 'light' | 'dark';
  setTheme: (t: 'light' | 'dark') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedDomain,
  onSelectDomain,
  showcases,
  onOpenRecovery,
  onToggleAICoach,
  version,
  searchQuery,
  setSearchQuery,
  userProfile,
  onOpenAuth,
  theme,
  setTheme
}) => {
  const userName = userProfile?.name || 'Jerome';
  const collegeName = userProfile?.college || 'University Scholar';

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-40 w-full bg-[#f4f6fa]/95 dark:bg-[#0f172a]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-4 sm:px-8 py-3.5 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">

          {/* Top Left Greeting */}
          <div className="flex items-center justify-between gap-4">
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-3 text-left group cursor-pointer"
              title="Click to Edit Profile or Sign Up"
            >
              <div className="w-11 h-11 rounded-2xl bg-fitPurple text-white flex items-center justify-center font-extrabold text-lg shadow-md shadow-fitPurple/30 group-hover:scale-105 transition-transform">
                {userProfile?.avatarEmoji || '👨‍💻'}
              </div>
              <div>
                <h1 className="font-display font-extrabold text-lg sm:text-xl text-fitDarkText dark:text-white leading-tight group-hover:text-fitPurple transition-colors">
                  Good Day, <span className="text-fitPurple font-bold">{userName}</span> 👋
                </h1>
                <div className="flex items-center gap-2 text-xs text-fitSubText dark:text-slate-400 font-medium">
                  <span className="truncate max-w-[150px] font-bold text-slate-600 dark:text-slate-300">{collegeName}</span>
                  <span>• v{version}.0 Active Track</span>
                </div>
              </div>
            </button>

            <div className="lg:hidden flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-slate-200 dark:bg-slate-800 text-fitDarkText dark:text-white"
                title="Toggle Dark / Light Theme"
              >
                {theme === 'light' ? <Moon className="w-4 h-4 text-purple-600" /> : <Sun className="w-4 h-4 text-amber-400" />}
              </button>

              <button
                onClick={onOpenAuth}
                className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-fitPurple dark:text-purple-300 font-bold text-xs"
              >
                <UserCheck className="w-4 h-4" />
              </button>
              <select
                value={selectedDomain.id}
                onChange={(e) => onSelectDomain(e.target.value)}
                className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-fitDarkText dark:text-white font-semibold text-xs rounded-xl px-3 py-2 focus:outline-none shadow-sm"
              >
                {showcases.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="flex-1 max-w-md relative">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-fitPurple absolute left-4 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses, skills, videos, topics..."
                className="w-full bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 rounded-2xl pl-11 pr-4 py-2.5 text-xs text-fitDarkText dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-fitPurple focus:ring-2 focus:ring-fitPurple/20 shadow-sm transition-all"
              />
            </div>
          </div>

          {/* Top Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-fitDarkText dark:text-white hover:border-fitPurple transition-all shadow-sm"
              title="Switch Light / Dark Theme"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-4 h-4 text-purple-600" />
                  <span>Dark Mode</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>Light Mode</span>
                </>
              )}
            </button>

            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-fitDarkText dark:text-white hover:border-fitPurple transition-all shadow-sm"
            >
              <UserCheck className="w-4 h-4 text-fitPurple" />
              <span>{userProfile ? 'Profile' : 'Sign Up'}</span>
            </button>

            <div className="flex items-center gap-2 bg-white dark:bg-slate-800 px-3.5 py-2 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm text-xs">
              <span className="text-fitSubText dark:text-slate-400 font-medium flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-fitPurple" /> Track:
              </span>
              <select
                value={selectedDomain.id}
                onChange={(e) => onSelectDomain(e.target.value)}
                className="bg-transparent text-fitDarkText dark:text-white font-bold focus:outline-none cursor-pointer"
              >
                {showcases.map((s) => (
                  <option key={s.id} value={s.id} className="dark:bg-slate-800">
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={onOpenRecovery}
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-all shadow-sm"
              title="Falling behind or need schedule replanning?"
            >
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>Recovery</span>
            </button>

            {/* eGuru AI Bot Trigger */}
            <button
              onClick={onToggleAICoach}
              className="flex items-center gap-2 px-4 py-2 rounded-2xl text-xs font-bold bg-fitPurple text-white hover:bg-fitPurpleDark transition-all fit-purple-glow"
            >
              <img src="/eguru_avatar.png" alt="eGuru AI" className="w-5 h-5 object-contain" />
              <span>Ask eGuru</span>
            </button>
          </div>
        </div>

        {/* Header Navigation Tabs */}
        <div className="max-w-7xl mx-auto mt-3 pt-2.5 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between overflow-x-auto no-scrollbar gap-2">
          <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-800/80 p-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm">
            <button
              onClick={() => setActiveTab('landing')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'landing'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              Home Overview
            </button>

            <button
              onClick={() => setActiveTab('roadmap')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'roadmap'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              Courses & Curriculum
            </button>

            <button
              onClick={() => setActiveTab('compiler')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'compiler'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Goal Compiler
            </button>

            <button
              onClick={() => setActiveTab('diagnostic')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'diagnostic'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              Skill Check
            </button>

            <button
              onClick={() => setActiveTab('simulator')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'simulator'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 text-amber-500" />
              Path Simulator
            </button>

            <button
              onClick={() => setActiveTab('passport')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                activeTab === 'passport'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-purple-500" />
              Knowledge Passport
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-fitSubText dark:text-slate-400">
            <span>Goal: <strong className="text-fitDarkText dark:text-white">{selectedDomain.defaultGoal.targetRole}</strong></span>
          </div>
        </div>
      </header>

      {/* Floating Bottom Navigation Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border border-slate-200/80 dark:border-slate-700 px-6 py-2.5 rounded-full shadow-2xl flex items-center gap-5 sm:gap-8">
        <button
          onClick={() => setActiveTab('landing')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'landing' ? 'text-fitPurple font-bold scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Home className="w-5 h-5" />
          <span className="text-[11px]">Home</span>
        </button>

        <button
          onClick={() => setActiveTab('roadmap')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'roadmap' ? 'text-fitPurple font-bold scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-5 h-5" />
          <span className="text-[11px]">Courses</span>
        </button>

        <button
          onClick={() => setActiveTab('compiler')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'compiler' ? 'text-fitPurple font-bold scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-5 h-5 text-fitPurple" />
          <span className="text-[11px]">Goal Compiler</span>
        </button>

        <button
          onClick={() => setActiveTab('passport')}
          className={`flex flex-col items-center gap-1 transition-all ${
            activeTab === 'passport' ? 'text-fitPurple font-bold scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Award className="w-5 h-5" />
          <span className="text-[11px]">Passport</span>
        </button>

        <button
          onClick={toggleTheme}
          className="flex flex-col items-center gap-1 text-slate-400 hover:text-fitPurple transition-all"
          title="Toggle Dark / Light Theme"
        >
          {theme === 'light' ? <Moon className="w-5 h-5 text-purple-600" /> : <Sun className="w-5 h-5 text-amber-400" />}
          <span className="text-[11px]">{theme === 'light' ? 'Dark' : 'Light'}</span>
        </button>
      </div>
    </>
  );
};
