import { CheckCircle, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Task } from "../types";

const TOTAL_SECONDS = 25 * 60; // 25 minutes
const RING_RADIUS = 120;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

interface FocusModeProps {
  isOpen: boolean;
  onClose: () => void;
  firstPendingTask: Task | null;
  onCompleteTask: () => void;
}

export function FocusMode({
  isOpen,
  onClose,
  firstPendingTask,
  onCompleteTask,
}: FocusModeProps) {
  const taskTitle = firstPendingTask?.title ?? "Free Time / Reading";

  const [timeLeft, setTimeLeft] = useState(TOTAL_SECONDS);
  const [running, setRunning] = useState(true);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Reset and auto-start timer when opened
  useEffect(() => {
    if (!isOpen) return;
    setTimeLeft(TOTAL_SECONDS);
    setRunning(true);
  }, [isOpen]);

  // Countdown interval
  useEffect(() => {
    if (!isOpen) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    if (running && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, timeLeft, isOpen]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Escape key closes overlay
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  const togglePause = useCallback(() => setRunning((r) => !r), []);

  const handleMarkComplete = useCallback(() => {
    onCompleteTask();
    onClose();
  }, [onCompleteTask, onClose]);

  if (!isOpen) return null;

  const progress = (TOTAL_SECONDS - timeLeft) / TOTAL_SECONDS;
  const strokeDashoffset = RING_CIRCUMFERENCE * (1 - progress);

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-background w-full h-full max-w-none max-h-none m-0 border-0 p-0"
      data-ocid="focus_mode.dialog"
      aria-label="Focus mode"
    >
      {/* Close button */}
      <button
        type="button"
        data-ocid="focus_mode.close_button"
        onClick={onClose}
        aria-label="Exit focus mode"
        className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-muted/60 border border-white/10 flex items-center justify-center hover:bg-muted transition-smooth"
      >
        <X className="w-5 h-5 text-muted-foreground" />
      </button>

      {/* Header label */}
      <p className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-2">
        Focus Session
      </p>

      {/* Task title */}
      <p
        className="font-display text-xl font-bold text-center px-8 mb-10 max-w-xs line-clamp-2"
        data-ocid="focus_mode.task_title"
      >
        {taskTitle}
      </p>

      {/* Progress ring — 264x264 viewBox, r=120, cx=cy=132 */}
      <div className="relative mb-10" style={{ width: 264, height: 264 }}>
        <svg
          width="264"
          height="264"
          viewBox="0 0 264 264"
          style={{ transform: "rotate(-90deg)" }}
          aria-hidden="true"
        >
          {/* Track */}
          <circle
            cx="132"
            cy="132"
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth="8"
            className="text-muted/40"
          />
          {/* Progress arc */}
          <circle
            cx="132"
            cy="132"
            r={RING_RADIUS}
            fill="none"
            stroke="url(#focusGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
          <defs>
            <linearGradient id="focusGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="oklch(0.65 0.18 272)" />
              <stop offset="100%" stopColor="oklch(0.75 0.15 280)" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center countdown */}
        <div
          className="absolute inset-0 flex flex-col items-center justify-center"
          data-ocid="focus_mode.timer_display"
        >
          <span className="font-display text-5xl font-bold tabular-nums tracking-tight">
            {formatTime(timeLeft)}
          </span>
          <span className="text-xs text-muted-foreground mt-1">
            {running ? "Focusing…" : timeLeft === 0 ? "Done!" : "Paused"}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        {/* Play / Pause — grey circle per requirements */}
        <button
          type="button"
          data-ocid="focus_mode.toggle"
          onClick={togglePause}
          aria-label={running ? "Pause timer" : "Resume timer"}
          className="w-14 h-14 rounded-full bg-muted border border-white/10 flex items-center justify-center shadow-lg active:scale-95 transition-smooth hover:bg-muted/80"
        >
          {running ? (
            <svg
              className="w-6 h-6 text-foreground"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg
              className="w-6 h-6 text-foreground"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>

        {/* Indigo check button */}
        {firstPendingTask && (
          <button
            type="button"
            data-ocid="focus_mode.complete_button"
            onClick={handleMarkComplete}
            aria-label="Mark task complete and earn XP"
            className="flex items-center gap-2 px-5 py-3 rounded-full bg-indigo-500/15 border border-indigo-400/30 hover:bg-indigo-500/25 transition-smooth text-sm font-semibold text-indigo-400"
          >
            <CheckCircle className="w-4 h-4" />
            Mark Complete
          </button>
        )}
      </div>
    </dialog>
  );
}
