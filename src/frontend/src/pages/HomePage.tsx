import {
  BrainCircuit,
  CheckCircle2,
  Circle,
  Clock,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { GlassCard } from "../components/GlassCard";
import { ProgressBar } from "../components/ProgressBar";
import { useAppStore } from "../store/useAppStore";

const AI_SUGGESTIONS = [
  "Focus on your top 3 priorities before noon — peak cognitive hours are precious.",
  "Take a 5-min mindful break every 25 minutes to sustain deep energy.",
  "Consistency beats intensity. Small daily actions compound into big results.",
  "80% of your results come from 20% of your tasks. Choose wisely today.",
  "Protect your mornings. The first hour sets the tone for the entire day.",
  "Your best work happens when you're rested. Sleep is a productivity tool.",
];

const PRIORITY_BADGE: Record<string, string> = {
  high: "bg-red-500/20 text-red-300 border border-red-500/30",
  medium: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  low: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30",
};

export default function HomePage() {
  const { tasks, habits, toggleTask } = useAppStore();

  const [suggestionIdx] = useState(
    () => Math.floor(Date.now() / 86400000) % AI_SUGGESTIONS.length,
  );

  const completedTasks = tasks.filter((t) => t.completed).length;
  const completedHabits = habits.filter((h) => h.completedToday).length;
  const total = tasks.length + habits.length;
  const productivityScore =
    total > 0
      ? Math.round(((completedTasks + completedHabits) / total) * 100)
      : 0;

  const upNextTasks = tasks
    .filter((t) => !t.completed)
    .sort((a, b) => a.time.localeCompare(b.time))
    .slice(0, 3);

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });

  function handleToggle(id: bigint) {
    toggleTask(id);
  }

  return (
    <div className="px-4 py-5 flex flex-col gap-5">
      {/* Date & greeting */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs text-muted-foreground">{today}</p>
          <h2 className="font-display text-2xl font-bold mt-0.5">
            Good day! ✨
          </h2>
        </div>
        <div className="w-10 h-10 rounded-2xl gradient-primary flex items-center justify-center shadow-lg">
          <TrendingUp className="w-5 h-5 text-white" />
        </div>
      </div>

      {/* AI Suggestion */}
      <GlassCard
        className="border-primary/20 bg-primary/5"
        data-ocid="home.ai_suggestion.card"
      >
        <div className="flex gap-3">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shrink-0 shadow-md">
            <BrainCircuit className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-semibold text-primary mb-1 uppercase tracking-wide">
              AI Insight
            </p>
            <p className="text-sm text-foreground/80 leading-relaxed">
              {AI_SUGGESTIONS[suggestionIdx]}
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Daily Progress */}
      <GlassCard data-ocid="home.progress.card">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-semibold text-sm">
            Today's Progress
          </h3>
          <span className="text-sm font-bold text-primary">
            {productivityScore}%
          </span>
        </div>
        <ProgressBar
          value={productivityScore}
          height="md"
          variant="primary"
          label="Daily productivity score"
        />
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-muted/50 rounded-2xl p-3">
            <p className="text-2xl font-display font-bold text-primary">
              {completedTasks}/{tasks.length}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">Tasks done</p>
          </div>
          <div className="bg-muted/50 rounded-2xl p-3">
            <p className="text-2xl font-display font-bold text-accent">
              {completedHabits}/{habits.length}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">Habits done</p>
          </div>
        </div>
      </GlassCard>

      {/* Up Next */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3
            className="font-display font-semibold text-sm flex items-center gap-2"
            data-ocid="home.upnext.section"
          >
            <Clock className="w-4 h-4 text-muted-foreground" />
            Up Next
          </h3>
          <span className="text-xs text-muted-foreground">
            {upNextTasks.length} pending
          </span>
        </div>

        {upNextTasks.length === 0 ? (
          <GlassCard className="text-center py-8" data-ocid="home.empty_state">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-3" />
            <p className="text-sm font-semibold text-foreground">
              All caught up for today! 🎉
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              You've crushed every task. Enjoy the rest of your day.
            </p>
          </GlassCard>
        ) : (
          <div className="flex flex-col gap-2">
            {upNextTasks.map((task, idx) => {
              const priorityClass =
                PRIORITY_BADGE[task.priority] ?? PRIORITY_BADGE.low;
              return (
                <GlassCard
                  key={String(task.id)}
                  noPadding
                  data-ocid={`home.task.item.${idx + 1}`}
                  className="p-3"
                >
                  <div className="flex items-center gap-3">
                    {/* Circular checkbox */}
                    <button
                      type="button"
                      data-ocid={`home.task.checkbox.${idx + 1}`}
                      onClick={() => handleToggle(task.id)}
                      className="shrink-0 w-8 h-8 rounded-full border-2 border-white/20 flex items-center justify-center hover:border-primary/60 hover:bg-primary/10 active:scale-95 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                      aria-label={`Mark "${task.title}" as complete`}
                    >
                      {task.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      ) : (
                        <Circle className="w-4 h-4 text-muted-foreground" />
                      )}
                    </button>

                    {/* Task info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {task.title}
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                        <Clock className="w-3 h-3 shrink-0" />
                        {task.time}
                      </p>
                    </div>

                    {/* Priority badge */}
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${priorityClass}`}
                    >
                      {task.priority}
                    </span>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
