import { c as createLucideIcon, u as useAppStore, r as reactExports, j as jsxRuntimeExports } from "./index-B_K-ShrN.js";
import { G as GlassCard } from "./GlassCard-BfoKUSY6.js";
import { P as ProgressBar } from "./ProgressBar-39RQhS2r.js";
import { T as TrendingUp } from "./trending-up-5RpID9BL.js";
import { C as Clock, a as Circle } from "./clock-DTMgv3jl.js";
import { C as CircleCheck } from "./circle-check-CkJFSVLy.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja"
    }
  ],
  ["path", { d: "M9 13a4.5 4.5 0 0 0 3-4", key: "10igwf" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M12 13h4", key: "1ku699" }],
  ["path", { d: "M12 18h6a2 2 0 0 1 2 2v1", key: "105ag5" }],
  ["path", { d: "M12 8h8", key: "1lhi5i" }],
  ["path", { d: "M16 8V5a2 2 0 0 1 2-2", key: "u6izg6" }],
  ["circle", { cx: "16", cy: "13", r: ".5", key: "ry7gng" }],
  ["circle", { cx: "18", cy: "3", r: ".5", key: "1aiba7" }],
  ["circle", { cx: "20", cy: "21", r: ".5", key: "yhc1fs" }],
  ["circle", { cx: "20", cy: "8", r: ".5", key: "1e43v0" }]
];
const BrainCircuit = createLucideIcon("brain-circuit", __iconNode);
const AI_SUGGESTIONS = [
  "Focus on your top 3 priorities before noon — peak cognitive hours are precious.",
  "Take a 5-min mindful break every 25 minutes to sustain deep energy.",
  "Consistency beats intensity. Small daily actions compound into big results.",
  "80% of your results come from 20% of your tasks. Choose wisely today.",
  "Protect your mornings. The first hour sets the tone for the entire day.",
  "Your best work happens when you're rested. Sleep is a productivity tool."
];
const PRIORITY_BADGE = {
  high: "bg-red-500/20 text-red-300 border border-red-500/30",
  medium: "bg-amber-500/20 text-amber-300 border border-amber-500/30",
  low: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30"
};
function HomePage() {
  const { tasks, habits, toggleTask } = useAppStore();
  const [suggestionIdx] = reactExports.useState(
    () => Math.floor(Date.now() / 864e5) % AI_SUGGESTIONS.length
  );
  const completedTasks = tasks.filter((t) => t.completed).length;
  const completedHabits = habits.filter((h) => h.completedToday).length;
  const total = tasks.length + habits.length;
  const productivityScore = total > 0 ? Math.round((completedTasks + completedHabits) / total * 100) : 0;
  const upNextTasks = tasks.filter((t) => !t.completed).sort((a, b) => a.time.localeCompare(b.time)).slice(0, 3);
  const today = (/* @__PURE__ */ new Date()).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric"
  });
  function handleToggle(id) {
    toggleTask(id);
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 flex flex-col gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: today }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold mt-0.5", children: "Good day! ✨" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-2xl gradient-primary flex items-center justify-center shadow-lg", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { className: "w-5 h-5 text-white" }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      GlassCard,
      {
        className: "border-primary/20 bg-primary/5",
        "data-ocid": "home.ai_suggestion.card",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shrink-0 shadow-md", children: /* @__PURE__ */ jsxRuntimeExports.jsx(BrainCircuit, { className: "w-5 h-5 text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-primary mb-1 uppercase tracking-wide", children: "AI Insight" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-foreground/80 leading-relaxed", children: AI_SUGGESTIONS[suggestionIdx] })
          ] })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { "data-ocid": "home.progress.card", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-sm", children: "Today's Progress" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm font-bold text-primary", children: [
          productivityScore,
          "%"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        ProgressBar,
        {
          value: productivityScore,
          height: "md",
          variant: "primary",
          label: "Daily productivity score"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3 mt-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-2xl p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-display font-bold text-primary", children: [
            completedTasks,
            "/",
            tasks.length
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Tasks done" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-muted/50 rounded-2xl p-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-2xl font-display font-bold text-accent", children: [
            completedHabits,
            "/",
            habits.length
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Habits done" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "h3",
          {
            className: "font-display font-semibold text-sm flex items-center gap-2",
            "data-ocid": "home.upnext.section",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-4 h-4 text-muted-foreground" }),
              "Up Next"
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
          upNextTasks.length,
          " pending"
        ] })
      ] }),
      upNextTasks.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "text-center py-8", "data-ocid": "home.empty_state", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-10 h-10 text-emerald-400 mx-auto mb-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "All caught up for today! 🎉" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "You've crushed every task. Enjoy the rest of your day." })
      ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-2", children: upNextTasks.map((task, idx) => {
        const priorityClass = PRIORITY_BADGE[task.priority] ?? PRIORITY_BADGE.low;
        return /* @__PURE__ */ jsxRuntimeExports.jsx(
          GlassCard,
          {
            noPadding: true,
            "data-ocid": `home.task.item.${idx + 1}`,
            className: "p-3",
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `home.task.checkbox.${idx + 1}`,
                  onClick: () => handleToggle(task.id),
                  className: "shrink-0 w-8 h-8 rounded-full border-2 border-white/20 flex items-center justify-center hover:border-primary/60 hover:bg-primary/10 active:scale-95 transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                  "aria-label": `Mark "${task.title}" as complete`,
                  children: task.completed ? /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-5 h-5 text-primary" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "w-4 h-4 text-muted-foreground" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: task.title }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5 flex items-center gap-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 shrink-0" }),
                  task.time
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: `text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize ${priorityClass}`,
                  children: task.priority
                }
              )
            ] })
          },
          String(task.id)
        );
      }) })
    ] })
  ] });
}
export {
  HomePage as default
};
