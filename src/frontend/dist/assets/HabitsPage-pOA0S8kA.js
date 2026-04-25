import { c as createLucideIcon, u as useAppStore, j as jsxRuntimeExports, P as Plus } from "./index-B_K-ShrN.js";
import { G as GlassCard } from "./GlassCard-BfoKUSY6.js";
import { F as Flame } from "./flame-Bk_u5epA.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
      key: "1yiouv"
    }
  ],
  ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }]
];
const Award = createLucideIcon("award", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode);
function HabitsPage() {
  const { habits, toggleHabit } = useAppStore();
  const completedToday = habits.filter((h) => h.completedToday).length;
  const totalStreak = habits.reduce((acc, h) => acc + Number(h.streak), 0);
  const consistencyPct = habits.length > 0 ? Math.round(completedToday / habits.length * 100) : 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 flex flex-col gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold", children: "Habits" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
        completedToday,
        "/",
        habits.length,
        " completed today"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-xl bg-orange-400/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-4 h-4 text-orange-400" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground leading-tight", children: "Total Streaks" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-3xl font-bold tracking-tight", children: totalStreak }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "streak days" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 rounded-xl bg-indigo-400/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Award, { className: "w-4 h-4 text-indigo-400" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-semibold text-muted-foreground leading-tight", children: "Daily Consistency" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "font-display text-3xl font-bold tracking-tight", children: [
          consistencyPct,
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-base font-medium", children: "%" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "today" })
      ] })
    ] }),
    habits.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "text-center py-10", "data-ocid": "habits.empty_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "No habits yet" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Tap + to start your first habit" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-3", children: habits.map((habit, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      GlassCard,
      {
        "data-ocid": `habits.item.${idx + 1}`,
        className: "p-4",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": `habits.checkbox.${idx + 1}`,
              onClick: () => toggleHabit(habit.id),
              "aria-label": `Toggle habit: ${habit.title}`,
              className: [
                "shrink-0 w-14 h-14 rounded-2xl flex items-center justify-center",
                "transition-smooth active:scale-90 hover:scale-105 focus-visible:outline-none",
                "focus-visible:ring-2 focus-visible:ring-primary/50",
                habit.completedToday ? "gradient-success shadow-lg shadow-green-500/20" : "bg-white/8 border border-white/10"
              ].join(" "),
              children: habit.completedToday ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Check,
                {
                  className: "text-white",
                  style: { width: 28, height: 28 },
                  strokeWidth: 2.5
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                Plus,
                {
                  className: "text-muted-foreground",
                  style: { width: 28, height: 28 },
                  strokeWidth: 2
                }
              )
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `text-sm font-semibold leading-snug ${habit.completedToday ? "line-through text-muted-foreground" : "text-foreground"}`,
                children: habit.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full bg-indigo-400/15 text-indigo-400", children: habit.category }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-xs text-orange-400 font-medium", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "w-3.5 h-3.5" }),
                Number(habit.streak)
              ] })
            ] })
          ] })
        ] })
      },
      String(habit.id)
    )) })
  ] });
}
export {
  HabitsPage as default
};
