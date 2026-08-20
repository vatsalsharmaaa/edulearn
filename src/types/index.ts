export type BudgetPreference = 'free' | 'paid' | 'any';
export type ContentFormat = 'video' | 'interactive' | 'reading' | 'project' | 'any';

export interface LearnerProfile {
  id: string;
  name: string;
  age: number;
  email: string;
  college: string;
  educationLevel: string; // e.g. "B.Tech Computer Science" or "Undergraduate"
  role: string; // Target Role
  weeklyHours: number;
  targetTimelineWeeks: number;
  budgetPreference: BudgetPreference;
  preferredFormat: ContentFormat;
  language: string;
  avatarEmoji?: string;
  createdAt: string;
}

export interface GoalContract {
  goalText: string;
  targetRole: string;
  timeframeWeeks: number;
  weeklyHours: number;
  budget: BudgetPreference;
  targetSkills: string[];
  prerequisiteSkills: string[];
  riskFlags: string[];
  isApproved: boolean;
}

export type SkillStatus = 'mastered' | 'active' | 'ready' | 'locked';

export interface SkillNode {
  id: string;
  name: string;
  category: string;
  description: string;
  prerequisites: string[]; // skill IDs
  status: SkillStatus;
  confidence: number; // 0 to 100
  estimatedHours: number;
}

export interface Resource {
  id: string;
  title: string;
  type: 'video' | 'course' | 'interactive' | 'article' | 'project';
  provider: string;
  url: string;
  durationHours: number;
  isFree: boolean;
  qualityScore: number; // 4.0 - 5.0
  freshness: string;
  accessibility: string[];
}

export interface RoadmapStep {
  id: string;
  skillId: string;
  title: string;
  phase: number;
  phaseName: string;
  milestoneId: string;
  milestoneTitle: string;
  order: number;
  status: 'completed' | 'in_progress' | 'upcoming' | 'skipped';
  primaryResource: Resource;
  alternativeResources: Resource[];
  whyThis: string;
  whyNow: string;
  whatYouWillDo: string;
  whatProvesMastery: string;
  capstoneConnection: string;
  completedAt?: string;
  userRating?: number; // 1 to 5
}

export interface Milestone {
  id: string;
  title: string;
  description: string;
  phase: number;
  isCapstone: boolean;
  stepIds: string[];
}

export interface RoadmapVersion {
  version: number;
  createdAt: string;
  steps: RoadmapStep[];
  changeReason: string;
  totalWeeks: number;
  weeklyHours: number;
}

export interface DiagnosticQuestion {
  id: string;
  skillId: string;
  skillName: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  canChallengeOut?: boolean;
}

export interface ReplanLog {
  id: string;
  timestamp: string;
  fromVersion: number;
  toVersion: number;
  reason: string;
  mode: 'catch_up' | 'reduce_scope' | 'move_deadline' | 'custom';
  addedStepsCount: number;
  removedStepsCount: number;
  timeImpactWeeks: number;
}

export interface VerifiedProject {
  id: string;
  title: string;
  skillName: string;
  completedAt: string;
  evidenceUrl?: string;
  feedback?: string;
}

export interface SkillBadge {
  id: string;
  title: string;
  iconName: string;
  description: string;
  dateEarned: string;
}

export interface KnowledgePassport {
  totalSkillsMastered: number;
  totalHoursLearned: number;
  skillScores: Record<string, number>; // skillId -> confidence %
  verifiedProjects: VerifiedProject[];
  badges: SkillBadge[];
}

export interface AIChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  suggestedAction?: {
    type: 'replan' | 'view_step' | 'take_quiz';
    payload?: any;
    label: string;
  };
}
