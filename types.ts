
export type PlanType = 'free' | 'pro';

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  plan: PlanType;
  isOnboarded: boolean;
  isAuthenticated: boolean;
  joinedDate?: string; // ISO Date string
  context: LifeContext | null;
  notificationsEnabled?: boolean;
  settings?: {
    dailyFocusGoalMinutes: number;
  };
}

export interface LifeContext {
  focusAreas: string[];
  busyness: 'low' | 'medium' | 'high';
  mainStruggle: string;
}

export interface Goal {
  id: string;
  title: string;
  status: 'active' | 'completed' | 'archived';
  progress: number; // 0-100
  createdAt: string;
}

export interface Habit {
  id: string;
  title: string;
  streak: number;
  completedToday: boolean;
  history: Record<string, boolean>; // date string ISO -> boolean
  streakGoal?: number; // Target streak goal in days
}

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
  type: 'priority' | 'optional' | 'recovery';
  date: string; // ISO Date string YYYY-MM-DD
}

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  mood: 'great' | 'good' | 'neutral' | 'bad' | 'terrible';
  tags: string[];
}

export interface DailyPlan {
  date: string;
  generated: boolean;
  tasks: Task[];
  message: string; // AI message explaining the plan
  focusScore?: number;
}

export interface FocusSession {
    id: string;
    startTime: string;
    duration: number; // in seconds
    date: string; // YYYY-MM-DD
}