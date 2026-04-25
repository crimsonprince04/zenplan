import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { backendInterface } from "../backend.d";
import type { CreateHabitArgs, CreateTaskArgs } from "../backend.d";
import {
  awardXP as backendAwardXP,
  createHabit as backendCreateHabit,
  createTask as backendCreateTask,
  fetchGameState,
  fetchGoals,
  fetchHabits,
  fetchTasks,
  toggleHabitComplete,
  toggleTaskComplete,
} from "../lib/backend-client";
import type {
  GameState,
  Goal,
  Habit,
  TabName,
  Task,
  ToastMessage,
} from "../types";

// ─── Seed data shown before backend loads ────────────────────────────────────

const SEED_TASKS: Task[] = [
  {
    id: 1n,
    title: "Morning review & planning",
    time: "08:00",
    priority: "high",
    category: "productivity",
    completed: false,
    dateCreated: BigInt(Date.now()),
  },
  {
    id: 2n,
    title: "Deep work: project proposal",
    time: "10:00",
    priority: "high",
    category: "work",
    completed: false,
    dateCreated: BigInt(Date.now()),
  },
  {
    id: 3n,
    title: "Lunch & recovery break",
    time: "13:00",
    priority: "low",
    category: "wellness",
    completed: true,
    dateCreated: BigInt(Date.now()),
  },
  {
    id: 4n,
    title: "Team sync & feedback",
    time: "15:00",
    priority: "medium",
    category: "work",
    completed: false,
    dateCreated: BigInt(Date.now()),
  },
  {
    id: 5n,
    title: "Evening journaling",
    time: "20:00",
    priority: "medium",
    category: "mindfulness",
    completed: false,
    dateCreated: BigInt(Date.now()),
  },
];

const SEED_HABITS: Habit[] = [
  {
    id: 1n,
    title: "Meditate 10 min",
    category: "mindfulness",
    streak: 7n,
    completedToday: false,
    lastCompletedDate: 0n,
  },
  {
    id: 2n,
    title: "30 min exercise",
    category: "fitness",
    streak: 14n,
    completedToday: true,
    lastCompletedDate: BigInt(Date.now()),
  },
  {
    id: 3n,
    title: "Read 20 pages",
    category: "learning",
    streak: 3n,
    completedToday: false,
    lastCompletedDate: 0n,
  },
  {
    id: 4n,
    title: "Drink 8 glasses water",
    category: "wellness",
    streak: 21n,
    completedToday: true,
    lastCompletedDate: BigInt(Date.now()),
  },
  {
    id: 5n,
    title: "No social media before 9am",
    category: "focus",
    streak: 5n,
    completedToday: false,
    lastCompletedDate: 0n,
  },
];

const SEED_GOALS: Goal[] = [
  {
    id: 1n,
    title: "Launch personal portfolio website",
    category: "career",
    progress: 65n,
    deadline: "2026-05-30",
  },
  {
    id: 2n,
    title: "Read 24 books this year",
    category: "learning",
    progress: 38n,
    deadline: "2026-12-31",
  },
  {
    id: 3n,
    title: "Run a 10K race",
    category: "fitness",
    progress: 80n,
    deadline: "2026-06-15",
  },
  {
    id: 4n,
    title: "Save $5,000 emergency fund",
    category: "finance",
    progress: 52n,
    deadline: "2026-09-01",
  },
];

// ─── Types ────────────────────────────────────────────────────────────────────

interface AppState {
  activeTab: TabName;
  theme: "dark" | "light";
  tasks: Task[];
  habits: Habit[];
  goals: Goal[];
  gameState: GameState;
  toasts: ToastMessage[];
  isAddModalOpen: boolean;
  focusMode: boolean;
  isLoading: boolean;
  loadedOnce: boolean;

  // Backend wiring
  loadData: (actor: backendInterface) => Promise<void>;
  createTask: (actor: backendInterface, args: CreateTaskArgs) => Promise<void>;
  createHabit: (
    actor: backendInterface,
    args: CreateHabitArgs,
  ) => Promise<void>;
  awardXPBackend: (actor: backendInterface, amount: number) => Promise<void>;

  // UI actions
  setActiveTab: (tab: TabName) => void;
  toggleTheme: () => void;

  /** Optimistic-first toggle — also syncs to backend when actor provided */
  toggleTask: (id: bigint, actor?: backendInterface) => void;
  toggleHabit: (id: bigint, actor?: backendInterface) => void;

  addTask: (task: Omit<Task, "id" | "dateCreated" | "completed">) => void;
  addHabit: (
    habit: Omit<
      Habit,
      "id" | "streak" | "completedToday" | "lastCompletedDate"
    >,
  ) => void;

  awardXP: (amount: number) => void;
  addToast: (message: string, type: ToastMessage["type"]) => void;
  removeToast: (id: string) => void;
  setAddModalOpen: (open: boolean) => void;
  setFocusMode: (active: boolean) => void;
}

const XP_PER_LEVEL = 100;

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      activeTab: "home",
      theme: "dark",
      tasks: SEED_TASKS,
      habits: SEED_HABITS,
      goals: SEED_GOALS,
      gameState: { xp: 340n, level: 4n },
      toasts: [],
      isAddModalOpen: false,
      focusMode: false,
      isLoading: false,
      loadedOnce: false,

      // ── Backend load ──────────────────────────────────────────────────────

      loadData: async (actor) => {
        set({ isLoading: true });
        try {
          const [tasks, habits, goals, gameState] = await Promise.all([
            fetchTasks(actor),
            fetchHabits(actor),
            fetchGoals(actor),
            fetchGameState(actor),
          ]);
          set({
            tasks,
            habits,
            goals,
            gameState,
            isLoading: false,
            loadedOnce: true,
          });
        } catch {
          // Fall back to seed data on error; still mark loaded
          set({ isLoading: false, loadedOnce: true });
        }
      },

      createTask: async (actor, args) => {
        const task = await backendCreateTask(
          actor,
          args.title,
          args.time,
          args.priority,
          args.category,
        );
        set((s) => ({ tasks: [...s.tasks, task] }));
        get().awardXP(10);
        get().addToast("+10 XP — New task created!", "xp");
      },

      createHabit: async (actor, args) => {
        const habit = await backendCreateHabit(
          actor,
          args.title,
          args.category,
        );
        set((s) => ({ habits: [...s.habits, habit] }));
        get().addToast("New habit added!", "success");
      },

      awardXPBackend: async (actor, amount) => {
        try {
          const gameState = await backendAwardXP(actor, BigInt(amount));
          set({ gameState });
        } catch {
          // Silently fall back to local XP update
          get().awardXP(amount);
        }
      },

      // ── Optimistic toggles ────────────────────────────────────────────────

      toggleTask: (id, actor) => {
        const task = get().tasks.find((t) => t.id === id);
        if (!task) return;
        const nowCompleted = !task.completed;
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id ? { ...t, completed: nowCompleted } : t,
          ),
        }));
        if (nowCompleted) {
          get().awardXP(20);
          get().addToast("+20 XP — Task completed! 🎯", "xp");
          if (actor) {
            toggleTaskComplete(actor, id).catch(() => {
              // revert on failure
              set((s) => ({
                tasks: s.tasks.map((t) =>
                  t.id === id ? { ...t, completed: false } : t,
                ),
              }));
            });
          }
        } else if (actor) {
          toggleTaskComplete(actor, id).catch(() => {
            set((s) => ({
              tasks: s.tasks.map((t) =>
                t.id === id ? { ...t, completed: true } : t,
              ),
            }));
          });
        }
      },

      toggleHabit: (id, actor) => {
        const habit = get().habits.find((h) => h.id === id);
        if (!habit) return;
        const wasCompleted = habit.completedToday;
        set((s) => ({
          habits: s.habits.map((h) =>
            h.id === id
              ? {
                  ...h,
                  completedToday: !h.completedToday,
                  streak: !h.completedToday
                    ? h.streak + 1n
                    : h.streak > 0n
                      ? h.streak - 1n
                      : 0n,
                  lastCompletedDate: !h.completedToday
                    ? BigInt(Date.now())
                    : h.lastCompletedDate,
                }
              : h,
          ),
        }));
        if (!wasCompleted) {
          get().awardXP(15);
          get().addToast("+15 XP — Habit checked! 🔥", "xp");
          if (actor) {
            toggleHabitComplete(actor, id).catch(() => {
              set((s) => ({
                habits: s.habits.map((h) =>
                  h.id === id
                    ? {
                        ...h,
                        completedToday: false,
                        streak: h.streak > 0n ? h.streak - 1n : 0n,
                      }
                    : h,
                ),
              }));
            });
          }
        } else if (actor) {
          toggleHabitComplete(actor, id).catch(() => {
            set((s) => ({
              habits: s.habits.map((h) =>
                h.id === id
                  ? { ...h, completedToday: true, streak: h.streak + 1n }
                  : h,
              ),
            }));
          });
        }
      },

      // ── Local-only helpers ────────────────────────────────────────────────

      addTask: (taskData) => {
        const id = BigInt(Date.now());
        const task: Task = {
          ...taskData,
          id,
          completed: false,
          dateCreated: id,
        };
        set((s) => ({ tasks: [...s.tasks, task] }));
        get().awardXP(10);
        get().addToast("+10 XP — New task created!", "xp");
      },

      addHabit: (habitData) => {
        const id = BigInt(Date.now());
        const habit: Habit = {
          ...habitData,
          id,
          streak: 0n,
          completedToday: false,
          lastCompletedDate: 0n,
        };
        set((s) => ({ habits: [...s.habits, habit] }));
        get().addToast("New habit added!", "success");
      },

      awardXP: (amount) => {
        const { gameState } = get();
        const currentXP = Number(gameState.xp) + amount;
        const xpForNextLevel = Number(gameState.level) * XP_PER_LEVEL;
        if (currentXP >= xpForNextLevel) {
          const newLevel = gameState.level + 1n;
          set({
            gameState: {
              xp: BigInt(currentXP - xpForNextLevel),
              level: newLevel,
            },
          });
          setTimeout(
            () =>
              get().addToast(
                `🎉 Level Up! You're now Level ${newLevel}!`,
                "levelup",
              ),
            400,
          );
        } else {
          set({ gameState: { ...gameState, xp: BigInt(currentXP) } });
        }
      },

      setActiveTab: (tab) => set({ activeTab: tab }),

      toggleTheme: () => {
        const { theme } = get();
        const next = theme === "dark" ? "light" : "dark";
        document.documentElement.classList.toggle("dark", next === "dark");
        set({ theme: next });
      },

      addToast: (message, type) => {
        const id = `${Date.now()}-${Math.random()}`;
        set((s) => ({ toasts: [...s.toasts, { id, message, type }] }));
        setTimeout(() => get().removeToast(id), 3000);
      },

      removeToast: (id) =>
        set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

      setAddModalOpen: (open) => set({ isAddModalOpen: open }),
      setFocusMode: (active) => set({ focusMode: active }),
    }),
    {
      name: "zenplan-storage",
      partialize: (state: AppState) => ({
        theme: state.theme,
        tasks: state.tasks,
        habits: state.habits,
        goals: state.goals,
        gameState: state.gameState,
      }),
    },
  ),
);
