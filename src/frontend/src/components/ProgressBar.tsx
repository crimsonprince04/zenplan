import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number; // 0–100
  max?: number;
  height?: "xs" | "sm" | "md" | "lg";
  variant?: "primary" | "gamification" | "success" | "accent";
  showLabel?: boolean;
  className?: string;
  animated?: boolean;
  label?: string;
}

const heightMap = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4",
};

const variantMap = {
  primary: "gradient-primary",
  gamification: "gradient-gamification",
  success: "gradient-success",
  accent: "bg-accent",
};

export function ProgressBar({
  value,
  max = 100,
  height = "sm",
  variant = "primary",
  showLabel,
  className,
  animated,
  label,
}: ProgressBarProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100));

  return (
    <div className={cn("w-full", className)}>
      <div
        className={cn(
          "w-full rounded-full bg-white/10 overflow-hidden",
          heightMap[height],
        )}
        aria-label={label ?? "progress"}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-700 ease-out",
            variantMap[variant],
            animated && "animate-pulse",
          )}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-muted-foreground mt-1 block">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  );
}
