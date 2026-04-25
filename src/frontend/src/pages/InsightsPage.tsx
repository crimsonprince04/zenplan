import { CheckCircle2, Flame, TrendingUp, Trophy, Zap } from "lucide-react";
import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { GlassCard } from "../components/GlassCard";
import { ProgressBar } from "../components/ProgressBar";
import { useAppStore } from "../store/useAppStore";

const DAYS = ["M", "T", "W", "T", "F", "S", "S"];
const ACTIVITY_DATA = [40, 70, 45, 90, 65, 80, 50];

const chartData = DAYS.map((day, i) => ({
  day,
  value: ACTIVITY_DATA[i],
}));

function ActivityTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-card/90 backdrop-blur border border-white/10 rounded-xl px-3 py-1.5 text-xs font-semibold shadow-lg">
      {payload[0].value}%
    </div>
  );
}

export default function InsightsPage() {
  const { tasks, habits, goals, gameState } = useAppStore();

  const completedTasks = tasks.filter((t) => t.completed).length;
  const totalTasks = tasks.length;

  // Productivity score: blend of task completion + habit completion + goal avg
  const taskScore = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  const habitScore =
    habits.length > 0
      ? (habits.filter((h) => h.completedToday).length / habits.length) * 100
      : 0;
  const avgGoalProgress =
    goals.length > 0
      ? goals.reduce((sum, g) => sum + Number(g.progress), 0) / goals.length
      : 0;
  const productivityScore = Math.round(
    taskScore * 0.4 + habitScore * 0.35 + avgGoalProgress * 0.25,
  );

  const topStreakHabit = habits.reduce<(typeof habits)[0] | null>(
    (best, h) =>
      best === null || Number(h.streak) > Number(best.streak) ? h : best,
    null,
  );
  const showStreakHighlight =
    topStreakHabit !== null && Number(topStreakHabit.streak) > 7;

  const xpPct = Math.min(
    100,
    Math.round((Number(gameState.xp) / (Number(gameState.level) * 100)) * 100),
  );

  return (
    <div className="px-4 py-5 flex flex-col gap-5">
      {/* Page title */}
      <div>
        <h2 className="font-display text-2xl font-bold">Insights</h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          Your productivity at a glance
        </p>
      </div>

      {/* Productivity Score header card */}
      <GlassCard className="border-primary/20 bg-primary/5 flex items-center gap-4 py-5 px-5">
        <div className="w-12 h-12 rounded-2xl gradient-gamification flex items-center justify-center shrink-0">
          <Trophy className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-muted-foreground font-medium mb-0.5">
            Productivity Score
          </p>
          <p
            className="font-display text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500"
            data-ocid="insights.productivity_score"
          >
            {productivityScore}
          </p>
          <p className="text-xs text-muted-foreground">out of 100</p>
        </div>
        <div className="shrink-0 text-right">
          <span className="text-xs font-semibold text-muted-foreground">
            Lv.{Number(gameState.level)}
          </span>
        </div>
      </GlassCard>

      {/* 2-column stat cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Weekly Average */}
        <GlassCard
          className="p-4 flex flex-col gap-2"
          data-ocid="insights.weekly_avg_card"
        >
          <div className="w-9 h-9 rounded-xl bg-green-500/15 flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-green-500" />
          </div>
          <p className="font-display text-2xl font-bold">85%</p>
          <p className="text-xs text-muted-foreground leading-tight">
            Weekly Average
          </p>
        </GlassCard>

        {/* Tasks Done */}
        <GlassCard
          className="p-4 flex flex-col gap-2"
          data-ocid="insights.tasks_done_card"
        >
          <div className="w-9 h-9 rounded-xl bg-indigo-500/15 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 text-indigo-400" />
          </div>
          <p className="font-display text-2xl font-bold">
            {completedTasks}/{totalTasks}
          </p>
          <p className="text-xs text-muted-foreground leading-tight">
            Tasks Done
          </p>
        </GlassCard>
      </div>

      {/* Activity This Week — recharts BarChart */}
      <GlassCard data-ocid="insights.activity_chart">
        <h3 className="font-display font-semibold text-sm mb-4">
          Activity This Week
        </h3>
        <ResponsiveContainer width="100%" height={130}>
          <BarChart
            data={chartData}
            barCategoryGap="25%"
            margin={{ top: 4, right: 0, left: 0, bottom: 0 }}
          >
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 10, fill: "var(--muted-foreground, #888)" }}
              dy={6}
            />
            <Tooltip
              content={<ActivityTooltip />}
              cursor={{ fill: "transparent" }}
            />
            <Bar dataKey="value" radius={[6, 6, 0, 0]} maxBarSize={32}>
              {chartData.map((entry) => (
                <Cell
                  key={`cell-${entry.day}-${entry.value}`}
                  fill={
                    entry.value === Math.max(...ACTIVITY_DATA)
                      ? "oklch(0.65 0.18 272)"
                      : "oklch(0.65 0.18 272 / 0.45)"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Streak highlight — shown only if any habit streak > 7 */}
      {showStreakHighlight && topStreakHabit && (
        <GlassCard
          className="border-amber-500/20 bg-amber-500/5 flex items-center gap-4"
          data-ocid="insights.streak_highlight"
        >
          <div className="w-11 h-11 rounded-2xl gradient-gamification flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-muted-foreground mb-0.5">Top Streak</p>
            <p className="font-semibold text-sm truncate">
              {topStreakHabit.title}
            </p>
          </div>
          <div className="shrink-0 text-right">
            <p className="font-display text-2xl font-bold text-amber-400">
              {Number(topStreakHabit.streak)}
            </p>
            <p className="text-[10px] text-muted-foreground">days</p>
          </div>
        </GlassCard>
      )}

      {/* XP Level card */}
      <GlassCard className="border-primary/20 bg-primary/5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl gradient-gamification flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">
                Level {Number(gameState.level)}
              </p>
              <p className="text-sm font-bold">
                {Number(gameState.xp)} / {Number(gameState.level) * 100} XP
              </p>
            </div>
          </div>
          <span className="text-2xl font-display font-bold text-primary">
            {xpPct}%
          </span>
        </div>
        <ProgressBar
          value={xpPct}
          height="md"
          variant="gamification"
          label="XP progress to next level"
        />
      </GlassCard>

      {/* Goals overview */}
      {goals.length > 0 && (
        <GlassCard data-ocid="insights.goals_overview">
          <h3 className="font-display font-semibold text-sm mb-4">
            Goals Overview
          </h3>
          <div className="flex flex-col gap-3">
            {goals.map((goal) => (
              <div key={String(goal.id)}>
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-xs font-medium truncate flex-1 mr-2">
                    {goal.title}
                  </p>
                  <span className="text-xs font-bold text-primary shrink-0">
                    {Number(goal.progress)}%
                  </span>
                </div>
                <ProgressBar
                  value={Number(goal.progress)}
                  height="xs"
                  variant={Number(goal.progress) >= 80 ? "success" : "primary"}
                  label={`${goal.title} progress`}
                />
              </div>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
