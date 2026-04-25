import { j as jsxRuntimeExports, e as cn } from "./index-B_K-ShrN.js";
function GlassCard({
  children,
  className,
  onClick,
  noPadding,
  "data-ocid": dataOcid
}) {
  const handleKeyDown = onClick ? (e) => {
    if (e.key === "Enter" || e.key === " ") onClick();
  } : void 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      onClick,
      onKeyDown: handleKeyDown,
      role: onClick ? "button" : void 0,
      tabIndex: onClick ? 0 : void 0,
      "data-ocid": dataOcid,
      className: cn(
        "rounded-3xl border border-white/10",
        "bg-white/5 backdrop-blur-xl",
        "dark:bg-white/5 dark:border-white/10",
        "shadow-glass transition-smooth",
        !noPadding && "p-4",
        onClick && "cursor-pointer hover:bg-white/10 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
        className
      ),
      children
    }
  );
}
export {
  GlassCard as G
};
