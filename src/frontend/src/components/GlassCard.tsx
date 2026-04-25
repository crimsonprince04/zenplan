import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  noPadding?: boolean;
  "data-ocid"?: string;
}

export function GlassCard({
  children,
  className,
  onClick,
  noPadding,
  "data-ocid": dataOcid,
}: GlassCardProps) {
  const handleKeyDown = onClick
    ? (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === "Enter" || e.key === " ") onClick();
      }
    : undefined;

  return (
    <div
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      data-ocid={dataOcid}
      className={cn(
        "rounded-3xl border border-white/10",
        "bg-white/5 backdrop-blur-xl",
        "dark:bg-white/5 dark:border-white/10",
        "shadow-glass transition-smooth",
        !noPadding && "p-4",
        onClick &&
          "cursor-pointer hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
        className,
      )}
    >
      {children}
    </div>
  );
}
