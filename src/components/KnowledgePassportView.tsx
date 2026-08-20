import React from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  ExternalLink,
  Sparkles,
  GraduationCap,
  Building,
  Mail,
  UserCheck
} from 'lucide-react';
import type { KnowledgePassport, SkillNode, LearnerProfile } from '../types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface KnowledgePassportViewProps {
  passport: KnowledgePassport;
  skills: SkillNode[];
  learnerProfile: LearnerProfile | null;
  onOpenAuth: () => void;
}

export const KnowledgePassportView: React.FC<KnowledgePassportViewProps> = ({
  passport,
  skills,
  learnerProfile,
  onOpenAuth
}) => {
  const learnerName = learnerProfile?.name || 'Jerome';
  const collegeName = learnerProfile?.college || 'University Scholar';
  const edLevel = learnerProfile?.educationLevel || 'Undergraduate Student';
  const email = learnerProfile?.email || 'learner@edulearn.org';

  const radarData = skills.map(skill => ({
    subject: skill.name.slice(0, 18),
    confidence: passport.skillScores[skill.id] !== undefined ? passport.skillScores[skill.id] : skill.confidence,
    fullMark: 100
  }));

  const handleExportPassport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({
      profile: learnerProfile,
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
    <div className="space-y-8 pb-20 pt-2">
      {/* Official Certificate Header Banner */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 fit-card-shadow flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-50 border border-purple-200 text-fitPurple text-xs font-bold">
            <Award className="w-4 h-4 text-fitPurple" />
            Official Student Verification Credential
          </div>
          <div className="flex items-center gap-3">
            <h2 className="font-display font-extrabold text-3xl text-fitDarkText">
              {learnerName}'s Knowledge Passport
            </h2>
            <button
              onClick={onOpenAuth}
              className="px-3 py-1 bg-purple-100 text-fitPurple hover:bg-purple-200 rounded-full text-xs font-bold flex items-center gap-1 transition-all"
            >
              <UserCheck className="w-3.5 h-3.5" /> Edit Student Info
            </button>
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-semibold text-fitSubText pt-1">
            <span className="flex items-center gap-1.5 text-fitDarkText">
              <Building className="w-4 h-4 text-fitPurple" /> {collegeName}
            </span>
            <span className="flex items-center gap-1.5 text-fitDarkText">
              <GraduationCap className="w-4 h-4 text-fitPurple" /> {edLevel}
            </span>
            <span className="flex items-center gap-1.5 text-fitDarkText">
              <Mail className="w-4 h-4 text-fitPurple" /> {email}
            </span>
          </div>
        </div>

        <button
          onClick={handleExportPassport}
          className="flex items-center gap-2 px-5 py-3 rounded-2xl text-xs font-bold text-white bg-fitPurple hover:bg-fitPurpleDark fit-purple-glow transition-all shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Export Passport (JSON)</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Recharts Skill Radar */}
        <div className="lg:col-span-6 bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 fit-card-shadow space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-base text-fitDarkText flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-fitPurple" />
              Skill Mastery Radar
            </h3>
            <span className="text-xs text-fitSubText font-mono font-bold">0 - 100% Scale</span>
          </div>

          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={10} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#cbd5e1" fontSize={9} />
                <Radar name="Learner Confidence" dataKey="confidence" stroke="#6c5ce7" fill="#6c5ce7" fillOpacity={0.4} />
                <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#cbd5e1', borderRadius: '8px', fontSize: '12px' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Stats Summary & Badges */}
        <div className="lg:col-span-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 fit-card-shadow space-y-1">
              <span className="text-xs text-fitSubText font-bold block">Skills Mastered</span>
              <span className="font-display font-extrabold text-3xl text-emerald-600">
                {passport.totalSkillsMastered} Skills
              </span>
            </div>

            <div className="bg-white p-5 rounded-3xl border border-slate-200/80 fit-card-shadow space-y-1">
              <span className="text-xs text-fitSubText font-bold block">Verified Study Effort</span>
              <span className="font-display font-extrabold text-3xl text-fitPurple">
                {passport.totalHoursLearned} Hours
              </span>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-slate-200/80 fit-card-shadow space-y-4">
            <h4 className="font-display font-bold text-sm text-fitDarkText uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-500" />
              Earned Certification Badges ({passport.badges.length})
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {passport.badges.map((badge) => (
                <div key={badge.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-100 flex items-center justify-center shrink-0 text-amber-700 font-bold">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5 text-xs">
                    <span className="font-bold text-fitDarkText block">{badge.title}</span>
                    <p className="text-[11px] text-fitSubText font-medium">{badge.description}</p>
                    <span className="text-[10px] text-slate-400 font-mono block">Earned: {badge.dateEarned}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200/80 fit-card-shadow space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-display font-extrabold text-xl text-fitDarkText">Verified Portfolio Evidence</h3>
            <p className="text-xs text-fitSubText font-medium">Project work and artifacts evaluated against skill mastery rubrics.</p>
          </div>
        </div>

        <div className="space-y-4">
          {passport.verifiedProjects.map((proj) => (
            <div key={proj.id} className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <h4 className="font-bold text-base text-fitDarkText">{proj.title}</h4>
                </div>
                <span className="text-xs text-fitSubText font-mono font-bold">Completed: {proj.completedAt}</span>
              </div>

              {proj.feedback && (
                <p className="text-xs text-fitDarkText bg-white p-3.5 rounded-xl border border-slate-200/80 font-medium">
                  <strong className="text-fitPurple block text-[10px] uppercase">Evaluator Feedback:</strong>
                  {proj.feedback}
                </p>
              )}

              {proj.evidenceUrl && (
                <a
                  href={proj.evidenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-fitPurple hover:underline"
                >
                  <span>View Project Code & Evidence</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
