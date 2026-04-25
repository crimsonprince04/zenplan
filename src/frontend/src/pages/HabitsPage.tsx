import { Award, Check, Flame, Plus } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { useAppStore } from "../store/useAppStore";

export default function HabitsPage() {
  const { habits, toggleHabit } = useAppStore();

  const completedToday = habits.filter((h) => h.completedToday).length;
  const totalStreak = habits.reduce((acc, h) => acc + Number(h.streak), 0);
  const consistencyPct =
    habits.length > 0 ? Math.round((completedToday / habits.length) * 100) : 0;

  return (
    <div className="px-4 py-5 flex flex-col gap-5">
      {/* Page header */}
      <div>
        <h2 className="font-display text-2xl font-bold">Habits</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          {completedToday}/{habits.length} completed today
        </p>
      </div>

      {/* Stats cards — 2-column grid */}
      <div className="grid grid-cols-2 gap-3">
        <GlassCard className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-xl bg-orange-400/15 flex items-center justify-center shrink-0">
              <Flame className="w-4 h-4 text-orange-400" />
            </div>
            <span className="text-xs font-semibold text-muted-foreground leading-tight">
              Total Streaks
            </span>
          </div>
          <p className="font-display text-3xl font-bold tracking-tight">
            {totalStreak}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">streak days</p>
        </GlassCard>

        <GlassCard className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-7 h-7 rounded-xl bg-indigo-400/15 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-indigo-400" />
            </div>
            <span className="text-xs font-semibold text-muted-foreground leading-tight">
              Daily Consistency
            </span>
          </div>
          <p className="font-display text-3xl font-bold tracking-tight">
            {consistencyPct}
            <span className="text-base font-medium">%</span>
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">today</p>
        </GlassCard>
      </div>

      {/* Habit list */}
      {habits.length === 0 ? (
        <GlassCard className="text-center py-10" data-ocid="habits.empty_state">
          <Flame className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-medium">No habits yet</p>
          <p className="text-xs text-muted-foreground mt-1">
            Tap + to start your first habit
          </p>
        </GlassCard>
      ) : (
        <div className="flex flex-col gap-3">
          {habits.map((habit, idx) => (
            <GlassCard
              key={String(habit.id)}
              data-ocid={`habits.item.${idx + 1}`}
              className="p-4"
            >
              <div className="flex items-center gap-4">
                {/* Large tap button */}
                <button
                  type="button"
                  data-ocid={`habits.checkbox.${idx + 1}`}
                  onClick={() => toggleHabit(habit.id)}
                  aria-label={`Toggle habit: ${habit.title}`}
                  className={[
                    "shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center",
                    "transition-smooth active:scale-90 hover:scale-105 focus-visible:outline-none",
                    "focus-visible:ring-2 focus-visible:ring-primary/50",
                    habit.completedToday
                      ? "gradient-success shadow-lg shadow-green-500/20"
                      : "bg-white/8 border border-white/10",
                  ].join(" ")}
                >
                  {habit.completedToday ? (
                    <Check
                      className="text-white"
                      style={{ width: 28, height: 28 }}
                      strokeWidth={2.5}
                    />
                  ) : (
                    <Plus
                      className="text-muted-foreground"
                      style={{ width: 28, height: 28 }}
                      strokeWidth={2}
                    />
                  )}
                </button>

                {/* Habit info */}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-semibold leading-snug ${habit.completedToday ? "line-through text-muted-foreground" : "text-foreground"}`}
                  >
                    {habit.title}
                  </p>

                  <div className="flex items-center gap-2 mt-1.5">
                    {/* Category tag */}
                    <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-indigo-400/15 text-indigo-400">
                      {habit.category}
                    </span>

                    {/* Streak count */}
                    <span className="flex items-center gap-1 text-xs text-orange-400 font-medium">
                      <Flame className="w-3.5 h-3.5" />
                      {Number(habit.streak)}
                    </span>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
