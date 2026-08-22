import React from 'react';
import {
  Sparkles,
  ArrowRight,
  ChevronRight,
  Play,
  BookOpen,
  Code,
  Clock,
  Award,
  MessageSquare,
  UserCheck,
  Compass,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import type { ShowcaseDomain } from '../data/mockData';
import { useLanguage } from '../context/LanguageContext';

interface LandingHeroProps {
  selectedDomain?: ShowcaseDomain;
  onSelectDomain?: (domainId: string) => void;
  showcases?: ShowcaseDomain[];
  onStartCompiler: () => void;
  onViewRoadmap?: () => void;
  onExploreDemo?: () => void;
  showcase?: ShowcaseDomain;
  onPlayCourse?: (courseId: string) => void;
}

export const LandingHero: React.FC<LandingHeroProps> = ({
  selectedDomain,
  onSelectDomain: _onSelectDomain,
  showcases: _showcases = [],
  onStartCompiler,
  onViewRoadmap,
  onExploreDemo,
  showcase,
  onPlayCourse
}) => {
  const { language, t } = useLanguage();
  const currentDomain = selectedDomain || showcase;
  const domainName = language === 'hi'
    ? (currentDomain?.id === 'oops-track' ? 'सॉफ्टवेयर इंजीनियरिंग और ऊप्स (OOPS)' : 'यूआई/यूएक्स उत्पाद डिज़ाइन')
    : language === 'mr'
    ? (currentDomain?.id === 'oops-track' ? 'सॉफ्टवेअर इंजिनिअरिंग आणि ओओपीएस (OOPS)' : 'यूआय/यूएक्स प्रॉडक्ट डिझाइन')
    : currentDomain?.name || 'Software Engineering';

  const handleViewRoadmap = () => {
    if (onViewRoadmap) onViewRoadmap();
    else if (onExploreDemo) onExploreDemo();
  };

  return (
    <div className="space-y-8 sm:space-y-10 pb-20 pt-1 sm:pt-2">

      {/* Hero Welcome Banner */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl p-5 sm:p-10 border border-slate-200/80 dark:border-slate-800 fit-card-shadow flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden transition-colors duration-300">
        <div className="space-y-3 sm:space-y-4 max-w-2xl z-10 w-full md:w-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-800 text-fitPurple dark:text-indigo-300 text-[11px] sm:text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-fitPurple dark:text-indigo-400" />
            <span>{t('hero.badge', 'Next-Gen Adaptive Learning Engine v2.0')}</span>
          </div>

          <h1 className="font-display font-extrabold text-2xl sm:text-4xl text-fitDarkText dark:text-white leading-tight">
            {t('hero.titlePrefix', 'Master Skills')} <span className="text-fitPurple dark:text-indigo-400">{t('hero.titleHighlight', '10x Faster')}</span> <br />
            <span>{t('hero.titleSuffix', 'With AI-Driven Personal Roadmaps')}</span>
          </h1>

          <p className="text-xs sm:text-sm text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
            {t('hero.subtitle', 'Experience custom-tailored learning graphs, diagnostic skill assessments, real-time schedule replanning, and instant eGuru AI guidance.')}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <button
              onClick={onStartCompiler}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs text-white bg-fitPurple hover:bg-fitPurpleDark fit-purple-glow transition-all cursor-pointer w-full sm:w-auto"
            >
              <span>{t('hero.startBtn', 'Compile Your Learning Goal')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={handleViewRoadmap}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-xs text-fitDarkText dark:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 transition-all cursor-pointer w-full sm:w-auto"
            >
              <span>{t('hero.viewRoadmapBtn', 'Explore Adaptive Roadmap')}</span>
              <ChevronRight className="w-4 h-4 text-fitPurple dark:text-indigo-400" />
            </button>
          </div>
        </div>

        {/* Hero Decorative Card */}
        <div className="w-full md:w-72 bg-gradient-to-tr from-indigo-50 to-purple-50 dark:from-slate-800 dark:to-indigo-950/40 p-5 sm:p-6 rounded-3xl border border-indigo-100/80 dark:border-indigo-900/50 flex flex-col items-center justify-center text-center space-y-3 shrink-0">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white dark:bg-slate-900 shadow-md flex items-center justify-center text-fitPurple dark:text-indigo-400 font-bold">
            <Award className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
          <div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">{domainName}</h4>
            <span className="text-xs text-fitSubText dark:text-slate-400 font-medium">
              {language === 'hi' ? 'दिन-1 कैपस्टोन पोर्टफोलियो लक्ष्य' : language === 'mr' ? 'दिवस-१ कॅपस्टोन पोर्टफोलिओ ध्येय' : 'Day-1 Capstone Portfolio Goal'}
            </span>
          </div>
          <span className="px-3 py-1 bg-white dark:bg-slate-900 text-fitPurple dark:text-indigo-300 text-[11px] font-bold rounded-full shadow-sm border border-slate-100 dark:border-slate-800">
            {language === 'hi' ? '0 पूर्वापेक्षा उल्लंघन' : language === 'mr' ? '० पूर्वअट उल्लंघन' : '0 Prerequisite Violations'}
          </span>
        </div>
      </section>

      {/* 6 Core Product Pillars Showcase Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-fitPurple dark:text-indigo-400" />
              <h2 className="font-display font-extrabold text-lg sm:text-xl text-fitDarkText dark:text-white">
                {language === 'hi' ? 'मुख्य इंजन वास्तुकला — 6 एकीकृत मॉड्यूल' : language === 'mr' ? 'मुख्य इंजिन संरचना — ६ समाकलित मॉड्यूल्स' : 'What We Built — Core Engine Architecture'}
              </h2>
            </div>
            <p className="text-xs text-fitSubText dark:text-slate-400 font-medium">
              {language === 'hi' ? 'एड्यूलर्न अनुकूली शिक्षण अनुभव को संचालित करने वाले 6 बुद्धिमान मॉड्यूल।' : language === 'mr' ? 'एड्यूलर्न अडॅप्टिव्ह लर्निंग अनुभव संचालित करणारे ६ इंटेलिजंट मॉड्यूल्स.' : '6 integrated intelligent modules powering the EduLearn adaptive learning experience.'}
            </p>
          </div>
          <span className="px-2.5 py-1 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[10px] sm:text-xs font-bold rounded-full shrink-0">
            {language === 'hi' ? 'उत्पादन के लिए तैयार' : language === 'mr' ? 'उत्पादनासाठी तयार' : 'Production Ready'}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {/* Pillar 1 */}
          <div
            onClick={onStartCompiler}
            className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-fitPurple dark:text-indigo-400 flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">
              {language === 'hi' ? '1. संवादात्मक लक्ष्य इंटरफ़ेस' : language === 'mr' ? '१. संवादात्मक ध्येय इंटरफेस' : '1. Conversational Goal Interface'}
            </h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              {language === 'hi' ? 'अपनी भाषा में लक्ष्य दर्ज करें। एड्यूलर्न स्वचालित रूप से समय सीमा और प्राथमिकताओं का विश्लेषण करता है।' : language === 'mr' ? 'आपल्या भाषेत ध्येय प्रविष्ट करा. एड्यूलर्न स्वयंचलितपणे वेळ आणि मर्यादांचे विश्लेषण करते.' : 'Learners state goals in natural language. EduLearn parses constraints, weekly hours, and risk flags automatically.'}
            </p>
          </div>

          {/* Pillar 2 */}
          <div
            onClick={handleViewRoadmap}
            className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-fitPurple dark:text-indigo-400 flex items-center justify-center font-bold">
              <UserCheck className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">
              {language === 'hi' ? '2. शिक्षार्थी प्रोफाइलिंग इंजन' : language === 'mr' ? '२. विद्यार्थी प्रोफाईल इंजिन' : '2. Learner Profiling Engine'}
            </h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              {language === 'hi' ? 'विश्वविद्यालय, अनुभव स्तर और लक्षित लक्ष्यों को सहेजता है।' : language === 'mr' ? 'विद्यापीठ, अनुभव पातळी आणि लक्ष्यित ध्येये जतन करते.' : 'Captures college, experience level, completed courses, and target objectives.'}
            </p>
          </div>

          {/* Pillar 3 */}
          <div
            onClick={() => onPlayCourse && onPlayCourse('python-oops')}
            className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center font-bold">
              <Compass className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">
              {language === 'hi' ? '3. सिफारिश इंजन' : language === 'mr' ? '३. शिफारस इंजिन' : '3. Recommendation Engine'}
            </h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              {language === 'hi' ? 'प्रासंगिक वीडियो पाठ्यक्रम और अभ्यास संसाधनों का सुझाव देता है।' : language === 'mr' ? 'योग्य व्हिडिओ कोर्सेस आणि सराव संसाधनांची शिफारस करते.' : 'Suggests relevant interactive video courses, projects, and resources.'}
            </p>
          </div>

          {/* Pillar 4 */}
          <div
            onClick={handleViewRoadmap}
            className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
              <Code className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">
              {language === 'hi' ? '4. शिक्षण पथ जनरेटर' : language === 'mr' ? '४. शिक्षण मार्ग जनरेटर' : '4. Learning Path Generator'}
            </h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              {language === 'hi' ? 'शून्य पूर्वापेक्षा उल्लंघन के साथ अनुकूलित कौशल ग्राफ और कैपस्टोन परियोजनाएं।' : language === 'mr' ? 'पूर्वअट उल्लंघनाशिवाय सानुकूलित कौशल्य आलेख आणि कॅपस्टोन प्रकल्प.' : 'Topologically sorted skill DAG graph with 0 prerequisite violations.'}
            </p>
          </div>

          {/* Pillar 5 */}
          <div
            onClick={onStartCompiler}
            className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">
              {language === 'hi' ? '5. eGuru एआई सह-पायलट' : language === 'mr' ? '५. eGuru एआय सह-पायलट' : '5. eGuru AI Copilot'}
            </h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              {language === 'hi' ? 'आपकी चुनी गई भाषा में अवधारणाओं और कोड का विवरण प्रदान करने वाला एआई सहायक।' : language === 'mr' ? 'आपल्या निवडलेल्या भाषेत संकल्पना आणि कोडचे स्पष्टीकरण देणारा AI सहाय्यक.' : 'AI mentor explaining recommendations, SOLID principles, and code snippets.'}
            </p>
          </div>

          {/* Pillar 6 */}
          <div
            onClick={handleViewRoadmap}
            className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-hover cursor-pointer space-y-2"
          >
            <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-950/60 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-sm text-fitDarkText dark:text-white">
              {language === 'hi' ? '6. दृश्य प्रगति डैशबोर्ड' : language === 'mr' ? '६. दृश्य प्रगती डॅशबोर्ड' : '6. Visual Progress Dashboard'}
            </h4>
            <p className="text-xs text-fitSubText dark:text-slate-400 leading-relaxed font-medium">
              {language === 'hi' ? 'कौशल स्कोर, मील के पत्थर और ज्ञान पासपोर्ट साख की निगरानी करें।' : language === 'mr' ? 'कौशल्य गुण, टप्पे आणि ज्ञान पासपोर्ट प्रमाणपत्रांचे निरीक्षण करा.' : 'Visualizes skill radar charts, earned badges, and Knowledge Passport credentials.'}
            </p>
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display font-extrabold text-lg sm:text-xl text-fitDarkText dark:text-white">
            {t('hero.videoLessons', 'Curated Free Video Courses & Interactive Practice')}
          </h2>
          <button onClick={handleViewRoadmap} className="text-xs font-bold text-fitPurple dark:text-indigo-400 hover:underline flex items-center gap-1 shrink-0">
            <span>{language === 'hi' ? 'सभी देखें' : language === 'mr' ? 'सर्व पाहा' : 'View All'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {/* Card 1 */}
          <div className="bg-fitSky dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-sky-100 dark:border-sky-900/40 flex flex-col sm:flex-row justify-between gap-4 relative overflow-hidden fit-card-hover min-h-0 sm:min-h-[220px]">
            <div className="w-full sm:max-w-[55%] space-y-2 z-10">
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-fitDarkText dark:text-white leading-tight">
                {language === 'hi' ? 'पायथन ऊप्स और सिस्टम डिजाइन' : language === 'mr' ? 'पायथन ओओपीएस आणि सिस्टम डिझाइन' : 'Python OOPs & System Design'}
              </h3>
              <div className="flex items-center gap-3 text-xs font-bold text-fitSkyText dark:text-sky-400">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 2.5 hrs
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> 12 Modules
                </span>
              </div>
              <div className="pt-2 sm:pt-3">
                <button
                  onClick={() => onPlayCourse ? onPlayCourse('python-oops') : handleViewRoadmap()}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs text-fitDarkText dark:text-slate-900 bg-white hover:bg-slate-50 shadow-md transition-all group cursor-pointer w-full sm:w-auto"
                >
                  <span>{t('hero.watchVideo', 'Watch Course')}</span>
                  <Play className="w-3.5 h-3.5 fill-fitDarkText group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>

            <div className="relative sm:absolute right-0 bottom-0 top-0 w-full sm:w-[45%] h-44 sm:h-full flex items-end justify-end overflow-hidden rounded-2xl sm:rounded-none sm:rounded-r-3xl">
              <img
                src="/edu_student_laptop.jpg"
                alt="Python OOPs Learning"
                className="w-full h-full object-cover object-center sm:object-left-bottom"
              />
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-fitLavender dark:bg-slate-900 rounded-3xl p-5 sm:p-6 border border-purple-100 dark:border-purple-900/40 flex flex-col sm:flex-row justify-between gap-4 relative overflow-hidden fit-card-hover min-h-0 sm:min-h-[220px]">
            <div className="w-full sm:max-w-[55%] space-y-2 z-10">
              <h3 className="font-display font-extrabold text-lg sm:text-xl text-fitDarkText dark:text-white leading-tight">
                {language === 'hi' ? 'यूआई/यूएक्स फिग्मा डिजाइन मास्टरक्लास' : language === 'mr' ? 'यूआय/यूएक्स फिग्मा डिझाइन मास्टरक्लास' : 'UI/UX Figma Design Masterclass'}
              </h3>
              <div className="flex items-center gap-3 text-xs font-bold text-fitLavenderText dark:text-purple-300">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> 3.0 hrs
                </span>
                <span className="flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> 16 Modules
                </span>
              </div>
              <div className="pt-2 sm:pt-3">
                <button
                  onClick={() => onPlayCourse ? onPlayCourse('uiux-figma') : handleViewRoadmap()}
                  className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs text-fitDarkText dark:text-slate-900 bg-white hover:bg-slate-50 shadow-md transition-all group cursor-pointer w-full sm:w-auto"
                >
                  <span>{t('hero.watchVideo', 'Watch Course')}</span>
                  <Play className="w-3.5 h-3.5 fill-fitDarkText group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>

            <div className="relative sm:absolute right-0 bottom-0 top-0 w-full sm:w-[45%] h-44 sm:h-full flex items-end justify-end overflow-hidden rounded-2xl sm:rounded-none sm:rounded-r-3xl">
              <img
                src="/edu_designer_workspace.jpg"
                alt="UI/UX Design Masterclass"
                className="w-full h-full object-cover object-center sm:object-left-bottom"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
