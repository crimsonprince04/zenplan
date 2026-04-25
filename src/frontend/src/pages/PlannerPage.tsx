import { CheckCircle2, Circle, Clock, Zap } from "lucide-react";
import { useState } from "react";
import { GlassCard } from "../components/GlassCard";
import { useAppStore } from "../store/useAppStore";

const PRIORITY_BADGE: Record<string, string> = {
  high: "bg-red-500/20 text-red-300 border border-red-500/30",
  medium: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  low: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
};

function getWeekDays(fromMonday = true): Date[] {
  const today = new Date();
  const day = today.getDay(); // 0=Sun
  const diffToMon = fromMonday ? (day === 0 ? -6 : 1 - day) : 0;
  const monday = new Date(today);
  monday.setDate(today.getDate() + diffToMon);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}

const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function FocusModeOverlay({ onClose }: { onClose: () => void }) {
  const { tasks, toggleTask } = useAppStore();
  const nextTask = tasks.find((t) => !t.completed);

  return (
    <div
      className="fixed inset-0 z-50 bg-background/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6"
      data-ocid="planner.focus_mode.dialog"
    >
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg">
          <Zap className="w-7 h-7 text-white" />
        </div>
        <h2 className="font-display text-3xl font-bold">Focus Mode</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Stay locked in. One task at a time.
        </p>
      </div>

      {/* Current task */}
      {nextTask ? (
        <GlassCard className="w-full max-w-sm mb-6 border-primary/20 bg-primary/5">
          <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">
            Current Focus
          </p>
          <p className="text-lg font-display font-bold leading-snug">
            {nextTask.title}
          </p>
          <div className="flex items-center gap-2 mt-3">
            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {nextTask.time}
            </span>
            <span
              className={`ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${
                PRIORITY_BADGE[nextTask.priority] ?? PRIORITY_BADGE.low
              }`}
            >
              {nextTask.priority}
            </span>
          </div>
          <button
            type="button"
            data-ocid="planner.focus_mode.complete_button"
            onClick={() => toggleTask(nextTask.id)}
            className="mt-4 w-full py-2.5 rounded-2xl gradient-success text-white text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-smooth"
          >
            <CheckCircle2 className="w-4 h-4" />
            Mark Complete
          </button>
        </GlassCard>
      ) : (
        <GlassCard className="w-full max-w-sm mb-6 text-center py-8">
          <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
          <p className="text-sm font-semibold">All tasks complete! 🎉</p>
        </GlassCard>
      )}

      <button
        type="button"
        data-ocid="planner.focus_mode.close_button"
        onClick={onClose}
        className="px-6 py-2.5 rounded-2xl bg-muted/60 border border-white/10 text-sm font-medium hover:bg-muted transition-smooth"
      >
        Exit Focus Mode
      </button>
    </div>
  );
}

export default function PlannerPage() {
  const { tasks, toggleTask } = useAppStore();
  const weekDays = getWeekDays();
  const todayIdx = (() => {
    const d = new Date().getDay();
    return d === 0 ? 6 : d - 1; // Monday = 0
  })();

  const [selectedDayIdx, setSelectedDayIdx] = useState(todayIdx);
  const [localFocusMode, setLocalFocusMode] = useState(false);

  const sortedTasks = [...tasks].sort((a, b) => a.time.localeCompare(b.time));
  const completedCount = tasks.filter((t) => t.completed).length;

  function openFocusMode() {
    setLocalFocusMode(true);
  }

  function closeFocusMode() {
    setLocalFocusMode(false);
  }

  return (
    <>
      {localFocusMode && <FocusModeOverlay onClose={closeFocusMode} />}

      <div className="px-4 py-5 flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold">Daily Planner</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              {completedCount}/{tasks.length} tasks completed
            </p>
          </div>
          <button
            type="button"
            data-ocid="planner.focus_mode_button"
            onClick={openFocusMode}
            className="flex items-center gap-1.5 px-3 py-2 rounded-2xl text-sm font-semibold text-white gradient-primary shadow-md hover:opacity-90 active:scale-[0.97] transition-smooth"
          >
            <Zap className="w-4 h-4" />
            Focus Mode
          </button>
        </div>

        {/* Weekly Day Strip */}
        <div
          className="flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none"
          data-ocid="planner.week_strip"
        >
          {weekDays.map((date, i) => {
            const isToday = i === todayIdx;
            const isSelected = i === selectedDayIdx;
            const dayKey = `${DAY_LABELS[i]}-${date.getDate()}`;
            return (
              <button
                key={dayKey}
                type="button"
                data-ocid={`planner.day.tab.${i + 1}`}
                onClick={() => setSelectedDayIdx(i)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-2xl min-w-[48px] transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                  isSelected
                    ? "gradient-primary text-white shadow-md"
                    : isToday
                      ? "bg-primary/10 border border-primary/30 text-primary"
                      : "bg-muted/40 border border-white/10 text-muted-foreground hover:bg-muted/70"
                }`}
                aria-label={`${DAY_LABELS[i]} ${date.getDate()}`}
                aria-pressed={isSelected}
              >
                <span className="text-[10px] font-semibold uppercase">
                  {DAY_LABELS[i]}
                </span>
                <span
                  className={`text-sm font-bold ${isSelected ? "text-white" : ""}`}
                >
                  {date.getDate()}
                </span>
              </button>
            );
          })}
        </div>

        {/* Task Timeline */}
        {sortedTasks.length === 0 ? (
          <GlassCard
            className="text-center py-10"
            data-ocid="planner.empty_state"
          >
            <Clock className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm font-medium">No tasks scheduled</p>
            <p className="text-xs text-muted-foreground mt-1">
              Tap + to add your first task
            </p>
          </GlassCard>
        ) : (
          <div className="relative flex flex-col gap-0">
            {/* Timeline line */}
            <div className="absolute left-[26px] top-4 bottom-4 w-px bg-white/10 pointer-events-none" />

            {sortedTasks.map((task, idx) => {
              const priorityClass =
                PRIORITY_BADGE[task.priority] ?? PRIORITY_BADGE.low;

              return (
                <div
                  key={String(task.id)}
                  data-ocid={`planner.task.item.${idx + 1}`}
                  className="flex gap-3 mb-3"
                >
                  {/* Time column */}
                  <div className="flex flex-col items-center shrink-0 w-[52px]">
                    <div
                      className={`w-3 h-3 rounded-full mt-3 z-10 transition-smooth ${
                        task.completed
                          ? "gradient-primary shadow-sm"
                          : "bg-white/15 border border-white/25"
                      }`}
                    />
                    <span className="text-[9px] text-muted-foreground mt-1 font-mono text-center leading-tight">
                      {task.time}
                    </span>
                  </div>

                  {/* Task Card */}
                  <GlassCard
                    className={`flex-1 transition-smooth ${task.completed ? "opacity-60" : ""}`}
                    noPadding
                  >
                    <div className="p-3 flex items-start gap-3">
                      <div className="flex flex-col flex-1 min-w-0 gap-1">
                        {/* Title row */}
                        <div className="flex items-center gap-2 min-w-0">
                          <p
                            className={`text-sm font-medium flex-1 truncate ${task.completed ? "line-through text-muted-foreground" : ""}`}
                          >
                            {task.title}
                          </p>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize shrink-0 ${priorityClass}`}
                          >
                            {task.priority}
                          </span>
                        </div>

                        {/* Meta row */}
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs text-primary font-semibold font-mono flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {task.time}
                          </span>

                          {/* Mark Complete button */}
                          <button
                            type="button"
                            data-ocid={`planner.task.complete_button.${idx + 1}`}
                            onClick={() => toggleTask(task.id)}
                            className={`flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-xl transition-smooth active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${
                              task.completed
                                ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 cursor-default"
                                : "bg-muted/60 text-muted-foreground border border-white/10 hover:bg-primary/15 hover:text-primary hover:border-primary/30"
                            }`}
                            aria-label={
                              task.completed
                                ? "Task completed"
                                : `Mark "${task.title}" as complete`
                            }
                          >
                            {task.completed ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                Completed
                              </>
                            ) : (
                              <>
                                <Circle className="w-3.5 h-3.5" />
                                Mark Complete
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
