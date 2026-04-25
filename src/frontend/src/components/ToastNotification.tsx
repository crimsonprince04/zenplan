import { cn } from "@/lib/utils";
import { CheckCircle, Info, Star, Trophy, X } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import type { ToastMessage } from "../types";

const TOAST_ICONS = {
  xp: Star,
  levelup: Trophy,
  success: CheckCircle,
  info: Info,
};

const TOAST_STYLES = {
  xp: "from-amber-500/20 to-orange-500/20 border-amber-400/30 text-amber-300",
  levelup:
    "from-violet-500/20 to-purple-600/20 border-violet-400/30 text-violet-200",
  success:
    "from-emerald-500/20 to-teal-500/20 border-emerald-400/30 text-emerald-300",
  info: "from-primary/20 to-accent/20 border-primary/30 text-foreground",
};

function Toast({ toast }: { toast: ToastMessage }) {
  const removeToast = useAppStore((s) => s.removeToast);
  const Icon = TOAST_ICONS[toast.type];

  return (
    <div
      data-ocid="toast"
      className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-2xl border backdrop-blur-xl",
        "bg-gradient-to-r shadow-elevated",
        "animate-in slide-in-from-top-2 fade-in duration-300",
        TOAST_STYLES[toast.type],
      )}
    >
      <Icon className="w-4 h-4 shrink-0" />
      <p className="text-sm font-medium flex-1">{toast.message}</p>
      <button
        type="button"
        onClick={() => removeToast(toast.id)}
        className="p-0.5 rounded-full hover:bg-white/10 transition-smooth shrink-0"
        aria-label="Dismiss"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

export function ToastContainer() {
  const toasts = useAppStore((s) => s.toasts);

  if (!toasts.length) return null;

  return (
    <div
      aria-live="polite"
      aria-label="Notifications"
      className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-[440px] px-4 flex flex-col gap-2 pointer-events-none"
    >
      {toasts.map((toast) => (
        <div key={toast.id} className="pointer-events-auto">
          <Toast toast={toast} />
        </div>
      ))}
    </div>
  );
}
