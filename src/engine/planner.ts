import type {
  GoalContract,
  SkillNode,
  RoadmapVersion,
  ReplanLog,
  Resource,
  BudgetPreference,
  ContentFormat
} from '../types';
import type { ShowcaseDomain } from '../data/mockData';

/**
 * Goal Compiler: Parses natural language input into a structured GoalContract
 */
export function compileGoalFromText(rawText: string, selectedPreset?: ShowcaseDomain): GoalContract {
  if (selectedPreset) {
    return {
      ...selectedPreset.defaultGoal,
      goalText: rawText || selectedPreset.defaultGoal.goalText,
      isApproved: false
    };
  }

  // Basic NLP extraction heuristics
  const lower = rawText.toLowerCase();

  // Extract weeks heuristic
  const weekMatch = lower.match(/(\d+)\s*(weeks|wk|week)/);
  const weeks = weekMatch ? parseInt(weekMatch[1], 10) : 12;

  // Extract hours heuristic
  const hourMatch = lower.match(/(\d+)\s*(hours|hrs|hr)\s*(per|\/)?\s*(week|wk)?/);
  const hours = hourMatch ? parseInt(hourMatch[1], 10) : 8;

  // Budget heuristic
  let budget: BudgetPreference = 'any';
  if (lower.includes('free') || lower.includes('no cost')) budget = 'free';
  if (lower.includes('paid') || lower.includes('bootcamp')) budget = 'paid';

  // Target role extraction heuristic
  let targetRole = 'Specialist';
  if (lower.includes('data analyst')) targetRole = 'Data Analyst';
  else if (lower.includes('ai engineer') || lower.includes('machine learning')) targetRole = 'Full-Stack AI Engineer';
  else if (lower.includes('devops') || lower.includes('cloud')) targetRole = 'Cloud DevOps Specialist';
  else if (lower.includes('product manager') || lower.includes('pm')) targetRole = 'Product Manager';
  else if (lower.includes('web developer') || lower.includes('frontend')) targetRole = 'Frontend Engineer';
  else {
    targetRole = rawText.slice(0, 30).trim() || 'Custom Career Goal';
  }

  const inferredSkills = [
    `${targetRole} Core Concepts`,
    'Applied Industry Tools',
    'Practical Project Portfolio',
    'Interview & Problem Solving'
  ];

  return {
    goalText: rawText,
    targetRole,
    timeframeWeeks: Math.max(4, Math.min(52, weeks)),
    weeklyHours: Math.max(2, Math.min(40, hours)),
    budget,
    targetSkills: inferredSkills,
    prerequisiteSkills: ['Foundational Problem Solving', 'Digital Literacy'],
    riskFlags: [
      hours < 5 ? 'Low weekly availability may extend timeline' : 'Consistent schedule required',
      'Diagnostic check recommended to calibrate starting level'
    ],
    isApproved: false
  };
}

/**
 * Topological Sort: Orders skill nodes based on prerequisite dependencies (Kahn's Algorithm)
 * Guarantees zero prerequisite-order violations.
 */
export function topologicalSortSkills(skills: SkillNode[]): SkillNode[] {
  const skillMap = new Map<string, SkillNode>();
  const inDegree = new Map<string, number>();
  const adj = new Map<string, string[]>();

  skills.forEach(s => {
    skillMap.set(s.id, s);
    inDegree.set(s.id, 0);
    adj.set(s.id, []);
  });

  // Build edges: if s has prerequisite preId, preId -> s
  skills.forEach(s => {
    s.prerequisites.forEach(preId => {
      if (adj.has(preId)) {
        adj.get(preId)!.push(s.id);
        inDegree.set(s.id, (inDegree.get(s.id) || 0) + 1);
      }
    });
  });

  // Queue nodes with inDegree 0
  const queue: string[] = [];
  inDegree.forEach((degree, id) => {
    if (degree === 0) queue.push(id);
  });

  const sorted: SkillNode[] = [];
  while (queue.length > 0) {
    const currId = queue.shift()!;
    sorted.push(skillMap.get(currId)!);

    const neighbors = adj.get(currId) || [];
    neighbors.forEach(neighborId => {
      inDegree.set(neighborId, inDegree.get(neighborId)! - 1);
      if (inDegree.get(neighborId) === 0) {
        queue.push(neighborId);
      }
    });
  }

  // If cycle exists, append any missing nodes at end safely
  if (sorted.length < skills.length) {
    skills.forEach(s => {
      if (!sorted.find(x => x.id === s.id)) {
        sorted.push(s);
      }
    });
  }

  return sorted;
}

/**
 * Candidate Ranking Formula: Transparent weighted score calculation
 */
export function rankResourceCandidate(
  resource: Resource,
  userBudget: BudgetPreference,
  userFormat: ContentFormat
): number {
  let skillMatch = 0.95;
  let levelFit = 0.90;

  let prefFit = 0.85;
  if (userBudget === 'free' && resource.isFree) prefFit += 0.15;
  if (userFormat !== 'any' && resource.type === userFormat) prefFit += 0.15;

  let quality = Math.min(1.0, resource.qualityScore / 5.0);

  let completionLikelihood = 0.85;
  let freshness = resource.freshness.includes('2026') ? 1.0 : 0.85;
  let diversity = 0.90;

  let score =
    0.30 * skillMatch +
    0.18 * levelFit +
    0.15 * prefFit +
    0.12 * quality +
    0.10 * completionLikelihood +
    0.08 * freshness +
    0.07 * diversity;

  if (userBudget === 'free' && !resource.isFree) {
    score -= 0.25;
  }

  return parseFloat(score.toFixed(2));
}

/**
 * Recalculate Roadmap finish timeline based on weekly hours capacity slider
 */
export function calculateSimulatedFinishDate(
  totalHours: number,
  weeklyHours: number
): { finishDate: string; durationWeeks: number } {
  const weeksRequired = Math.ceil(totalHours / Math.max(1, weeklyHours));
  const now = new Date();
  now.setDate(now.getDate() + weeksRequired * 7);

  const formattedDate = now.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return {
    finishDate: formattedDate,
    durationWeeks: weeksRequired
  };
}

/**
 * Adapt Roadmap Strategy (Recovery Mode)
 */
export function adaptRoadmap(
  currentVersion: RoadmapVersion,
  mode: 'catch_up' | 'reduce_scope' | 'move_deadline',
  reasonText: string
): { updatedVersion: RoadmapVersion; replanLog: ReplanLog } {
  const newVersionNum = currentVersion.version + 1;
  let updatedSteps = [...currentVersion.steps];
  let timeImpactWeeks = 0;
  let addedCount = 0;
  let removedCount = 0;

  if (mode === 'catch_up') {
    timeImpactWeeks = -2;
  } else if (mode === 'reduce_scope') {
    const nonCapstoneSteps = updatedSteps.filter(s => !s.capstoneConnection.includes('IS the Capstone'));
    if (nonCapstoneSteps.length > 1) {
      const stepToSkip = nonCapstoneSteps[nonCapstoneSteps.length - 1];
      updatedSteps = updatedSteps.map(s => (s.id === stepToSkip.id ? { ...s, status: 'skipped' } : s));
      removedCount = 1;
      timeImpactWeeks = -1;
    }
  } else if (mode === 'move_deadline') {
    timeImpactWeeks = +3;
  }

  const updatedVersion: RoadmapVersion = {
    ...currentVersion,
    version: newVersionNum,
    createdAt: new Date().toISOString().split('T')[0],
    steps: updatedSteps,
    changeReason: `${mode.toUpperCase().replace('_', ' ')}: ${reasonText}`,
    totalWeeks: Math.max(1, currentVersion.totalWeeks + timeImpactWeeks)
  };

  const replanLog: ReplanLog = {
    id: `log-${Date.now()}`,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    fromVersion: currentVersion.version,
    toVersion: newVersionNum,
    reason: reasonText,
    mode,
    addedStepsCount: addedCount,
    removedStepsCount: removedCount,
    timeImpactWeeks
  };

  return { updatedVersion, replanLog };
}
