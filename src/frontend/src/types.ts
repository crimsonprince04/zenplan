export interface Task {
  id: bigint;
  title: string;
  time: string;
  priority: "low" | "medium" | "high";
  category: string;
  completed: boolean;
  dateCreated: bigint;
}

export interface Habit {
  id: bigint;
  title: string;
  category: string;
  streak: bigint;
  completedToday: boolean;
  lastCompletedDate: bigint;
}

export interface Goal {
  id: bigint;
  title: string;
  category: string;
  progress: bigint;
  deadline: string;
}

export interface GameState {
  xp: bigint;
  level: bigint;
}

export type TabName = "home" | "planner" | "habits" | "goals" | "insights";

export interface ToastMessage {
  id: string;
  message: string;
  type: "xp" | "levelup" | "success" | "info";
}
