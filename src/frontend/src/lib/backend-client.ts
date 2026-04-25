import type { backendInterface } from "../backend.d";
import type { GameState, Goal, Habit, Task } from "../types";

// Helper to cast backend types to local types safely
function toTask(t: import("../backend.d").Task): Task {
  return {
    id: t.id,
    title: t.title,
    time: t.time,
    priority: (t.priority as Task["priority"]) || "medium",
    category: t.category,
    completed: t.completed,
    dateCreated: t.dateCreated,
  };
}

function toHabit(h: import("../backend.d").Habit): Habit {
  return {
    id: h.id,
    title: h.title,
    category: h.category,
    streak: h.streak,
    completedToday: h.completedToday,
    lastCompletedDate: h.lastCompletedDate,
  };
}

function toGoal(g: import("../backend.d").Goal): Goal {
  return {
    id: g.id,
    title: g.title,
    category: g.category,
    progress: g.progress,
    deadline: g.deadline,
  };
}

function toGameState(gs: import("../backend.d").GameState): GameState {
  return { xp: gs.xp, level: gs.level };
}

export async function fetchTasks(actor: backendInterface): Promise<Task[]> {
  const result = await actor.getTasks();
  return result.map(toTask);
}

export async function createTask(
  actor: backendInterface,
  title: string,
  time: string,
  priority: string,
  category: string,
): Promise<Task> {
  const result = await actor.createTask({ title, time, priority, category });
  return toTask(result);
}

export async function toggleTaskComplete(
  actor: backendInterface,
  id: bigint,
): Promise<boolean> {
  return actor.toggleTaskComplete(id);
}

export async function fetchHabits(actor: backendInterface): Promise<Habit[]> {
  const result = await actor.getHabits();
  return result.map(toHabit);
}

export async function createHabit(
  actor: backendInterface,
  title: string,
  category: string,
): Promise<Habit> {
  const result = await actor.createHabit({ title, category });
  return toHabit(result);
}

export async function toggleHabitComplete(
  actor: backendInterface,
  id: bigint,
): Promise<boolean> {
  return actor.toggleHabitComplete(id);
}

export async function fetchGoals(actor: backendInterface): Promise<Goal[]> {
  const result = await actor.getGoals();
  return result.map(toGoal);
}

export async function fetchGameState(
  actor: backendInterface,
): Promise<GameState> {
  const result = await actor.getGameState();
  return toGameState(result);
}

export async function awardXP(
  actor: backendInterface,
  amount: bigint,
): Promise<GameState> {
  const result = await actor.addXP(amount);
  return toGameState(result);
}
