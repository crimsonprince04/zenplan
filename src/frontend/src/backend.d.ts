import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type GoalId = bigint;
export interface UpdateTaskArgs {
    id: TaskId;
    title: string;
    time: string;
    category: string;
    priority: string;
}
export type Timestamp = bigint;
export interface Goal {
    id: GoalId;
    title: string;
    deadline: string;
    progress: bigint;
    category: string;
}
export interface CreateTaskArgs {
    title: string;
    time: string;
    category: string;
    priority: string;
}
export type TaskId = bigint;
export interface Task {
    id: TaskId;
    title: string;
    dateCreated: Timestamp;
    time: string;
    completed: boolean;
    category: string;
    priority: string;
}
export type HabitId = bigint;
export interface Habit {
    id: HabitId;
    title: string;
    streak: bigint;
    lastCompletedDate: Timestamp;
    completedToday: boolean;
    category: string;
}
export interface GameState {
    xp: bigint;
    level: bigint;
}
export interface CreateHabitArgs {
    title: string;
    category: string;
}
export interface UpdateHabitArgs {
    id: HabitId;
    title: string;
    category: string;
}
export interface backendInterface {
    addXP(amount: bigint): Promise<GameState>;
    createHabit(args: CreateHabitArgs): Promise<Habit>;
    createTask(args: CreateTaskArgs): Promise<Task>;
    deleteHabit(id: HabitId): Promise<boolean>;
    deleteTask(id: TaskId): Promise<boolean>;
    getGameState(): Promise<GameState>;
    getGoals(): Promise<Array<Goal>>;
    getHabits(): Promise<Array<Habit>>;
    getLevel(): Promise<bigint>;
    getTasks(): Promise<Array<Task>>;
    toggleHabitComplete(id: HabitId): Promise<boolean>;
    toggleTaskComplete(id: TaskId): Promise<boolean>;
    updateGoalProgress(id: GoalId, progress: bigint): Promise<boolean>;
    updateHabit(args: UpdateHabitArgs): Promise<boolean>;
    updateTask(args: UpdateTaskArgs): Promise<boolean>;
}
