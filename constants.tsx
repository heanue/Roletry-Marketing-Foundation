import { ProjectData, Task, TaskType, LearningResource, Tool, ProjectSummary, ProjectContent } from './types';

// --- Project 1 Data (Full Content) ---

const P1_DATA: ProjectData = {
  title: "Project 1: Bridging Business and Marketing",
  subtitle: "EcoThreads Onboarding",
  description: "Welcome to EcoThreads! You've joined as our new Junior Digital Marketing Manager. We are a B2C eCommerce brand focused on eco-friendly apparel made from organic and recycled materials.\n\nBefore you think about ads or content, you must understand how the company makes money and what drives growth. In this project, you will explore our data, review business goals, and propose a strategic direction.",
  goals: [
    "Understand the company context",
    "Connect marketing with business goals",
    "Explore the Google Analytics 4 account",
    "Develop a strategic mindset"
  ],
  successCriteria: [
    "Analyzed Traffic & Revenue metrics",
    "Mapped Marketing Pillars to Business Goals",
    "Strategic Pillar Proposal Deck ready for submission"
  ]
};

const P1_TASKS: Task[] = [
  {
    id: 't1',
    title: 'Explore Company Dashboard',
    description: 'Familiarize yourself with the high-level business and marketing metrics. Look for trends in traffic, revenue, and our top performing channels.',
    type: TaskType.ACTION,
    completed: false,
    hint: "Look for the 'Company Dashboard' tab in the main portal."
  },
  {
    id: 't2',
    title: 'Review Business Goals',
    description: 'Read the EcoThreads Business Goals document to understand what we are aiming for this quarter.',
    type: TaskType.ACTION,
    link: 'https://roletrylearning-hub-ag9y46q.gamma.site/untitled',
    linkLabel: 'Open Business Goals',
    completed: false,
    hint: "Pay attention to the specific revenue targets."
  },
  {
    id: 't3',
    title: 'Learn: Growth Pillars',
    description: "Read 'Think. Plan. Grow.' to learn about the Growth Pillars framework. You will need this to select your strategy.",
    type: TaskType.ACTION,
    link: 'https://roletrylearning-hub-ag9y46q.gamma.site/untitled-phsdd',
    linkLabel: 'Open Learning Material',
    completed: false,
    hint: "Understand the difference between Primary and Supporting pillars."
  },
  {
    id: 't4',
    title: 'Explore GA4',
    description: 'Open the Google Analytics 4 demo account. Navigate through the Acquisition, Engagement, and Monetization reports.',
    type: TaskType.ACTION,
    link: 'https://analytics.google.com/analytics/web/?utm_source=demoaccount&utm_medium=demoaccount&utm_campaign=demoaccount#/a54516992p213025502/reports/reportinghub?params=_u..nav%3Dmaui%26_u.dateOption%3Dlast12Months%26_u.comparisonOption%3Ddisabled&collectionId=5288821134',
    linkLabel: 'Open GA4 Demo',
    completed: false,
    hint: "Don't worry about breaking anything; it's a demo account!"
  },
  {
    id: 't5',
    title: 'Select Primary Pillar',
    description: "Based on your analysis, which Growth Pillar should be our Primary Focus this quarter to drive the most impact?",
    type: TaskType.SELECT,
    options: [
      { id: 'p1', label: "Revenue Growth", isCorrect: true, feedback: "Excellent choice. This is the ultimate outcome we need to drive this quarter." },
      { id: 'p2', label: "Customer Loyalty", isCorrect: false, feedback: "Important, but usually this supports the primary goal of Revenue or Expansion." },
      { id: 'p3', label: "Innovation", isCorrect: false, feedback: "This acts as a differentiator, but we need to tie it to a business outcome." },
      { id: 'p4', label: "European Expansion", isCorrect: false, feedback: "A specific tactic, but what is the overarching business goal?" }
    ],
    completed: false,
    hint: "Think about the ultimate bottom-line impact defined in the Business Goals doc."
  },
  {
    id: 't6',
    title: 'Draft Strategy Reasoning',
    description: "Map 2–3 Supporting Pillars and explain your reasoning. Why does this combination make sense for EcoThreads right now? (Draft here before putting it in your slides).",
    type: TaskType.INPUT,
    completed: false,
    hint: "Connect your choice back to the Business Goals you read earlier."
  },
  {
    id: 't7',
    title: 'Submit Project Deck',
    description: "Please upload your Google Slides/Canva presentation to the platform once it’s ready. Include:\n• The main pillar for EcoThread\n• 2–3 supporting pillars\n• Your strategic reasoning",
    type: TaskType.ACTION,
    link: 'https://app.roletry.com/projects',
    linkLabel: 'Upload on Platform',
    completed: false,
    hint: "Ensure your deck is exported as PDF or the sharing link is accessible."
  }
];

const P1_RESOURCES: LearningResource[] = [
  {
    id: 'l1',
    title: 'Think. Plan. Grow. Framework',
    type: 'ARTICLE',
    url: 'https://roletrylearning-hub-ag9y46q.gamma.site/untitled-phsdd',
    duration: '10 min read',
    tags: ['Strategy', 'Growth']
  },
  {
    id: 'l2',
    title: 'Navigating GA4 Reports',
    type: 'VIDEO',
    url: 'https://support.google.com/analytics/answer/9304153?hl=en',
    duration: '15 min watch',
    tags: ['Analytics', 'Google']
  }
];

const P1_TOOLS: Tool[] = [
  {
    id: 'tool1',
    name: 'Business Goals Doc',
    description: 'Key Q1 Targets for EcoThreads.',
    url: 'https://roletrylearning-hub-ag9y46q.gamma.site/untitled',
    icon: 'FileText'
  },
  {
    id: 'tool2',
    name: 'Google Analytics 4',
    description: 'Live Demo Account.',
    url: 'https://analytics.google.com/analytics/web/?utm_source=demoaccount&utm_medium=demoaccount&utm_campaign=demoaccount#/a54516992p213025502/reports/reportinghub?params=_u..nav%3Dmaui%26_u.dateOption%3Dlast12Months%26_u.comparisonOption%3Ddisabled&collectionId=5288821134',
    icon: 'BarChart2'
  },
  {
    id: 'tool3',
    name: 'Canva',
    description: 'Create your proposal deck.',
    url: 'https://www.canva.com',
    icon: 'LayoutTemplate'
  }
];

// --- Project Summaries (Dashboard Data) ---

export const PROJECT_SUMMARIES: ProjectSummary[] = [
  {
    id: 'p5',
    title: 'Project 5: Paid Ads & Creative Strategy',
    subtitle: 'Assigned by Admin',
    description: 'Learn how to plan, design, and launch a real paid ads campaign on Google Ads and Meta Ads. You’ll define your audience, set campaign goals, and...',
    status: 'OPEN',
    dueDate: '10/31/2025',
    linksCount: 4
  },
  {
    id: 'p6',
    title: 'Project 6: Email Marketing',
    subtitle: 'Assigned by Admin',
    description: 'Create a real email campaign for EcoThreads, to re-engage subscribers and promote its latest collections. You’ll apply your digital marketing...',
    status: 'OPEN',
    dueDate: '10/30/2025',
    linksCount: 3
  },
  {
    id: 'p3',
    title: 'Project 3: Building Digital Strategy',
    subtitle: 'Assigned by Admin',
    description: 'In this project, you’ll build a complete digital marketing strategy for EcoThreads, transforming research and insights into clear strategic direction...',
    status: 'OPEN',
    dueDate: '10/27/2025',
    linksCount: 4
  },
  {
    id: 'p4',
    title: 'Project 4: Website & SEO Optimization',
    subtitle: 'Assigned by Admin',
    description: 'This project teaches how to evaluate a company’s website for SEO performance and user experience, identify optimization opportunities, and connect...',
    status: 'OPEN',
    dueDate: '10/27/2025',
    linksCount: 4
  },
  {
    id: 'p2',
    title: 'Project 2: Understanding Your Audience',
    subtitle: 'Assigned by Admin',
    description: 'At ecoThread, knowing our audience is key to making smart marketing decisions. In this project, your goal is to explore who our eco-conscious...',
    status: 'OPEN',
    dueDate: '10/27/2025',
    linksCount: 5
  },
  {
    id: 'p1',
    title: 'Project 1: Bridging Business and Marketing',
    subtitle: 'Assigned by Admin',
    description: 'Step into your new role as a Junior Digital Marketing Manager at EcoThreads, a sustainable fashion e-commerce brand. This project is...',
    status: 'REVIEWED',
    dueDate: '10/27/2025',
    linksCount: 4
  }
];

// --- Content Map (Mocking other projects with generic structure) ---

const generatePlaceholderContent = (id: string, title: string): ProjectContent => ({
  id,
  data: {
    ...P1_DATA,
    title,
    subtitle: "EcoThreads Simulation",
    description: "Content for this project is currently being prepared. Please complete Project 1 first."
  },
  tasks: P1_TASKS.map(t => ({...t, id: t.id + id, completed: false})), // Clone tasks to allow interaction
  resources: P1_RESOURCES,
  tools: P1_TOOLS
});

export const PROJECT_CONTENT_MAP: Record<string, ProjectContent> = {
  'p1': {
    id: 'p1',
    data: P1_DATA,
    tasks: P1_TASKS,
    resources: P1_RESOURCES,
    tools: P1_TOOLS
  },
  'p2': generatePlaceholderContent('p2', 'Project 2: Understanding Your Audience'),
  'p3': generatePlaceholderContent('p3', 'Project 3: Building Digital Strategy'),
  'p4': generatePlaceholderContent('p4', 'Project 4: Website & SEO Optimization'),
  'p5': generatePlaceholderContent('p5', 'Project 5: Paid Ads & Creative Strategy'),
  'p6': generatePlaceholderContent('p6', 'Project 6: Email Marketing'),
};
