export interface ProjectData {
  title: string;
  subtitle: string;
  description: string;
  goals: string[];
  successCriteria: string[];
}

export enum TaskType {
  QUIZ = 'QUIZ',
  INPUT = 'INPUT',
  ACTION = 'ACTION',
  SELECT = 'SELECT'
}

export interface TaskOption {
  id: string;
  label: string;
  isCorrect?: boolean;
  feedback?: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  options?: TaskOption[];
  correctAnswer?: string; // For Input type validation
  hint?: string;
  completed: boolean;
  link?: string;
  linkLabel?: string;
}

export interface LearningResource {
  id: string;
  title: string;
  type: 'ARTICLE' | 'VIDEO' | 'TEMPLATE';
  url: string;
  duration?: string;
  tags: string[];
}

export interface Tool {
  id: string;
  name: string;
  description: string;
  url: string;
  icon: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface ProjectSummary {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: 'OPEN' | 'LOCKED' | 'REVIEWED' | 'COMPLETED';
  dueDate: string;
  linksCount: number;
}

export interface ProjectContent {
  id: string;
  data: ProjectData;
  tasks: Task[];
  resources: LearningResource[];
  tools: Tool[];
}