import { Calendar, Target } from "lucide-react";
import { GlassCard } from "../components/GlassCard";
import { ProgressBar } from "../components/ProgressBar";
import { useAppStore } from "../store/useAppStore";

const MILESTONES_MAX = 5;

function formatDeadline(deadline: string): string {
  const date = new Date(deadline);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function milestoneFromProgress(progress: number): number {
  return Math.round((progress / 100) * MILESTONES_MAX);
}

export default function GoalsPage() {
  const { goals } = useAppStore();

  return (
    <div className="px-4 py-5 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold">My Goals</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            {goals.length} active goals
          </p>
        </div>
      </div>

      {/* Goal list */}
      {goals.length === 0 ? (
        <GlassCard className="text-center py-12" data-ocid="goals.empty_state">
          <Target className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <p className="text-sm font-medium">No goals set</p>
          <p className="text-xs text-muted-foreground mt-1">
            Tap + to define your first goal
          </p>
        </GlassCard>
      ) : (
        <div className="flex flex-col gap-4">
          {goals.map((goal, idx) => {
            const pct = Number(goal.progress);
            const milestone = milestoneFromProgress(pct);
            const formattedDeadline = formatDeadline(goal.deadline);

            return (
              <GlassCard
                key={String(goal.id)}
                data-ocid={`goals.item.${idx + 1}`}
                className="p-4"
              >
                {/* Category label */}
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-400 block mb-2">
                  {goal.category}
                </span>

                {/* Title + progress % */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <p className="font-display text-base font-bold leading-snug flex-1 min-w-0">
                    {goal.title}
                  </p>
                  <span
                    className={`font-display text-2xl font-extrabold shrink-0 leading-none ${pct > 70 ? "text-emerald-400" : "text-indigo-400"}`}
                  >
                    {pct}
                    <span className="text-sm font-semibold">%</span>
                  </span>
                </div>

                {/* Progress bar */}
                <ProgressBar
                  value={pct}
                  height="md"
                  variant={pct > 70 ? "success" : "primary"}
                  label={`${goal.title} progress`}
                  className="mb-4"
                />

                {/* Footer row: milestone + deadline */}
                <div className="flex items-center justify-between pt-3 border-t border-white/8">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Target className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-medium">
                      Milestone {milestone}/{MILESTONES_MAX}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5 shrink-0" />
                    <span className="font-medium">{formattedDeadline}</span>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
