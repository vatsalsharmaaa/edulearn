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
  Moon,
  Globe,
  Trophy
} from 'lucide-react';
import type { ShowcaseDomain } from '../data/mockData';
import type { LearnerProfile } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { LANGUAGE_OPTIONS } from '../i18n/translations';

interface NavbarProps {
  activeTab: 'landing' | 'compiler' | 'diagnostic' | 'roadmap' | 'simulator' | 'passport' | 'sunday-arena';
  setActiveTab: (tab: 'landing' | 'compiler' | 'diagnostic' | 'roadmap' | 'simulator' | 'passport' | 'sunday-arena') => void;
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
  const { language, openLanguageModal, t } = useLanguage();
  const userName = userProfile?.name || 'Jerome';
  const collegeName = userProfile?.college || 'University Scholar';

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const currentLangObj = LANGUAGE_OPTIONS.find(l => l.code === language) || LANGUAGE_OPTIONS[0];

  return (
    <>
      {/* Top Header */}
      <header className="sticky top-0 z-40 w-full bg-[#f4f6fa]/95 dark:bg-[#0f172a]/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800 px-3 sm:px-8 py-3 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4">

          {/* Top Row: User Greeting & Mobile Controls */}
          <div className="flex items-center justify-between gap-2 sm:gap-4 w-full md:w-auto">
            <button
              onClick={onOpenAuth}
              className="flex items-center gap-2.5 text-left group cursor-pointer max-w-[70%] sm:max-w-none"
              title="Click to Edit Profile or Sign Up"
            >
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-fitPurple text-white flex items-center justify-center font-extrabold text-base sm:text-lg shadow-md shadow-fitPurple/30 group-hover:scale-105 transition-transform shrink-0">
                {userProfile?.avatarEmoji || '👨‍💻'}
              </div>
              <div className="truncate">
                <h1 className="font-display font-extrabold text-sm sm:text-xl text-fitDarkText dark:text-white leading-tight group-hover:text-fitPurple transition-colors truncate">
                  {t('common.welcome', 'Good Day')}, <span className="text-fitPurple font-bold">{userName}</span> 👋
                </h1>
                <div className="flex items-center gap-1.5 text-[11px] sm:text-xs text-fitSubText dark:text-slate-400 font-medium truncate">
                  <span className="truncate max-w-[120px] sm:max-w-[160px] font-bold text-slate-600 dark:text-slate-300">{collegeName}</span>
                  <span className="shrink-0">• v{version}.0</span>
                </div>
              </div>
            </button>

            {/* Mobile Actions Bar (< 1024px) */}
            <div className="lg:hidden flex items-center gap-1.5 shrink-0">
              <button
                onClick={openLanguageModal}
                className="flex items-center gap-1 px-2 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-fitDarkText dark:text-white text-xs font-bold shadow-sm"
                title={t('common.selectLanguage', 'Select Language')}
              >
                <span className="text-sm leading-none">{currentLangObj.flag}</span>
                <span className="hidden xs:inline text-[11px]">{currentLangObj.nativeLabel}</span>
              </button>

              <button
                onClick={toggleTheme}
                className="p-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-fitDarkText dark:text-white shadow-sm"
                title="Toggle Dark / Light Theme"
              >
                {theme === 'light' ? <Moon className="w-4 h-4 text-purple-600" /> : <Sun className="w-4 h-4 text-amber-400" />}
              </button>

              <button
                onClick={onOpenAuth}
                className="p-2 rounded-xl bg-purple-100 dark:bg-purple-900/40 text-fitPurple dark:text-purple-300 font-bold text-xs"
                title="Profile Settings"
              >
                <UserCheck className="w-4 h-4" />
              </button>

              <button
                onClick={onToggleAICoach}
                className="p-2 rounded-xl bg-fitPurple text-white shadow-md cursor-pointer"
                title="Ask eGuru AI"
              >
                <img src="/eguru_avatar.png" alt="eGuru" className="w-4 h-4 object-contain" />
              </button>
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="w-full md:flex-1 md:max-w-md relative">
            <div className="relative flex items-center">
              <Search className="w-4 h-4 text-fitPurple absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('common.searchPlaceholder', 'Search courses, skills, videos, topics...')}
                className="w-full bg-white dark:bg-slate-800/90 border border-slate-200/80 dark:border-slate-700 rounded-2xl pl-10 pr-4 py-2 text-xs text-fitDarkText dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:border-fitPurple focus:ring-2 focus:ring-fitPurple/20 shadow-sm transition-all"
              />
            </div>
          </div>

          {/* Top Actions (Desktop >= 1024px) */}
          <div className="hidden lg:flex items-center gap-2.5">
            {/* Language Selector Button */}
            <button
              onClick={openLanguageModal}
              className="flex items-center gap-2 px-3 py-2 rounded-2xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-fitDarkText dark:text-white hover:border-fitPurple transition-all shadow-sm group cursor-pointer"
              title={t('common.selectLanguage', 'Select Language')}
            >
              <Globe className="w-4 h-4 text-fitPurple group-hover:rotate-12 transition-transform" />
              <span className="text-base leading-none">{currentLangObj.flag}</span>
              <span>{currentLangObj.nativeLabel}</span>
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="flex items-center gap-2 px-3 py-2 rounded-2xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-fitDarkText dark:text-white hover:border-fitPurple transition-all shadow-sm cursor-pointer"
              title="Switch Light / Dark Theme"
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-4 h-4 text-purple-600" />
                  <span>{t('common.darkMode', 'Dark Mode')}</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span>{t('common.lightMode', 'Light Mode')}</span>
                </>
              )}
            </button>

            <button
              onClick={onOpenAuth}
              className="flex items-center gap-1.5 px-3 py-2 rounded-2xl text-xs font-bold bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 text-fitDarkText dark:text-white hover:border-fitPurple transition-all shadow-sm cursor-pointer"
            >
              <UserCheck className="w-4 h-4 text-fitPurple" />
              <span>{userProfile ? t('common.profile', 'Profile') : t('common.signUp', 'Sign Up')}</span>
            </button>

            <div className="flex items-center gap-1.5 bg-white dark:bg-slate-800 px-3 py-2 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm text-xs">
              <span className="text-fitSubText dark:text-slate-400 font-medium flex items-center gap-1">
                <GraduationCap className="w-3.5 h-3.5 text-fitPurple" /> {t('common.track', 'Track')}:
              </span>
              <select
                value={selectedDomain.id}
                onChange={(e) => onSelectDomain(e.target.value)}
                className="bg-transparent text-fitDarkText dark:text-white font-bold focus:outline-none cursor-pointer text-xs"
              >
                {showcases.map((s) => (
                  <option key={s.id} value={s.id} className="dark:bg-slate-800">
                    {language === 'hi' ? (s.id === 'oops-track' ? 'सॉफ्टवेयर ऊप्स' : 'यूआई/यूएक्स डिज़ाइन')
                    : language === 'mr' ? (s.id === 'oops-track' ? 'सॉफ्टवेअर ओओपीएस' : 'यूआय/यूएक्स डिझाइन')
                    : s.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={onOpenRecovery}
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-semibold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/30 hover:bg-amber-500/20 transition-all shadow-sm cursor-pointer"
              title="Falling behind or need schedule replanning?"
            >
              <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              <span>{t('common.recovery', 'Recovery')}</span>
            </button>

            {/* eGuru AI Bot Trigger */}
            <button
              onClick={onToggleAICoach}
              className="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold bg-fitPurple text-white hover:bg-fitPurpleDark transition-all fit-purple-glow cursor-pointer"
            >
              <img src="/eguru_avatar.png" alt="eGuru AI" className="w-5 h-5 object-contain" />
              <span>{t('common.askEguru', 'Ask eGuru')}</span>
            </button>
          </div>
        </div>

        {/* Header Navigation Tabs */}
        <div className="max-w-7xl mx-auto mt-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between overflow-x-auto no-scrollbar gap-2">
          <div className="flex items-center gap-1.5 bg-white/80 dark:bg-slate-800/80 p-1 sm:p-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-700 shadow-sm shrink-0">
            <button
              onClick={() => setActiveTab('landing')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'landing'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              <span>{t('nav.home', 'Home')}</span>
            </button>

            <button
              onClick={() => setActiveTab('roadmap')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'roadmap'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t('nav.roadmap', 'Adaptive Roadmap')}</span>
            </button>

            <button
              onClick={() => setActiveTab('compiler')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'compiler'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t('nav.compiler', 'Goal Compiler')}</span>
            </button>

            <button
              onClick={() => setActiveTab('diagnostic')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'diagnostic'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              <span>{t('nav.diagnostic', 'Skill Diagnostic')}</span>
            </button>

            <button
              onClick={() => setActiveTab('simulator')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'simulator'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 text-amber-500" />
              <span>{t('nav.simulator', 'Path Simulator')}</span>
            </button>

            <button
              onClick={() => setActiveTab('passport')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'passport'
                  ? 'bg-fitPurple text-white shadow-md shadow-fitPurple/30'
                  : 'text-fitSubText dark:text-slate-400 hover:text-fitDarkText dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              <Award className="w-3.5 h-3.5 text-purple-500" />
              <span>{t('nav.passport', 'Knowledge Passport')}</span>
            </button>

            <button
              onClick={() => setActiveTab('sunday-arena')}
              className={`flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === 'sunday-arena'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
                  : 'text-amber-600 dark:text-amber-400 hover:bg-amber-50 dark:hover:bg-amber-950/40'
              }`}
            >
              <Trophy className="w-3.5 h-3.5 text-amber-500 fill-amber-400" />
              <span>🏆 {t('nav.sundayArena', 'Sunday Arena')}</span>
            </button>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-xs font-semibold text-fitSubText dark:text-slate-400 shrink-0">
            <span>Goal: <strong className="text-fitDarkText dark:text-white">{selectedDomain.defaultGoal.targetRole}</strong></span>
          </div>
        </div>
      </header>

      {/* Floating Bottom Navigation Bar (Optimized for all Phone Screens: 360px - 430px) */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 bg-white/95 dark:bg-slate-900/95 backdrop-blur-lg border border-slate-200/80 dark:border-slate-700 px-3 sm:px-6 py-2 rounded-full shadow-2xl flex items-center justify-around gap-2 sm:gap-6 max-w-[95%] sm:max-w-none overflow-x-auto no-scrollbar">
        <button
          onClick={() => setActiveTab('landing')}
          className={`flex flex-col items-center gap-0.5 min-w-[44px] transition-all cursor-pointer ${
            activeTab === 'landing' ? 'text-fitPurple font-bold scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Home className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-[9px] sm:text-[11px] leading-tight">{t('nav.home', 'Home')}</span>
        </button>

        <button
          onClick={() => setActiveTab('roadmap')}
          className={`flex flex-col items-center gap-0.5 min-w-[44px] transition-all cursor-pointer ${
            activeTab === 'roadmap' ? 'text-fitPurple font-bold scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <BookOpen className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-[9px] sm:text-[11px] leading-tight">{t('nav.roadmap', 'Roadmap')}</span>
        </button>

        <button
          onClick={() => setActiveTab('compiler')}
          className={`flex flex-col items-center gap-0.5 min-w-[44px] transition-all cursor-pointer ${
            activeTab === 'compiler' ? 'text-fitPurple font-bold scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-fitPurple" />
          <span className="text-[9px] sm:text-[11px] leading-tight">{t('nav.compiler', 'Compiler')}</span>
        </button>

        <button
          onClick={() => setActiveTab('passport')}
          className={`flex flex-col items-center gap-0.5 min-w-[44px] transition-all cursor-pointer ${
            activeTab === 'passport' ? 'text-fitPurple font-bold scale-105' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
          }`}
        >
          <Award className="w-4 h-4 sm:w-5 sm:h-5" />
          <span className="text-[9px] sm:text-[11px] leading-tight">{t('nav.passport', 'Passport')}</span>
        </button>

        <button
          onClick={() => setActiveTab('sunday-arena')}
          className={`flex flex-col items-center gap-0.5 min-w-[44px] transition-all cursor-pointer ${
            activeTab === 'sunday-arena' ? 'text-amber-500 font-bold scale-105' : 'text-slate-400 hover:text-amber-500'
          }`}
        >
          <Trophy className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
          <span className="text-[9px] sm:text-[11px] leading-tight">{t('nav.sundayArena', 'Sunday Arena')}</span>
        </button>

        <button
          onClick={openLanguageModal}
          className="flex flex-col items-center gap-0.5 min-w-[44px] text-slate-400 hover:text-fitPurple transition-all cursor-pointer"
          title={t('common.selectLanguage', 'Language')}
        >
          <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-fitPurple" />
          <span className="text-[9px] sm:text-[11px] leading-tight">{currentLangObj.nativeLabel}</span>
        </button>

        <button
          onClick={toggleTheme}
          className="flex flex-col items-center gap-0.5 min-w-[44px] text-slate-400 hover:text-fitPurple transition-all cursor-pointer"
          title="Toggle Dark / Light Theme"
        >
          {theme === 'light' ? <Moon className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" /> : <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />}
          <span className="text-[9px] sm:text-[11px] leading-tight">{theme === 'light' ? 'Dark' : 'Light'}</span>
        </button>
      </div>
    </>
  );
};
