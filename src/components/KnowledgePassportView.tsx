import React from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  Sparkles
} from 'lucide-react';
import type { KnowledgePassport, SkillNode, LearnerProfile } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { useLanguage } from '../context/LanguageContext';

interface KnowledgePassportViewProps {
  passport: KnowledgePassport;
  skills?: SkillNode[];
  learnerProfile?: LearnerProfile | null;
  userProfile?: LearnerProfile | null;
  onOpenAuth?: () => void;
}

export const KnowledgePassportView: React.FC<KnowledgePassportViewProps> = ({
  passport,
  skills = [],
  learnerProfile,
  userProfile,
  onOpenAuth: _onOpenAuth
}) => {
  const { language, t } = useLanguage();
  const profile = learnerProfile || userProfile;

  const learnerName = profile?.name || 'Jerome';
  const collegeName = profile?.college || 'University Scholar';

  const defaultRadarSkills = [
    { subject: 'OOPs Principles', confidence: 95 },
    { subject: 'Data Structures', confidence: 85 },
    { subject: 'Design Patterns', confidence: 80 },
    { subject: 'System Arch', confidence: 75 },
    { subject: 'Code Quality', confidence: 90 }
  ];

  const radarData = skills.length > 0
    ? skills.map(skill => ({
        subject: skill.name.slice(0, 16),
        confidence: passport.skillScores[skill.id] !== undefined ? passport.skillScores[skill.id] : skill.confidence
      }))
    : defaultRadarSkills;

  const handleExportPassport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      profile,
      passport
    }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `edulearn-knowledge-passport-${learnerName.toLowerCase().replace(/\s+/g, '-')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 sm:space-y-8 pb-20 pt-1 sm:pt-2">
      {/* Official Certificate Header Banner */}
      <div className="bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl w-full md:w-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-fitPurple dark:text-purple-300 text-xs font-bold">
            <Award className="w-4 h-4 text-fitPurple dark:text-purple-400" />
            <span>{t('passport.title', 'Knowledge Passport & Verified Credentials')}</span>
          </div>

          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-fitDarkText dark:text-white">
            {language === 'hi' ? `${learnerName} का सत्यापित ज्ञान पासपोर्ट` : language === 'mr' ? `${learnerName} चे पडताळलेले ज्ञान पासपोर्ट` : `${learnerName}'s Knowledge Passport`}
          </h2>

          <p className="text-xs sm:text-sm text-fitSubText dark:text-slate-400 font-medium leading-relaxed">
            {t('passport.subtitle', 'Track your mastered skills, total verified hours, and download your cryptographic skill badge.')}
          </p>

          <div className="pt-1 sm:pt-2">
            <button
              onClick={handleExportPassport}
              className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs text-white bg-fitPurple hover:bg-fitPurpleDark shadow-md transition-all cursor-pointer w-full sm:w-auto"
            >
              <Download className="w-4 h-4" />
              <span>{t('passport.downloadCert', 'Download Verified Certificate (JSON)')}</span>
            </button>
          </div>
        </div>

        {/* Certificate Badge Card */}
        <div className="w-full md:w-72 bg-gradient-to-tr from-purple-600 via-fitPurple to-indigo-700 p-5 sm:p-6 rounded-3xl text-white space-y-4 shadow-xl shrink-0 text-center">
          <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center font-bold text-2xl">
            🎓
          </div>
          <div>
            <h4 className="font-bold text-base sm:text-lg truncate">{learnerName}</h4>
            <span className="text-xs text-purple-100 font-medium truncate block">{collegeName}</span>
          </div>
          <div className="pt-2 border-t border-white/20 flex justify-around text-xs font-bold">
            <div>
              <span className="block opacity-80 uppercase text-[9px]">{t('passport.skillsMastered', 'Skills')}</span>
              <span className="text-base sm:text-lg">{passport.totalSkillsMastered}</span>
            </div>
            <div>
              <span className="block opacity-80 uppercase text-[9px]">{t('passport.hoursLearned', 'Hours')}</span>
              <span className="text-base sm:text-lg">{passport.totalHoursLearned}h</span>
            </div>
          </div>
        </div>
      </div>

      {/* Radar Chart & Mastery Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-5 sm:p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 fit-card-shadow space-y-4">
          <h3 className="font-display font-bold text-base sm:text-lg text-fitDarkText dark:text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-fitPurple dark:text-purple-400" />
            <span>{t('passport.overallScore', 'Overall Mastery Index')}</span>
          </h3>

          <div className="h-60 sm:h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#94a3b8" opacity={0.2} />
                <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={10} />
                <Radar name="Confidence %" dataKey="confidence" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.4} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Mastered Badges Grid */}
        <div className="lg:col-span-6 space-y-4">
          <h3 className="font-display font-bold text-base sm:text-lg text-fitDarkText dark:text-white">
            {language === 'hi' ? 'अर्जित कौशल बैज और सत्यापन' : language === 'mr' ? 'कमावलेले कौशल्य बॅज आणि पडताळणी' : 'Earned Skill Badges & Verification'}
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2">
              <span className="text-2xl">🥇</span>
              <h4 className="font-bold text-sm text-fitDarkText dark:text-white">OOPs Architect</h4>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 100% Verified
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2">
              <span className="text-2xl">🚀</span>
              <h4 className="font-bold text-sm text-fitDarkText dark:text-white">Fast-Track Learner</h4>
              <p className="text-xs text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> 100% Verified
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
