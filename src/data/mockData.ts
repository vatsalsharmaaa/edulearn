import type {
  GoalContract,
  SkillNode,
  RoadmapStep,
  Milestone,
  DiagnosticQuestion,
  KnowledgePassport,
  GenuineCourse,
  SundayQuizQuestion,
  SundayLeaderboardEntry
} from '../types';
import type { VideoCourseInfo } from '../components/CourseVideoModal';

export interface ShowcaseDomain {
  id: string;
  name: string;
  badge: string;
  description: string;
  defaultGoal: GoalContract;
  skills: SkillNode[];
  milestones: Milestone[];
  steps: RoadmapStep[];
  diagnostics: DiagnosticQuestion[];
  capstoneTitle: string;
  capstoneDescription: string;
}

export const MOCK_VIDEO_COURSES: Record<string, VideoCourseInfo> = {
  'python-oops': {
    id: 'python-oops',
    title: 'Python OOPs & System Design Masterclass',
    category: 'Software Engineering',
    duration: '2.5 Hours',
    modulesCount: 12,
    instructor: 'Dr. Aris Thorne (Ex-Google Lead Engineer)',
    thumbnailUrl: '/edu_student_laptop.jpg',
    description: 'Learn Object-Oriented Programming from scratch. Understand encapsulation, polymorphism, inheritance, and SOLID principles with live interactive Python code exercises.',
    chapters: [
      { id: 'ch-1', title: 'Introduction to Classes & Object State', duration: '15:20', isCompleted: true },
      { id: 'ch-2', title: 'Encapsulation: Private Attributes & Getters', duration: '22:45', isCompleted: true },
      { id: 'ch-3', title: 'Inheritance & Abstract Base Classes', duration: '18:10', isCompleted: false },
      { id: 'ch-4', title: 'Polymorphism & Interface Contracts', duration: '25:00', isCompleted: false },
      { id: 'ch-5', title: 'SOLID Design Patterns & Microservice Architecture', duration: '30:15', isCompleted: false }
    ],
    quizQuestion: {
      question: 'Which OOP principle ensures internal class state is protected from external illegal mutations?',
      options: ['Inheritance', 'Encapsulation', 'Polymorphism', 'Hoisting'],
      correctIndex: 1,
      explanation: 'Encapsulation restricts direct access to internal state variables, requiring mutations to go through validated methods or property setters.'
    }
  },
  'uiux-figma': {
    id: 'uiux-figma',
    title: 'UI/UX Figma Design System Masterclass',
    category: 'Product Design',
    duration: '3.0 Hours',
    modulesCount: 16,
    instructor: 'Maya Lin (Senior UX Lead)',
    thumbnailUrl: '/edu_designer_workspace.jpg',
    description: 'Master Figma Auto Layout, Design Tokens, Micro-Animations, and Prototyping workflows to build responsive iOS and web design systems.',
    chapters: [
      { id: 'ch-1', title: 'Figma Auto Layout 5.0 Foundations', duration: '18:00', isCompleted: true },
      { id: 'ch-2', title: 'Creating Design Tokens & Typography Scales', duration: '24:30', isCompleted: false },
      { id: 'ch-3', title: 'Interactive Component Variants & Micro-Interactions', duration: '28:15', isCompleted: false },
      { id: 'ch-4', title: 'Publishing Case Studies to Behance & Notion', duration: '32:00', isCompleted: false }
    ],
    quizQuestion: {
      question: 'What is the primary benefit of using Figma Design Tokens?',
      options: ['Reduces GPU memory', 'Ensures consistent color, spacing, and typography across all design files', 'Compiles code to C++', 'Replaces SVG icons'],
      correctIndex: 1,
      explanation: 'Design tokens act as central variables for color, font size, and layout padding across team design files.'
    }
  }
};

// Domain 1: Software & OOPs Engineering
export const SOFTWARE_OOPS_DOMAIN: ShowcaseDomain = {
  id: 'software-oops',
  name: 'Software Engineering & OOPs Mastery',
  badge: 'Popular Track',
  description: 'Master Object-Oriented Programming (Python/Java), Data Structures, Design Patterns, and Modular Software Systems.',
  capstoneTitle: 'Production E-Commerce Microservice & Object-Oriented System Architecture',
  capstoneDescription: 'Build a modular Python/Java application incorporating SOLID principles, design patterns (Factory, Observer, Singleton), unit tests, and relational databases.',
  defaultGoal: {
    goalText: 'I want to master Object-Oriented Programming and Data Structures in 12 weeks spending 8 hours/week building software projects.',
    targetRole: 'Software Engineer (OOPs & Systems)',
    timeframeWeeks: 12,
    weeklyHours: 8,
    budget: 'free',
    targetSkills: ['Programming Foundations', 'Object-Oriented Programming (OOPs)', 'Data Structures & Algorithms', 'Design Patterns & SOLID', 'System Design Foundations'],
    prerequisiteSkills: ['Basic Computer Literacy', 'Elementary Logic'],
    riskFlags: ['Requires consistent hands-on coding practice', 'OOPs concepts require building mini project modules'],
    isApproved: false,
  },
  skills: [
    {
      id: 'prog-basics',
      name: 'Programming & Logic Foundations',
      category: 'Foundations',
      description: 'Variables, loops, control structures, functions, and memory basics.',
      prerequisites: [],
      status: 'mastered',
      confidence: 90,
      estimatedHours: 8
    },
    {
      id: 'oops-core',
      name: 'Object-Oriented Programming (OOPs)',
      category: 'Core Engineering',
      description: 'Classes, Objects, Inheritance, Polymorphism, Encapsulation, and Abstraction.',
      prerequisites: ['prog-basics'],
      status: 'active',
      confidence: 65,
      estimatedHours: 16
    },
    {
      id: 'dsa-fundamentals',
      name: 'Data Structures (Arrays, Trees, Graphs)',
      category: 'Core Engineering',
      description: 'Arrays, Linked Lists, Stacks, Queues, Trees, Binary Search, and Sorting Algorithms.',
      prerequisites: ['oops-core'],
      status: 'ready',
      confidence: 35,
      estimatedHours: 20
    },
    {
      id: 'solid-patterns',
      name: 'SOLID Principles & Design Patterns',
      category: 'Advanced Software Design',
      description: 'Single Responsibility, Open-Closed, Factory Pattern, Observer Pattern, Singleton.',
      prerequisites: ['oops-core'],
      status: 'locked',
      confidence: 0,
      estimatedHours: 14
    },
    {
      id: 'system-capstone',
      name: 'Capstone: Production OOPs Software Project',
      category: 'Portfolio Capstone',
      description: 'Fully documented object-oriented software system with unit tests and UML architecture diagrams.',
      prerequisites: ['oops-core', 'dsa-fundamentals', 'solid-patterns'],
      status: 'locked',
      confidence: 0,
      estimatedHours: 18
    }
  ],
  milestones: [
    {
      id: 'sw-m1',
      title: 'Milestone 1: Programming Logic & Function Architecture',
      description: 'Master clean code principles, function decomposition, and basic data types.',
      phase: 1,
      isCapstone: false,
      stepIds: ['sw-step-1']
    },
    {
      id: 'sw-m2',
      title: 'Milestone 2: Deep OOPs (Inheritance, Polymorphism & Abstraction)',
      description: 'Build real-world class hierarchies with encapsulation, interfaces, and polymorphism.',
      phase: 2,
      isCapstone: false,
      stepIds: ['sw-step-2', 'sw-step-3']
    },
    {
      id: 'sw-m3',
      title: 'Milestone 3: Data Structures & System Efficiency',
      description: 'Implement stacks, queues, binary search trees, and analyze Big-O complexity.',
      phase: 3,
      isCapstone: false,
      stepIds: ['sw-step-4']
    },
    {
      id: 'sw-m4',
      title: 'Milestone 4: Capstone System Polish & Code Review',
      description: 'Architect a production-ready modular application adhering to SOLID design patterns.',
      phase: 4,
      isCapstone: true,
      stepIds: ['sw-step-5']
    }
  ],
  steps: [
    {
      id: 'sw-step-1',
      skillId: 'prog-basics',
      title: 'Programming Logic & Algorithmic Thinking',
      phase: 1,
      phaseName: 'Phase 1: Logic & Syntax',
      milestoneId: 'sw-m1',
      milestoneTitle: 'Milestone 1: Programming Logic & Function Architecture',
      order: 1,
      status: 'completed',
      whyThis: 'Fundamental logic building blocks (loops, conditionals, functions) are essential before defining custom objects.',
      whyNow: 'Establishes coding rhythm and syntax confidence.',
      whatYouWillDo: 'Write modular functions to process data arrays, handle errors gracefully, and format output strings.',
      whatProvesMastery: 'Solve 5 logic puzzles and pass the function scope diagnostic check.',
      capstoneConnection: 'Provides utility functions used throughout the final capstone project.',
      primaryResource: {
        id: 'r-sw-1',
        title: 'Python & CS Logic Masterclass',
        type: 'interactive',
        provider: 'freeCodeCamp / Codecademy',
        url: 'https://freecodecamp.org',
        durationHours: 8,
        isFree: true,
        qualityScore: 4.9,
        freshness: '2026 Updated',
        accessibility: ['Interactive Code Editor', 'Subtitles', 'High Contrast']
      },
      alternativeResources: []
    },
    {
      id: 'sw-step-2',
      skillId: 'oops-core',
      title: 'Classes, Objects, & Encapsulation',
      phase: 2,
      phaseName: 'Phase 2: Object-Oriented Architecture',
      milestoneId: 'sw-m2',
      milestoneTitle: 'Milestone 2: Deep OOPs (Inheritance, Polymorphism & Abstraction)',
      order: 2,
      status: 'in_progress',
      whyThis: 'Encapsulation protects class state by preventing arbitrary external mutations.',
      whyNow: 'Builds directly on functions by wrapping data state and behavior into reusable class definitions.',
      whatYouWillDo: 'Define custom classes with private attributes, getter/setter properties, and constructor initialization.',
      whatProvesMastery: 'Build a Banking System class model with deposit, withdrawal, and validation rules.',
      capstoneConnection: 'Forms the domain entity models (User, Product, Order) in your Capstone application.',
      primaryResource: {
        id: 'r-sw-2',
        title: 'Object-Oriented Programming (OOPs) Fundamentals',
        type: 'interactive',
        provider: 'EduLearn Code Lab',
        url: 'https://edulearn.org/oops',
        durationHours: 10,
        isFree: true,
        qualityScore: 4.95,
        freshness: '2026 Updated',
        accessibility: ['Interactive Playground', 'Visual Diagrams']
      },
      alternativeResources: []
    },
    {
      id: 'sw-step-3',
      skillId: 'oops-core',
      title: 'Inheritance, Interfaces, & Polymorphism',
      phase: 2,
      phaseName: 'Phase 2: Object-Oriented Architecture',
      milestoneId: 'sw-m2',
      milestoneTitle: 'Milestone 2: Deep OOPs (Inheritance, Polymorphism & Abstraction)',
      order: 3,
      status: 'upcoming',
      whyThis: 'Polymorphism allows treating different derived object types uniformly through a shared interface.',
      whyNow: 'Required to build extensible software systems where new features can be added without modifying existing code.',
      whatYouWillDo: 'Implement abstract base classes, interface contracts, and method overriding.',
      whatProvesMastery: 'Build a Payment Processor supporting Credit Card, PayPal, and Crypto through a single payment interface.',
      capstoneConnection: 'Used to handle multiple payment and notification handlers in the Capstone.',
      primaryResource: {
        id: 'r-sw-3',
        title: 'Polymorphism & Abstraction Deep Dive',
        type: 'video',
        provider: 'Coursera / MIT OpenCourseWare',
        url: 'https://coursera.org',
        durationHours: 8,
        isFree: true,
        qualityScore: 4.85,
        freshness: '2026 Updated',
        accessibility: ['Captions', 'Transcripts']
      },
      alternativeResources: []
    },
    {
      id: 'sw-step-4',
      skillId: 'dsa-fundamentals',
      title: 'Data Structures: Stacks, Queues, & Binary Search Trees',
      phase: 3,
      phaseName: 'Phase 3: Algorithms & Performance',
      milestoneId: 'sw-m3',
      milestoneTitle: 'Milestone 3: Data Structures & System Efficiency',
      order: 4,
      status: 'upcoming',
      whyThis: 'Choosing the optimal data structure reduces algorithm time complexity from O(N^2) to O(log N).',
      whyNow: 'Applies your OOPs knowledge to implement custom data structure nodes and traversal algorithms.',
      whatYouWillDo: 'Build custom Stack and Queue classes, implement Binary Search Tree traversal, and analyze Big-O limits.',
      whatProvesMastery: 'Solve 3 LeetCode Medium data structure problems with optimal time complexity.',
      capstoneConnection: 'Powers fast in-memory indexing and event queue processing in the Capstone.',
      primaryResource: {
        id: 'r-sw-4',
        title: 'Data Structures & Algorithms Visualized',
        type: 'course',
        provider: 'CS50 / VisuAlgo',
        url: 'https://visualgo.net',
        durationHours: 12,
        isFree: true,
        qualityScore: 4.9,
        freshness: '2026 Updated',
        accessibility: ['Visual Animations', 'Code Samples']
      },
      alternativeResources: []
    },
    {
      id: 'sw-step-5',
      skillId: 'system-capstone',
      title: 'Capstone: E-Commerce Microservice System Architecture',
      phase: 4,
      phaseName: 'Phase 4: Capstone Launch',
      milestoneId: 'sw-m4',
      milestoneTitle: 'Milestone 4: Capstone Portfolio & Code Review',
      order: 5,
      status: 'upcoming',
      whyThis: 'The definitive proof of software engineering competency evaluated during technical interviews.',
      whyNow: 'Combines every skill learned into a published, well-architected GitHub portfolio project.',
      whatYouWillDo: 'Architect a modular software application with OOPs design patterns, complete unit test suite, and README documentation.',
      whatProvesMastery: 'Peer-reviewed repository approval, 90%+ test coverage, and Knowledge Passport certification badge.',
      capstoneConnection: 'This IS the final Capstone Project!',
      primaryResource: {
        id: 'r-sw-5',
        title: 'Software Engineering Capstone Kit & Rubric',
        type: 'project',
        provider: 'EduLearn Software Lab',
        url: 'https://github.com',
        durationHours: 18,
        isFree: true,
        qualityScore: 5.0,
        freshness: '2026 Updated',
        accessibility: ['Full Rubric', 'Starter Code']
      },
      alternativeResources: []
    }
  ],
  diagnostics: [
    {
      id: 'sw-d-1',
      skillId: 'prog-basics',
      skillName: 'Programming Foundations',
      question: 'Which concept ensures variable data is only accessible within the function block where it is declared?',
      options: ['Global Scope', 'Local Scope / Function Scope', 'Hoisting', 'Inheritance'],
      correctAnswerIndex: 1,
      explanation: 'Local scope restricts variable access to the specific block or function where it is declared.',
      canChallengeOut: true
    },
    {
      id: 'sw-d-2',
      skillId: 'oops-core',
      skillName: 'Object-Oriented Programming (OOPs)',
      question: 'Which OOP pillar bundles data fields and methods together while restricting direct access to internal object state?',
      options: ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'],
      correctAnswerIndex: 2,
      explanation: 'Encapsulation hides private implementation details and exposes safe public getter/setter interfaces.',
      canChallengeOut: true
    },
    {
      id: 'sw-d-3',
      skillId: 'oops-core',
      skillName: 'Object-Oriented Programming (OOPs)',
      question: 'What happens when a child class defines a method with the exact same signature as a method in its parent class?',
      options: ['Method Overloading', 'Method Overriding', 'Syntax Error', 'Deadlock'],
      correctAnswerIndex: 1,
      explanation: 'Method Overriding allows a derived child class to provide a specific implementation of a method declared in its base parent class.',
      canChallengeOut: false
    }
  ]
};

// Domain 2: UI/UX & Product Design
export const UIUX_DESIGN_DOMAIN: ShowcaseDomain = {
  id: 'uiux-design',
  name: 'UI/UX & Digital Product Design',
  badge: 'Creative Track',
  description: 'Master User Research, Wireframing in Figma, Design Systems, Usability Testing, and Interactive Prototyping.',
  capstoneTitle: 'End-to-End Mobile App UI/UX Portfolio Case Study',
  capstoneDescription: 'Conduct user research, design wireframes, create a scalable Figma design system, test interactive prototypes, and publish a case study on Behance/Dribbble.',
  defaultGoal: {
    goalText: 'I want to become a UI/UX Product Designer in 10 weeks spending 6 hours per week creating portfolio projects.',
    targetRole: 'UI/UX Product Designer',
    timeframeWeeks: 10,
    weeklyHours: 6,
    budget: 'free',
    targetSkills: ['User Research & Personas', 'Information Architecture', 'Figma Prototyping & Layout', 'Design Systems & Tokens', 'Usability Testing'],
    prerequisiteSkills: ['Basic Design Sensitivity', 'Digital Tool Literacy'],
    riskFlags: ['Requires creating visual artifacts in Figma'],
    isApproved: false,
  },
  skills: [
    { id: 'user-research', name: 'User Research & Personas', category: 'Research', description: 'Interviews, empathy maps, journey mapping.', prerequisites: [], status: 'mastered', confidence: 85, estimatedHours: 6 },
    { id: 'wireframing-figma', name: 'Figma Layout & Wireframing', category: 'Visual Interface', description: 'Auto layout, constraints, low-fi wireframes.', prerequisites: ['user-research'], status: 'active', confidence: 70, estimatedHours: 12 },
    { id: 'design-systems', name: 'Design Tokens & UI Component Libraries', category: 'Design Systems', description: 'Typography, color palettes, reusable components.', prerequisites: ['wireframing-figma'], status: 'ready', confidence: 40, estimatedHours: 10 },
    { id: 'interactive-proto', name: 'Interactive Micro-Animations & Prototyping', category: 'Prototyping', description: 'Smart animate, interactive variants, transitions.', prerequisites: ['design-systems'], status: 'locked', confidence: 0, estimatedHours: 12 },
    { id: 'ux-capstone', name: 'Capstone: Published Figma Portfolio Case Study', category: 'Portfolio Capstone', description: 'Complete case study ready for recruiter portfolio review.', prerequisites: ['interactive-proto'], status: 'locked', confidence: 0, estimatedHours: 16 }
  ],
  milestones: [
    { id: 'ux-m1', title: 'Milestone 1: User Discovery & Journey Mapping', description: 'Conduct user interviews and build journey maps.', phase: 1, isCapstone: false, stepIds: ['ux-step-1'] },
    { id: 'ux-m2', title: 'Milestone 2: Figma Layout & UI Design Tokens', description: 'Build component libraries with Figma Auto Layout.', phase: 2, isCapstone: false, stepIds: ['ux-step-2'] },
    { id: 'ux-m3', title: 'Milestone 3: Interactive Prototyping & Usability QA', description: 'Add micro-interactions and run usability tests.', phase: 3, isCapstone: false, stepIds: ['ux-step-3'] },
    { id: 'ux-m4', title: 'Milestone 4: Case Study Portfolio Publication', description: 'Publish case study on Behance and Notion portfolio.', phase: 4, isCapstone: true, stepIds: ['ux-step-4'] }
  ],
  steps: [
    {
      id: 'ux-step-1',
      skillId: 'wireframing-figma',
      title: 'Figma Foundations: Auto Layout & Components',
      phase: 1,
      phaseName: 'Phase 1: Visual Design Systems',
      milestoneId: 'ux-m1',
      milestoneTitle: 'Milestone 1: User Discovery & Journey Mapping',
      order: 1,
      status: 'in_progress',
      whyThis: 'Auto Layout is essential for responsive mobile and web interfaces.',
      whyNow: 'Establishes technical speed in Figma before building complex prototypes.',
      whatYouWillDo: 'Build responsive cards, navigation bars, and buttons using auto layout constraints.',
      whatProvesMastery: 'Replicate 3 production app screens in Figma with zero fixed-pixel breakages.',
      capstoneConnection: 'Powers the component library of your final mobile app case study.',
      primaryResource: { id: 'r-ux-1', title: 'Figma Auto Layout Masterclass 2026', type: 'interactive', provider: 'Figma Official / YouTube', url: 'https://figma.com', durationHours: 6, isFree: true, qualityScore: 4.9, freshness: '2026 Updated', accessibility: ['Subtitles'] },
      alternativeResources: []
    },
    {
      id: 'ux-step-2',
      skillId: 'design-systems',
      title: 'Building Scalable UI Design Token Systems',
      phase: 2,
      phaseName: 'Phase 2: Component Libraries',
      milestoneId: 'ux-m2',
      milestoneTitle: 'Milestone 2: Figma Layout & UI Design Tokens',
      order: 2,
      status: 'upcoming',
      whyThis: 'Design tokens ensure color, typography, and spacing consistency across all screens.',
      whyNow: 'Follows wireframing so you can style components systematically.',
      whatYouWillDo: 'Define color variables, type scales, and component variants in Figma.',
      whatProvesMastery: 'Publish a Figma UI kit with 15+ interactive variants.',
      capstoneConnection: 'Establishes the design system for your Capstone mobile app project.',
      primaryResource: { id: 'r-ux-2', title: 'Design Systems from Scratch in Figma', type: 'video', provider: 'DesignCourse', url: 'https://youtube.com', durationHours: 8, isFree: true, qualityScore: 4.85, freshness: '2026 Updated', accessibility: ['Captions'] },
      alternativeResources: []
    },
    {
      id: 'ux-step-3',
      skillId: 'interactive-proto',
      title: 'Interactive Micro-Animations & Smart Animate',
      phase: 3,
      phaseName: 'Phase 3: Interactive Prototypes',
      milestoneId: 'ux-m3',
      milestoneTitle: 'Milestone 3: Interactive Prototyping & Usability QA',
      order: 3,
      status: 'upcoming',
      whyThis: 'Interactive prototypes allow testing user flows without writing code.',
      whyNow: 'Applies your completed UI screens into a clickable prototype.',
      whatYouWillDo: 'Connect screen transitions, modal overlays, and button micro-animations.',
      whatProvesMastery: 'Clickable prototype passing 5 user test task completions.',
      capstoneConnection: 'The interactive prototype embedded in your final portfolio case study.',
      primaryResource: { id: 'r-ux-3', title: 'Figma Advanced Prototyping & Animations', type: 'interactive', provider: 'UX Design Institute', url: 'https://uxdesigninstitute.com', durationHours: 8, isFree: true, qualityScore: 4.9, freshness: '2026 Updated', accessibility: ['Subtitles'] },
      alternativeResources: []
    },
    {
      id: 'ux-step-4',
      skillId: 'ux-capstone',
      title: 'Capstone: Published Figma Portfolio Case Study',
      phase: 4,
      phaseName: 'Phase 4: Case Study Polish',
      milestoneId: 'ux-m4',
      milestoneTitle: 'Milestone 4: Case Study Portfolio Publication',
      order: 4,
      status: 'upcoming',
      whyThis: 'Case studies demonstrate problem solving, user empathy, and visual polish to hiring design leads.',
      whyNow: 'Combines research, Figma designs, and prototypes into a publishable article.',
      whatYouWillDo: 'Write user problem statement, show low-fi to hi-fi progression, and link interactive Figma prototype.',
      whatProvesMastery: 'Published Behance/Notion case study link approved for Knowledge Passport badge.',
      capstoneConnection: 'The final Capstone portfolio project!',
      primaryResource: { id: 'r-ux-4', title: 'UI/UX Case Study Portfolio Template', type: 'project', provider: 'EduLearn Design Lab', url: 'https://behance.net', durationHours: 16, isFree: true, qualityScore: 5.0, freshness: '2026 Updated', accessibility: ['Full Rubric'] },
      alternativeResources: []
    }
  ],
  diagnostics: [
    { id: 'ux-d-1', skillId: 'user-research', skillName: 'User Research', question: 'What is the main goal of a User Journey Map?', options: ['Calculate server latency', 'Visualize user steps, emotions, and pain points across a goal', 'Pick color palettes', 'Write database SQL'], correctAnswerIndex: 1, explanation: 'Journey maps map out emotions and touchpoints across a user workflow.', canChallengeOut: true }
  ]
};

// Initial Knowledge Passport State
export const INITIAL_KNOWLEDGE_PASSPORT: KnowledgePassport = {
  totalSkillsMastered: 2,
  totalHoursLearned: 14,
  skillScores: {
    'prog-basics': 90,
    'oops-core': 65,
    'dsa-fundamentals': 35,
    'solid-patterns': 0,
    'system-capstone': 0
  },
  verifiedProjects: [
    {
      id: 'proj-1',
      title: 'Modular Logic & Function Library',
      skillName: 'Programming Foundations',
      completedAt: '2026-08-10',
      evidenceUrl: 'https://github.com/edulearn-demo/python-functions',
      feedback: 'Passed with 95% evaluation score. Clean function interfaces.'
    }
  ],
  badges: [
    {
      id: 'badge-1',
      title: 'OOPs Architecture Explorer',
      iconName: 'Code',
      description: 'Completed 5 class abstraction exercises with zero syntax errors.',
      dateEarned: '2026-08-15'
    },
    {
      id: 'badge-2',
      title: 'eGuru AI Copilot Champion',
      iconName: 'Sparkles',
      description: 'Consulted eGuru AI Copilot for OOPs and Figma layout recommendations.',
      dateEarned: '2026-08-18'
    }
  ]
};

// Real-Time Structured Genuine Courses Dataset
export const GENUINE_COURSES: GenuineCourse[] = [
  {
    id: 'cs50-harvard',
    title: 'CS50x: Introduction to Computer Science & C/Python',
    provider: 'edX / Harvard University',
    institution: 'Harvard University',
    rating: 4.9,
    studentsEnrolled: '4.2M Learners',
    duration: '12 Weeks (6-10 hrs/week)',
    modulesCount: 11,
    level: 'Beginner',
    track: 'software-oops',
    url: 'https://cs50.harvard.edu/x/',
    thumbnailUrl: '/edu_student_laptop.jpg',
    description: 'Harvard University entry-level course teaching algorithmic thinking, C memory management, Python OOPs, SQL relational databases, and web architecture.',
    syllabus: [
      'Week 0: Scratch & Algorithmic Logic',
      'Week 1: C Syntax, Data Types & Compilation',
      'Week 2: Arrays, Strings & Memory Allocation',
      'Week 3: Searching & Sorting Algorithms (O(N log N))',
      'Week 4: Pointers, Memory Leaks & Data Structures',
      'Week 5: Data Structures (Linked Lists, Trees, Hash Tables)',
      'Week 6: Python OOPs & High-Level Scripting',
      'Week 7: SQL Databases & Relational Queries',
      'Week 8: HTML, CSS & JavaScript Web Interfaces',
      'Week 9: Flask Web Framework & REST APIs',
      'Week 10: Capstone Software Engineering Project'
    ]
  },
  {
    id: 'mit-60001',
    title: 'MIT 6.0001: Intro to Computer Science & Python',
    provider: 'MIT OpenCourseWare',
    institution: 'MIT',
    rating: 4.9,
    studentsEnrolled: '1.8M Learners',
    duration: '9 Weeks (5 hrs/week)',
    modulesCount: 12,
    level: 'Beginner',
    track: 'software-oops',
    url: 'https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/',
    thumbnailUrl: '/edu_student_laptop.jpg',
    description: 'Official MIT curriculum covering Python computation, control flows, data structures, object-oriented programming, and algorithm complexity analysis.',
    syllabus: [
      'L1: Computation, Python Syntax & Variables',
      'L2: Branching & String Operations',
      'L3: Numerical Programs & Bisection Search',
      'L4: Functions & Abstraction Boundaries',
      'L5: Tuples, Lists, Mutation & Aliasing',
      'L6: Recursion & Dictionaries',
      'L7: Testing, Debugging & Exception Handling',
      'L8: Object-Oriented Programming (Classes & Methods)',
      'L9: Inheritance & Abstract Class Contracts',
      'L10: Program Efficiency & Big-O Notation',
      'L11: Memory & Searching/Sorting Algorithms'
    ]
  },
  {
    id: 'google-data-analytics',
    title: 'Google Data Analytics Professional Certificate',
    provider: 'Coursera / Google',
    institution: 'Google Career Certificates',
    rating: 4.8,
    studentsEnrolled: '1.5M Learners',
    duration: '10 Weeks (7 hrs/week)',
    modulesCount: 8,
    level: 'Beginner',
    track: 'uiux-design',
    url: 'https://www.coursera.org/professional-certificates/google-data-analytics',
    thumbnailUrl: '/edu_designer_workspace.jpg',
    description: 'Gain job-ready data analysis skills using SQL, R programming, Tableau visualization dashboarding, and spreadsheet data cleaning techniques.',
    syllabus: [
      'Course 1: Foundations: Data, Data, Everywhere',
      'Course 2: Ask Questions to Make Data-Driven Decisions',
      'Course 3: Prepare Data For Exploration (Relational SQL)',
      'Course 4: Process Data from Dirty to Clean',
      'Course 5: Analyze Data to Answer Questions (SQL & Excel)',
      'Course 6: Data Visualization with Tableau Dashboards',
      'Course 7: Data Analysis with R Programming',
      'Course 8: Google Data Analytics Capstone Case Study'
    ]
  },
  {
    id: 'meta-frontend-dev',
    title: 'Meta Front-End Developer Professional Certificate',
    provider: 'Coursera / Meta',
    institution: 'Meta (Facebook)',
    rating: 4.8,
    studentsEnrolled: '850K Learners',
    duration: '14 Weeks (6 hrs/week)',
    modulesCount: 9,
    level: 'Intermediate',
    track: 'uiux-design',
    url: 'https://www.coursera.org/professional-certificates/meta-front-end-developer',
    thumbnailUrl: '/edu_designer_workspace.jpg',
    description: 'Meta professional certificate covering HTML5/CSS3, JavaScript ES6+, React Component Architecture, Figma UI/UX Design Systems, and UX Research.',
    syllabus: [
      'Course 1: Introduction to Front-End Development',
      'Course 2: Programming with JavaScript (ES6+)',
      'Course 3: Version Control & Git Collaboration',
      'Course 4: HTML and CSS in depth (Flexbox & Grid)',
      'Course 5: React Basics & State Management',
      'Course 6: Advanced React & Custom Hooks',
      'Course 7: Principles of UX/UI Design & Figma Tokens',
      'Course 8: Front-End Developer Capstone Project'
    ]
  },
  {
    id: 'stanford-cs106b',
    title: 'Stanford CS106B: Programming Abstractions & C++',
    provider: 'Stanford Online',
    institution: 'Stanford University',
    rating: 4.9,
    studentsEnrolled: '950K Learners',
    duration: '10 Weeks (8 hrs/week)',
    modulesCount: 10,
    level: 'Advanced',
    track: 'software-oops',
    url: 'https://web.stanford.edu/class/cs106b/',
    thumbnailUrl: '/edu_student_laptop.jpg',
    description: 'Stanford University flagship engineering course focusing on advanced C++ object-oriented design, recursion, pointer manipulation, graphs, and memory management.',
    syllabus: [
      'L1: C++ Abstraction & Stanford Vector/Map Libraries',
      'L2: Algorithmic Efficiency & Big-O Analysis',
      'L3: Recursive Backtracking & Combinatorial Search',
      'L4: Pointers, Dynamic Allocation & Memory Leaks',
      'L5: Linked Lists & Custom Stack/Queue Implementations',
      'L6: Trees, Binary Search Trees & AVL Balancing',
      'L7: Priority Queues, Binary Heaps & Huffman Encoding',
      'L8: Graph Representation (Adjacency Lists/Matrices)',
      'L9: Dijkstra’s Shortest Path & Kruskal’s Minimum Spanning Tree',
      'L10: Capstone C++ Systems Engine'
    ]
  }
];

// Sunday Weekly Quiz Challenge Questions
export const SUNDAY_QUIZ_QUESTIONS: SundayQuizQuestion[] = [
  {
    id: 'sun-q1',
    trackId: 'software-oops',
    question: 'In Object-Oriented Software Engineering, which S.O.L.I.D principle states that derived classes must be completely substitutable for their base classes without altering program correctness?',
    codeSnippet: `class Rectangle:\n    def set_width(self, w): self.w = w\n    def set_height(self, h): self.h = h\n\nclass Square(Rectangle):\n    def set_width(self, w):\n        self.w = w\n        self.h = w # Violates substitution!`,
    options: [
      'Single Responsibility Principle (SRP)',
      'Open/Closed Principle (OCP)',
      'Liskov Substitution Principle (LSP)',
      'Interface Segregation Principle (ISP)'
    ],
    correctAnswerIndex: 2,
    explanation: 'Liskov Substitution Principle (LSP) mandates that subclasses must behave seamlessly in place of parent classes without breaking invariants.',
    difficulty: 'Hard'
  },
  {
    id: 'sun-q2',
    trackId: 'software-oops',
    question: 'Which Design Pattern encapsulates a request as an object, allowing parameterization of clients with different requests, queuing, and undo operations?',
    options: [
      'Singleton Pattern',
      'Command Pattern',
      'Observer Pattern',
      'Decorator Pattern'
    ],
    correctAnswerIndex: 1,
    explanation: 'The Command Pattern decouples the sender of a request from its receiver by encapsulating execution logic into standalone command objects.',
    difficulty: 'Medium'
  },
  {
    id: 'sun-q3',
    trackId: 'software-oops',
    question: 'What is the time complexity to search for a key in a balanced Binary Search Tree (BST) containing N nodes?',
    options: ['O(1)', 'O(log N)', 'O(N)', 'O(N log N)'],
    correctAnswerIndex: 1,
    explanation: 'A balanced BST halves the search space at each comparison step, resulting in O(log N) worst-case search time complexity.',
    difficulty: 'Medium'
  },
  {
    id: 'sun-q4',
    trackId: 'uiux-design',
    question: 'In modern Design Systems (Figma/React), what are Design Tokens primarily used for?',
    options: [
      'Compressing MP4 video files',
      'Storing atomic design values (colors, spacing, typography) as reusable variables across UI code and design files',
      'Generating SQL database schemas',
      'Calculating web server latency'
    ],
    correctAnswerIndex: 1,
    explanation: 'Design tokens act as central single-source-of-truth variables for color hex codes, font sizes, and layout paddings across design and production code.',
    difficulty: 'Medium'
  },
  {
    id: 'sun-q5',
    trackId: 'uiux-design',
    question: 'Which Figma Auto Layout property controls how child elements distribute extra space inside their parent container?',
    options: [
      'Packed vs Space Between',
      'Stroke Weight',
      'Blur Radius',
      'Vector Boolean Union'
    ],
    correctAnswerIndex: 0,
    explanation: 'Packed groups elements together with specified gap spacing, while Space Between automatically distributes elements evenly across container bounds.',
    difficulty: 'Medium'
  }
];

// Initial Sunday Contest Leaderboard Rankings
export const SUNDAY_LEADERBOARD_INITIAL: SundayLeaderboardEntry[] = [
  {
    rank: 1,
    name: 'Aarav Sharma',
    college: 'IIT Bombay',
    track: 'Software Engineering OOPS',
    scorePercentage: 100,
    timeTakenSeconds: 245,
    xpEarned: 1200,
    avatarEmoji: '👑'
  },
  {
    rank: 2,
    name: 'Ananya Deshmukh',
    college: 'BITS Pilani',
    track: 'UI/UX & Product Design',
    scorePercentage: 100,
    timeTakenSeconds: 288,
    xpEarned: 1050,
    avatarEmoji: '👩‍💻'
  },
  {
    rank: 3,
    name: 'Rohan Verma',
    college: 'DTU Delhi',
    track: 'Software Engineering OOPS',
    scorePercentage: 95,
    timeTakenSeconds: 312,
    xpEarned: 900,
    avatarEmoji: '⚡'
  },
  {
    rank: 4,
    name: 'Priya Kulkarni',
    college: 'COEP Pune',
    track: 'Software Engineering OOPS',
    scorePercentage: 90,
    timeTakenSeconds: 340,
    xpEarned: 800,
    avatarEmoji: '🎯'
  },
  {
    rank: 5,
    name: 'Vikram Mehta',
    college: 'IIT Madras',
    track: 'Data Structures & Algorithms',
    scorePercentage: 90,
    timeTakenSeconds: 365,
    xpEarned: 750,
    avatarEmoji: '🚀'
  }
];

