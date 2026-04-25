import { c as createLucideIcon, u as useAppStore, j as jsxRuntimeExports, T as Target } from "./index-B_K-ShrN.js";
import { G as GlassCard } from "./GlassCard-BfoKUSY6.js";
import { P as ProgressBar } from "./ProgressBar-39RQhS2r.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M8 2v4", key: "1cmpym" }],
  ["path", { d: "M16 2v4", key: "4m81vk" }],
  ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
  ["path", { d: "M3 10h18", key: "8toen8" }]
];
const Calendar = createLucideIcon("calendar", __iconNode);
const MILESTONES_MAX = 5;
function formatDeadline(deadline) {
  const date = new Date(deadline);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function milestoneFromProgress(progress) {
  return Math.round(progress / 100 * MILESTONES_MAX);
}
function GoalsPage() {
  const { goals } = useAppStore();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-5 flex flex-col gap-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold", children: "My Goals" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
        goals.length,
        " active goals"
      ] })
    ] }) }),
    goals.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(GlassCard, { className: "text-center py-12", "data-ocid": "goals.empty_state", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-10 h-10 text-muted-foreground mx-auto mb-3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium", children: "No goals set" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Tap + to define your first goal" })
    ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-col gap-4", children: goals.map((goal, idx) => {
      const pct = Number(goal.progress);
      const milestone = milestoneFromProgress(pct);
      const formattedDeadline = formatDeadline(goal.deadline);
      return /* @__PURE__ */ jsxRuntimeExports.jsxs(
        GlassCard,
        {
          "data-ocid": `goals.item.${idx + 1}`,
          className: "p-4",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-bold uppercase tracking-widest text-indigo-400 block mb-2", children: goal.category }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display text-base font-bold leading-snug flex-1 min-w-0", children: goal.title }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: `font-display text-2xl font-extrabold shrink-0 leading-none ${pct > 70 ? "text-emerald-400" : "text-indigo-400"}`,
                  children: [
                    pct,
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold", children: "%" })
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProgressBar,
              {
                value: pct,
                height: "md",
                variant: pct > 70 ? "success" : "primary",
                label: `${goal.title} progress`,
                className: "mb-4"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-3 border-t border-white/8", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Target, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
                  "Milestone ",
                  milestone,
                  "/",
                  MILESTONES_MAX
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium", children: formattedDeadline })
              ] })
            ] })
          ]
        },
        String(goal.id)
      );
    }) })
  ] });
}
export {
  GoalsPage as default
};
