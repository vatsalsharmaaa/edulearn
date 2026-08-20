import { useState, useEffect } from 'react';
import {
  SOFTWARE_OOPS_DOMAIN,
  UIUX_DESIGN_DOMAIN,
  INITIAL_KNOWLEDGE_PASSPORT,
  MOCK_VIDEO_COURSES,
  type ShowcaseDomain
} from './data/mockData';
import type {
  GoalContract,
  SkillNode,
  RoadmapStep,
  RoadmapVersion,
  ReplanLog,
  KnowledgePassport,
  Resource,
  LearnerProfile
} from './types';
import { Navbar } from './components/Navbar';
import { LandingHero } from './components/LandingHero';
import { GoalCompilerView } from './components/GoalCompilerView';
import { DiagnosticView } from './components/DiagnosticView';
import { RoadmapView } from './components/RoadmapView';
import { PathSimulatorView } from './components/PathSimulatorView';
import { StepDetailModal } from './components/StepDetailModal';
import { RecoveryModeModal } from './components/RecoveryModeModal';
import { KnowledgePassportView } from './components/KnowledgePassportView';
import { AICoachDrawer } from './components/AICoachDrawer';
import { CourseVideoModal, type VideoCourseInfo } from './components/CourseVideoModal';
import { AuthModal } from './components/AuthModal';

const SHOWCASES: ShowcaseDomain[] = [SOFTWARE_OOPS_DOMAIN, UIUX_DESIGN_DOMAIN];

export function App() {
  const [selectedDomain, setSelectedDomain] = useState<ShowcaseDomain>(SOFTWARE_OOPS_DOMAIN);
  const [activeTab, setActiveTab] = useState<'landing' | 'compiler' | 'diagnostic' | 'roadmap' | 'simulator' | 'passport'>('landing');

  const [searchQuery, setSearchQuery] = useState<string>('');

  // Theme Management (Light / Dark)
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const savedTheme = localStorage.getItem('edulearn_theme');
      if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
    } catch (e) {
      console.warn('LocalStorage theme read error:', e);
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  // Apply .dark class to root element
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('edulearn_theme', theme);
    } catch (e) {
      console.warn('LocalStorage theme write error:', e);
    }
  }, [theme]);

  // User Profile & Database Persistence via LocalStorage
  const [userProfile, setUserProfile] = useState<LearnerProfile | null>(() => {
    try {
      const saved = localStorage.getItem('edulearn_user_profile');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('LocalStorage read error:', e);
    }
    return null;
  });

  const [currentGoalContract, setCurrentGoalContract] = useState<GoalContract>(SOFTWARE_OOPS_DOMAIN.defaultGoal);
  const [skills, setSkills] = useState<SkillNode[]>(SOFTWARE_OOPS_DOMAIN.skills);

  const [roadmapVersion, setRoadmapVersion] = useState<RoadmapVersion>({
    version: 1,
    createdAt: new Date().toISOString().split('T')[0],
    steps: SOFTWARE_OOPS_DOMAIN.steps,
    changeReason: 'Initial Roadmap Generation',
    totalWeeks: SOFTWARE_OOPS_DOMAIN.defaultGoal.timeframeWeeks,
    weeklyHours: SOFTWARE_OOPS_DOMAIN.defaultGoal.weeklyHours
  });

  const [knowledgePassport, setKnowledgePassport] = useState<KnowledgePassport>(INITIAL_KNOWLEDGE_PASSPORT);

  // Modals & Drawers
  const [selectedStepModal, setSelectedStepModal] = useState<RoadmapStep | null>(null);
  const [selectedVideoCourse, setSelectedVideoCourse] = useState<VideoCourseInfo | null>(null);
  const [isRecoveryOpen, setIsRecoveryOpen] = useState<boolean>(false);
  const [isAICoachOpen, setIsAICoachOpen] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);

  // Handle Profile Save
  const handleSaveProfile = (profile: LearnerProfile) => {
    setUserProfile(profile);
    setCurrentGoalContract(prev => ({
      ...prev,
      targetRole: profile.role || prev.targetRole,
      weeklyHours: profile.weeklyHours || prev.weeklyHours
    }));
  };

  // Handle Domain Switcher
  const handleSelectDomain = (domainId: string) => {
    const domain = SHOWCASES.find(s => s.id === domainId) || SOFTWARE_OOPS_DOMAIN;
    setSelectedDomain(domain);
    setCurrentGoalContract(domain.defaultGoal);
    setSkills(domain.skills);
    setRoadmapVersion({
      version: 1,
      createdAt: new Date().toISOString().split('T')[0],
      steps: domain.steps,
      changeReason: `Initial Roadmap Generation for ${domain.name}`,
      totalWeeks: domain.defaultGoal.timeframeWeeks,
      weeklyHours: domain.defaultGoal.weeklyHours
    });
  };

  // Play Video Course Modal trigger
  const handlePlayCourse = (courseId: string) => {
    const course = MOCK_VIDEO_COURSES[courseId] || MOCK_VIDEO_COURSES['python-oops'];
    setSelectedVideoCourse(course);
  };

  // Step Action: Mark Completed
  const handleMarkStepCompleted = (stepId: string) => {
    const updatedSteps = roadmapVersion.steps.map(s => {
      if (s.id === stepId) {
        return { ...s, status: 'completed' as const, completedAt: new Date().toISOString().split('T')[0] };
      }
      return s;
    });

    const targetStep = roadmapVersion.steps.find(s => s.id === stepId);
    if (targetStep) {
      const nextStepIndex = roadmapVersion.steps.findIndex(s => s.id === stepId) + 1;
      if (nextStepIndex < updatedSteps.length && updatedSteps[nextStepIndex].status === 'upcoming') {
        updatedSteps[nextStepIndex].status = 'in_progress';
      }

      setSkills(prev => prev.map(sk => {
        if (sk.id === targetStep.skillId) {
          return { ...sk, status: 'mastered', confidence: 100 };
        }
        return sk;
      }));

      setKnowledgePassport(prev => ({
        ...prev,
        totalSkillsMastered: prev.totalSkillsMastered + 1,
        totalHoursLearned: prev.totalHoursLearned + targetStep.primaryResource.durationHours,
        skillScores: {
          ...prev.skillScores,
          [targetStep.skillId]: 100
        }
      }));
    }

    setRoadmapVersion(prev => ({ ...prev, steps: updatedSteps }));
  };

  // Step Action: Skip Step
  const handleSkipStep = (stepId: string) => {
    const updatedSteps = roadmapVersion.steps.map(s =>
      s.id === stepId ? { ...s, status: 'skipped' as const } : s
    );
    setRoadmapVersion(prev => ({ ...prev, steps: updatedSteps }));
  };

  // Step Action: Replace Resource
  const handleReplaceResource = (stepId: string, newResource: Resource) => {
    const updatedSteps = roadmapVersion.steps.map(s =>
      s.id === stepId ? { ...s, primaryResource: newResource } : s
    );
    setRoadmapVersion(prev => ({ ...prev, steps: updatedSteps }));
  };

  // Goal Contract Approval
  const handleApproveGoalContract = (approvedContract: GoalContract) => {
    setCurrentGoalContract({ ...approvedContract, isApproved: true });
    setActiveTab('diagnostic');
  };

  // Diagnostic Completion
  const handleCompleteDiagnostic = (results: { scorePercentage: number; challengedOutSkills: string[] }) => {
    if (results.challengedOutSkills.length > 0) {
      setSkills(prev => prev.map(sk => {
        if (results.challengedOutSkills.includes(sk.id)) {
          return { ...sk, status: 'mastered', confidence: 95 };
        }
        return sk;
      }));
    }
    setActiveTab('roadmap');
  };

  // Recovery Mode Accept Replan
  const handleAcceptReplan = (newVersion: RoadmapVersion, _log: ReplanLog) => {
    setRoadmapVersion(newVersion);
  };

  // Apply Pace Slider from Simulator
  const handleApplyPace = (newWeeklyHours: number) => {
    const totalHours = roadmapVersion.steps.reduce((acc, s) => acc + s.primaryResource.durationHours, 0);
    const newWeeks = Math.ceil(totalHours / Math.max(1, newWeeklyHours));
    setRoadmapVersion(prev => ({
      ...prev,
      weeklyHours: newWeeklyHours,
      totalWeeks: newWeeks,
      version: prev.version + 1,
      changeReason: `Pace Adjustment to ${newWeeklyHours} hrs/week`
    }));
    setActiveTab('roadmap');
  };

  const totalCurriculumHours = roadmapVersion.steps.reduce((acc, s) => acc + s.primaryResource.durationHours, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f6fa] dark:bg-[#0f172a] text-slate-800 dark:text-slate-100 transition-colors duration-300 selection:bg-purple-200 dark:selection:bg-purple-900 selection:text-fitPurple">
      {/* Navbar Header & Bottom Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedDomain={selectedDomain}
        onSelectDomain={handleSelectDomain}
        showcases={SHOWCASES}
        onOpenRecovery={() => setIsRecoveryOpen(true)}
        onToggleAICoach={() => setIsAICoachOpen(!isAICoachOpen)}
        version={roadmapVersion.version}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        userProfile={userProfile}
        onOpenAuth={() => setIsAuthOpen(true)}
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'landing' && (
          <LandingHero
            onStartCompiler={() => setActiveTab('compiler')}
            onExploreDemo={() => setActiveTab('roadmap')}
            showcase={selectedDomain}
            onPlayCourse={handlePlayCourse}
          />
        )}

        {activeTab === 'compiler' && (
          <GoalCompilerView
            currentContract={currentGoalContract}
            onApproveGoalContract={handleApproveGoalContract}
          />
        )}

        {activeTab === 'diagnostic' && (
          <DiagnosticView
            questions={selectedDomain.diagnostics}
            onCompleteDiagnostic={handleCompleteDiagnostic}
          />
        )}

        {activeTab === 'roadmap' && (
          <RoadmapView
            roadmapVersion={roadmapVersion}
            showcase={selectedDomain}
            skills={skills}
            onSelectStep={(step) => setSelectedStepModal(step)}
            onOpenSimulator={() => setActiveTab('simulator')}
          />
        )}

        {activeTab === 'simulator' && (
          <PathSimulatorView
            totalHours={totalCurriculumHours}
            currentWeeklyHours={roadmapVersion.weeklyHours}
            onApplyPace={handleApplyPace}
          />
        )}

        {activeTab === 'passport' && (
          <KnowledgePassportView
            passport={knowledgePassport}
            skills={skills}
            learnerProfile={userProfile}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 px-4 text-center text-xs text-fitSubText dark:text-slate-400 transition-colors duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-fitDarkText dark:text-white">EduLearn Copilot</span>
            <span>— Shortest Credible Path from Goal to Mastery</span>
          </div>
          <p>© 2026 EduLearn Inc. Powered by eGuru AI Copilot.</p>
        </div>
      </footer>

      {/* Modals & Drawers */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUserProfile={userProfile}
        onSaveProfile={handleSaveProfile}
      />

      <CourseVideoModal
        course={selectedVideoCourse}
        onClose={() => setSelectedVideoCourse(null)}
        onCompleteCourse={(_courseId) => {
          setKnowledgePassport(prev => ({
            ...prev,
            totalSkillsMastered: prev.totalSkillsMastered + 1,
            totalHoursLearned: prev.totalHoursLearned + 3
          }));
        }}
      />

      <StepDetailModal
        step={selectedStepModal}
        onClose={() => setSelectedStepModal(null)}
        onMarkStepCompleted={handleMarkStepCompleted}
        onSkipStep={handleSkipStep}
        onReplaceResource={handleReplaceResource}
      />

      <RecoveryModeModal
        isOpen={isRecoveryOpen}
        onClose={() => setIsRecoveryOpen(false)}
        currentVersion={roadmapVersion}
        onAcceptReplan={handleAcceptReplan}
      />

      <AICoachDrawer
        isOpen={isAICoachOpen}
        onClose={() => setIsAICoachOpen(false)}
        onOpen={() => setIsAICoachOpen(true)}
        activeStep={selectedStepModal}
      />
    </div>
  );
}

export default App;
