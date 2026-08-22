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
  LearnerProfile,
  SundayRegistration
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
import { LanguageModal } from './components/LanguageModal';
import { LanguageProvider } from './context/LanguageContext';
import { SundayArenaView } from './components/SundayArenaView';

const SHOWCASES: ShowcaseDomain[] = [SOFTWARE_OOPS_DOMAIN, UIUX_DESIGN_DOMAIN];

function MainAppContent() {
  const [selectedDomain, setSelectedDomain] = useState<ShowcaseDomain>(SOFTWARE_OOPS_DOMAIN);
  const [activeTab, setActiveTab] = useState<'landing' | 'compiler' | 'diagnostic' | 'roadmap' | 'simulator' | 'passport' | 'sunday-arena'>('landing');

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

  // Sunday Challenge Registration State
  const [sundayRegistration, setSundayRegistration] = useState<SundayRegistration | null>(() => {
    try {
      const saved = localStorage.getItem('edulearn_sunday_registration');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const handleSaveSundayRegistration = (reg: SundayRegistration) => {
    setSundayRegistration(reg);
    try {
      localStorage.setItem('edulearn_sunday_registration', JSON.stringify(reg));
    } catch (e) {
      console.warn('Error saving sunday registration:', e);
    }
  };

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

  // Adaptive Replan Execution
  const handleAcceptReplan = (newVersion: RoadmapVersion, _log: ReplanLog) => {
    setRoadmapVersion(newVersion);
  };


  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300 antialiased pb-24">
      {/* Pop-up Language Selection Modal on Entrance */}
      <LanguageModal />

      {/* Main Top Header Navbar */}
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

      {/* Main Views Switching Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-6">
        {activeTab === 'landing' && (
          <LandingHero
            selectedDomain={selectedDomain}
            onSelectDomain={handleSelectDomain}
            showcases={SHOWCASES}
            onStartCompiler={() => setActiveTab('compiler')}
            onViewRoadmap={() => setActiveTab('roadmap')}
            onPlayCourse={handlePlayCourse}
          />
        )}

        {activeTab === 'compiler' && (
          <GoalCompilerView
            initialContract={currentGoalContract}
            onApproveContract={handleApproveGoalContract}
          />
        )}

        {activeTab === 'diagnostic' && (
          <DiagnosticView
            domain={selectedDomain}
            onCompleteDiagnostic={handleCompleteDiagnostic}
          />
        )}

        {activeTab === 'roadmap' && (
          <RoadmapView
            roadmapVersion={roadmapVersion}
            skills={skills}
            searchQuery={searchQuery}
            onOpenStepModal={(step) => setSelectedStepModal(step)}
            onMarkStepCompleted={handleMarkStepCompleted}
            onSkipStep={handleSkipStep}
            onOpenRecovery={() => setIsRecoveryOpen(true)}
            onPlayCourse={handlePlayCourse}
          />
        )}

        {activeTab === 'simulator' && (
          <PathSimulatorView
            roadmapVersion={roadmapVersion}
            currentGoalContract={currentGoalContract}
          />
        )}

        {activeTab === 'passport' && (
          <KnowledgePassportView
            passport={knowledgePassport}
            userProfile={userProfile}
          />
        )}

        {activeTab === 'sunday-arena' && (
          <SundayArenaView
            userProfile={userProfile}
            registration={sundayRegistration}
            onSaveRegistration={handleSaveSundayRegistration}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}
      </main>

      {/* App Footer */}
      <footer className="max-w-7xl mx-auto px-4 sm:px-8 py-8 border-t border-slate-200/80 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-fitPurple text-white flex items-center justify-center font-bold text-xs">
              E
            </div>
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

export function App() {
  return (
    <LanguageProvider>
      <MainAppContent />
    </LanguageProvider>
  );
}

export default App;
