import React from 'react';
import {
  Sparkles,
  ArrowRight,
  ChevronRight,
  Play,
  BookOpen,
  Code,
  CheckCircle2,
  Clock,
  Award,
  GraduationCap,
  MessageSquare,
  UserCheck,
  Compass,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import type { ShowcaseDomain } from '../data/mockData';

interface LandingHeroProps {
  onStartCompiler: () => void;
  onExploreDemo: () => void;
  showcase: ShowcaseDomain;
  onPlayCourse?: (courseId: string) => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  onStartCompiler,
  onExploreDemo,
  showcase,
  onPlayCourse
}) => {
  return (
    <div className="space-y-10 pb-20 pt-2">

      {/* Hero Welcome Banner */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 fit-card-shadow flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden transition-colors duration-300">
        <div className="space-y-4 max-w-2xl z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800 text-fitPurple dark:text-indigo-300 text-xs font-bold">
            <Sparkles className="w-4 h-4 text-fitPurple dark:text-indigo-400" />
            <span>EduLearn Copilot • Explainable Adaptive Learning Engine</span>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl text-fitDarkText dark:text-white leading-tight">
            Tell us what you want to learn. <br />
            <span className="text-fitPurple dark:text-indigo-400">We find the shortest credible path for everyone.</span>
          </h1>

          <p className="text-xs sm:text-sm text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
            EduLearn parses your natural language learning goals into a dependency-aware skill DAG graph—explaining every step, respecting your weekly constraints, and dynamically adapting when your schedule changes.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              onClick={onStartCompiler}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs text-white bg-fitPurple hover:bg-fitPurpleDark fit-purple-glow transition-all"
            >
              <span>Compile Your Goal</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={onExploreDemo}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs text-fitDarkText dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all"
            >
              <span>View {showcase.name} Roadmap</span>
              <ChevronRight className="w-4 h-4 text-fitPurple dark:text-indigo-400" />
            </button>
          </div>
        </div>

        {/* Hero Decorative Card */}
        <div className="w-full md:w-72 bg-gradient-to-tr from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-indigo-950/40 p-6 rounded-3xl border border-indigo-100/80 dark:border-indigo-900/50 flex flex-col items-center justify-center text-center space-y-3 shrink-0">
          <div className="w-16 h-16 rounded-full bg-white dark:bg-slate-900 shadow-md flex items-center justify-center text-fitPurple dark:text-indigo-400 font-bold">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">{showcase.capstoneTitle.slice(0, 32)}...</h4>
            <span className="text-xs text-fitSubText dark:text-slate-400 font-medium">Day-1 Capstone Portfolio Goal</span>
          </div>
          <span className="px-3 py-1 bg-white dark:bg-slate-900 text-fitPurple dark:text-indigo-300 text-[11px] font-bold rounded-full shadow-sm border border-slate-100 dark:border-slate-800">
            0 Prerequisite Violations
          </span>
        </div>
      </section>

      {/* 6 Core Product Pillars Showcase Section (Highlighting all user requested points) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-fitPurple dark:text-indigo-400" />
              <h2 className="font-display font-extrabold text-xl text-fitDarkText dark:text-white">What We Built — Core Engine Architecture</h2>
            </div>
            <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">6 integrated intelligent modules powering the EduLearn adaptive learning experience.</p>
          </div>
          <span className="px-3 py-1 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-xs font-bold rounded-full">
            Production Ready
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Pillar 1 */}
          <div
            onClick={onStartCompiler}
            className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-fitPurple dark:text-indigo-400 flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">1. Conversational Goal Interface</h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              Learners state goals in natural language. EduLearn parses constraints, weekly hours, and risk flags automatically.
            </p>
          </div>

          {/* Pillar 2 */}
          <div
            onClick={onExploreDemo}
            className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-fitPurple dark:text-indigo-400 flex items-center justify-center font-bold">
              <UserCheck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">2. Learner Profiling Engine</h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              Captures college, experience level, completed courses, and target objectives with 100% localStorage persistence.
            </p>
          </div>

          {/* Pillar 3 */}
          <div
            onClick={() => onPlayCourse && onPlayCourse('python-oops')}
            className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">3. Recommendation Engine</h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              Suggests relevant interactive video courses, projects, and resources with Recommendation Nutrition Labels.
            </p>
          </div>

          {/* Pillar 4 */}
          <div
            onClick={onExploreDemo}
            className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Code className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">4. Learning Path Generator</h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              Topologically sorted skill DAG graph with 0 prerequisite violations, milestone phases, and Capstone projects.
            </p>
          </div>

          {/* Pillar 5 */}
          <div
            onClick={onStartCompiler}
            className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">5. eGuru AI Copilot</h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              ChatGPT-grade AI assistant explaining recommendations, SOLID principles, code snippets, and student queries.
            </p>
          </div>

          {/* Pillar 6 */}
          <div
            onClick={onExploreDemo}
            className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">6. Visual Progress Dashboard</h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              Visualizes skill radar charts, earned badges, completed milestones, and Knowledge Passport credentials.
            </p>
          </div>
        </div>
      </section>

      {/* Recent Learning Activity Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-extrabold text-xl text-fitDarkText dark:text-white">Recent Learning Activity</h2>
          <button onClick={onExploreDemo} className="text-xs font-bold text-fitPurple dark:text-indigo-400 hover:underline flex items-center gap-1">
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {/* Card 1: Coral Orange Daily Study Time */}
          <div
            onClick={onExploreDemo}
            className="bg-fitCoral dark:bg-gradient-to-br dark:from-rose-600 dark:to-orange-600 rounded-3xl p-6 text-white fit-coral-glow fit-card-hover cursor-pointer space-y-4 relative overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wide uppercase opacity-90">Daily Study Target</span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold">75% Achieved</span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-2xl">Daily Study Time</h3>
                <p className="text-xs opacity-90 font-medium">4.5 Hours • 12 Lessons Mastered</p>
              </div>

              <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-white/20"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-white"
                    strokeDasharray="75, 100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex items-center justify-center text-white">
                  <BookOpen className="w-7 h-7" />
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Periwinkle Purple Active Learning Track */}
          <div
            onClick={onExploreDemo}
            className="bg-fitPurple dark:bg-gradient-to-br dark:from-indigo-600 dark:to-purple-700 rounded-3xl p-6 text-white fit-purple-glow fit-card-hover cursor-pointer space-y-4 relative overflow-hidden"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold tracking-wide uppercase opacity-90">Active Skill Track</span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-white text-[10px] font-bold">60% Mastered</span>
            </div>

            <div className="flex items-center justify-between pt-2">
              <div className="space-y-1">
                <h3 className="font-display font-bold text-2xl">Learning Track</h3>
                <p className="text-xs opacity-90 font-medium">OOPs & Software Architecture</p>
              </div>

              <div className="relative w-20 h-20 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <path
                    className="text-white/20"
                    strokeWidth="3.5"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                  <path
                    className="text-white"
                    strokeDasharray="60, 100"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="none"
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                  />
                </svg>
                <div className="absolute flex items-center justify-center text-white">
                  <GraduationCap className="w-7 h-7" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Courses Carousel */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-extrabold text-xl text-fitDarkText dark:text-white">Popular Interactive Video Courses</h2>
          <button onClick={onExploreDemo} className="text-xs font-bold text-fitPurple dark:text-indigo-400 hover:underline flex items-center gap-1">
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Sky Blue Card 1 */}
          <div className="bg-fitSky dark:bg-slate-900 rounded-3xl p-6 border border-sky-100 dark:border-sky-900/40 flex flex-col justify-between space-y-4 relative overflow-hidden fit-card-hover min-h-[230px]">
            <div className="max-w-[55%] space-y-2 z-10">
              <h3 className="font-display font-extrabold text-xl text-fitDarkText dark:text-white leading-tight">
                Python OOPs & System Design
              </h3>
              <div className="flex items-center gap-3 text-xs font-bold text-fitSkyText dark:text-sky-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 2.5 hrs
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> 12 Modules
                </span>
              </div>
              <div className="pt-3">
                <button
                  onClick={() => onPlayCourse ? onPlayCourse('python-oops') : onExploreDemo()}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs text-fitDarkText dark:text-slate-900 bg-white hover:bg-slate-50 shadow-md transition-all group"
                >
                  <span>Play Video Lesson</span>
                  <Play className="w-3.5 h-3.5 fill-fitDarkText group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>

            <div className="absolute right-0 bottom-0 top-0 w-[45%] flex items-end justify-end pointer-events-none">
              <img
                src="/edu_student_laptop.jpg"
                alt="Python OOPs Learning"
                className="h-full object-cover object-left-bottom rounded-r-3xl"
              />
            </div>
          </div>

          {/* Soft Lavender Card 2 */}
          <div className="bg-fitLavender dark:bg-slate-900 rounded-3xl p-6 border border-purple-100 dark:border-purple-900/40 flex flex-col justify-between space-y-4 relative overflow-hidden fit-card-hover min-h-[230px]">
            <div className="max-w-[55%] space-y-2 z-10">
              <h3 className="font-display font-extrabold text-xl text-fitDarkText dark:text-white leading-tight">
                UI/UX Figma Design Masterclass
              </h3>
              <div className="flex items-center gap-3 text-xs font-bold text-fitLavenderText dark:text-purple-300">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 3.0 hrs
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> 16 Modules
                </span>
              </div>
              <div className="pt-3">
                <button
                  onClick={() => onPlayCourse ? onPlayCourse('uiux-figma') : onExploreDemo()}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs text-fitDarkText dark:text-slate-900 bg-white hover:bg-slate-50 shadow-md transition-all group"
                >
                  <span>Play Video Lesson</span>
                  <Play className="w-3.5 h-3.5 fill-fitDarkText group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>

            <div className="absolute right-0 bottom-0 top-0 w-[45%] flex items-end justify-end pointer-events-none">
              <img
                src="/edu_designer_workspace.jpg"
                alt="UI/UX Design Masterclass"
                className="h-full object-cover object-left-bottom rounded-r-3xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Learning Progress Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-extrabold text-xl text-fitDarkText dark:text-white">Learning Progress</h2>
          <button onClick={onExploreDemo} className="text-xs font-bold text-fitPurple dark:text-indigo-400 hover:underline flex items-center gap-1">
            <span>View All</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 dark:bg-purple-950/50 text-fitPurple dark:text-purple-300 flex items-center justify-center font-bold">
                <Code className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-fitDarkText dark:text-white">Programming Logic</h4>
                <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">90% Mastered</p>
              </div>
            </div>
            <span className="text-xs font-bold text-fitPurple dark:text-purple-300 bg-purple-50 dark:bg-purple-950/60 px-2.5 py-1 rounded-full">Completed</span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-50 dark:bg-sky-950/50 text-fitSkyText dark:text-sky-300 flex items-center justify-center font-bold">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-fitDarkText dark:text-white">OOPs & Classes</h4>
                <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">Phase 2 Active</p>
              </div>
            </div>
            <span className="text-xs font-bold text-fitSkyText dark:text-sky-300 bg-sky-50 dark:bg-sky-950/60 px-2.5 py-1 rounded-full">Active</span>
          </div>

          <div className="bg-white dark:bg-slate-900 p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-fitDarkText dark:text-white">Data Structures</h4>
                <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">Upcoming Phase</p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-1 rounded-full">Ready</span>
          </div>
        </div>
      </section>

    </div>
  );
};
