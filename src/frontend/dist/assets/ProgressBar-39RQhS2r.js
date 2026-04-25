import { j as jsxRuntimeExports, e as cn } from "./index-B_K-ShrN.js";
const heightMap = {
  xs: "h-1",
  sm: "h-1.5",
  md: "h-2.5",
  lg: "h-4"
};
const variantMap = {
  primary: "gradient-primary",
  gamification: "gradient-gamification",
  success: "gradient-success",
  accent: "bg-accent"
};
function ProgressBar({
  value,
  max = 100,
  height = "sm",
  variant = "primary",
  showLabel,
  className,
  animated,
  label
}) {
  const pct = Math.min(100, Math.max(0, value / max * 100));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("w-full", className), children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "w-full rounded-full bg-white/10 overflow-hidden",
          heightMap[height]
        ),
        "aria-label": label ?? "progress",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "h-full rounded-full transition-all duration-700 ease-out",
              variantMap[variant],
              animated && "animate-pulse"
            ),
            style: { width: `${pct}%` }
          }
        )
      }
    ),
    showLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground mt-1 block", children: [
      Math.round(pct),
      "%"
    ] })
  ] });
}
export {
  ProgressBar as P
};
