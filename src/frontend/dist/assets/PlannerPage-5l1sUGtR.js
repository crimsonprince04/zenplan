import { u as useAppStore, r as reactExports, j as jsxRuntimeExports, Z as Zap } from "./index-B_K-ShrN.js";
import { G as GlassCard } from "./GlassCard-BfoKUSY6.js";
import { C as Clock, a as Circle } from "./clock-DTMgv3jl.js";
import { C as CircleCheck } from "./circle-check-CkJFSVLy.js";
const PRIORITY_BADGE = {
  high: "bg-red-500/20 text-red-300 border border-red-500/30",
  medium: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  low: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
};
function getWeekDays(fromMonday = true) {
  const today = /* @__PURE__ */ new Date();
  const day = today.getDay();
  const diffToMon = fromMonday ? day === 0 ? -6 : 1 - day : 0;
  const monday = new Date(today);
  monday.setDate(today.getDate() + diffToMon);
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d;
  });
}
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
function FocusModeOverlay({ onClose }) {
  const { tasks, toggleTask } = useAppStore();
  const nextTask = tasks.find((t) => !t.completed);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-50 bg-background/95 backdrop-blur-2xl flex flex-col items-center justify-center p-6",
      "data-ocid": "planner.focus_mode.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-10 text-center", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-7 h-7 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-3xl font-bold", children: "Focus Mode" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Stay locked in. One task at a time." })
        ] }),
        nextTask ? /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "w-full max-w-sm mb-6 border-primary/20 bg-primary/5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary uppercase tracking-wide mb-2", children: "Current Focus" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-display font-bold leading-snug", children: nextTask.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: nextTask.time }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: `ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${PRIORITY_BADGE[nextTask.priority] ?? PRIORITY_BADGE.low}`,
                children: nextTask.priority
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              "data-ocid": "planner.focus_mode.complete_button",
              onClick: () => toggleTask(nextTask.id),
              className: "mt-4 w-full py-2.5 rounded-2xl gradient-success text-white text-sm font-semibold flex items-center justify-center gap-2 active:scale-[0.98] transition-smooth",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4" }),
                "Mark Complete"
              ]
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "w-full max-w-sm mb-6 text-center py-8", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-emerald-400 mx-auto mb-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold", children: "All tasks complete! 🎉" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            type: "button",
            "data-ocid": "planner.focus_mode.close_button",
            onClick: onClose,
            className: "px-6 py-2.5 rounded-2xl bg-muted/60 border border-white/10 text-sm font-medium hover:bg-muted transition-smooth",
            children: "Exit Focus Mode"
          }
        )
      ]
    }
  );
}
function PlannerPage() {
  const { tasks, toggleTask } = useAppStore();
  const weekDays = getWeekDays();
  const todayIdx = (() => {
    const d = (/* @__PURE__ */ new Date()).getDay();
    return d === 0 ? 6 : d - 1;
  })();
  const [selectedDayIdx, setSelectedDayIdx] = reactExports.useState(todayIdx);
  const [localFocusMode, setLocalFocusMode] = reactExports.useState(false);
  const sortedTasks = [...tasks].sort((a, b) => a.time.localeCompare(b.time));
  const completedCount = tasks.filter((t) => t.completed).length;
  function openFocusMode() {
    setLocalFocusMode(true);
  }
  function closeFocusMode() {
    setLocalFocusMode(false);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    localFocusMode && /* @__PURE__ */ jsxRuntimeExports.jsx(FocusModeOverlay, { onClose: closeFocusMode }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 flex flex-col gap-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold", children: "Daily Planner" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
            completedCount,
            "/",
            tasks.length,
            " tasks completed"
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "data-ocid": "planner.focus_mode_button",
            onClick: openFocusMode,
            className: "flex items-center gap-1.5 px-3 py-2 rounded-2xl text-sm font-semibold text-white gradient-primary shadow-md hover:opacity-90 active:scale-[0.97] transition-smooth",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
              "Focus Mode"
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex gap-1.5 overflow-x-auto pb-0.5 scrollbar-none",
          "data-ocid": "planner.week_strip",
          children: weekDays.map((date, i) => {
            const isToday = i === todayIdx;
            const isSelected = i === selectedDayIdx;
            const dayKey = `${DAY_LABELS[i]}-${date.getDate()}`;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": `planner.day.tab.${i + 1}`,
                onClick: () => setSelectedDayIdx(i),
                className: `flex flex-col items-center gap-1 px-3 py-2 rounded-2xl min-w-[48px] transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${isSelected ? "gradient-primary text-white shadow-md" : isToday ? "bg-primary/10 border border-primary/30 text-primary" : "bg-muted/40 border border-white/10 text-muted-foreground hover:bg-muted/70"}`,
                "aria-label": `${DAY_LABELS[i]} ${date.getDate()}`,
                "aria-pressed": isSelected,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold uppercase", children: DAY_LABELS[i] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      className: `text-sm font-bold ${isSelected ? "text-white" : ""}`,
                      children: date.getDate()
                    }
                  )
                ]
              },
              dayKey
            );
          })
        }
      ),
      sortedTasks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
        GlassCard,
        {
          className: "text-center py-10",
          "data-ocid": "planner.empty_state",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "No tasks scheduled" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Tap + to add your first task" })
          ]
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex flex-col gap-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute left-[26px] top-4 bottom-4 w-px bg-white/10 pointer-events-none" }),
        sortedTasks.map((task, idx) => {
          const priorityClass = PRIORITY_BADGE[task.priority] ?? PRIORITY_BADGE.low;
          return /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `planner.task.item.${idx + 1}`,
              className: "flex gap-3 mb-3",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center shrink-0 w-[52px]", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-3 h-3 rounded-full mt-3 z-10 transition-smooth ${task.completed ? "gradient-primary shadow-sm" : "bg-white/15 border border-white/25"}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[9px] text-muted-foreground mt-1 font-mono text-center leading-tight", children: task.time })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  GlassCard,
                  {
                    className: `flex-1 transition-smooth ${task.completed ? "opacity-60" : ""}`,
                    noPadding: true,
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-3 flex items-start gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 min-w-0 gap-1", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "p",
                          {
                            className: `text-sm font-medium flex-1 truncate ${task.completed ? "line-through text-muted-foreground" : ""}`,
                            children: task.title
                          }
                        ),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "span",
                          {
                            className: `text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize shrink-0 ${priorityClass}`,
                            children: task.priority
                          }
                        )
                      ] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-primary font-semibold font-mono flex items-center gap-1", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3" }),
                          task.time
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          "button",
                          {
                            type: "button",
                            "data-ocid": `planner.task.complete_button.${idx + 1}`,
                            onClick: () => toggleTask(task.id),
                            className: `flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-xl transition-smooth active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 ${task.completed ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 cursor-default" : "bg-muted/60 text-muted-foreground border border-white/10 hover:bg-primary/15 hover:text-primary hover:border-primary/30"}`,
                            "aria-label": task.completed ? "Task completed" : `Mark "${task.title}" as complete`,
                            children: task.completed ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
                              "Completed"
                            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                              /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "w-3.5 h-3.5" }),
                              "Mark Complete"
                            ] })
                          }
                        )
                      ] })
                    ] }) })
                  }
                )
              ]
            },
            String(task.id)
          );
        })
      ] })
    ] })
  ] });
}
export {
  PlannerPage as default
};
