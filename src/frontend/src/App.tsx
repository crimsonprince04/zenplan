import { useActor } from "@caffeineai/core-infrastructure";
import { Moon, Sun, Zap } from "lucide-react";
import { Suspense, lazy, useEffect } from "react";
import { createActor } from "./backend";
import { AddModal } from "./components/AddModal";
import { BottomNav } from "./components/BottomNav";
import { FocusMode } from "./components/FocusMode";
import { ThemeProvider } from "./components/ThemeProvider";
import { ToastContainer } from "./components/ToastNotification";
import { useAppStore } from "./store/useAppStore";

const HomePage = lazy(() => import("./pages/HomePage"));
const PlannerPage = lazy(() => import("./pages/PlannerPage"));
const HabitsPage = lazy(() => import("./pages/HabitsPage"));
const GoalsPage = lazy(() => import("./pages/GoalsPage"));
const InsightsPage = lazy(() => import("./pages/InsightsPage"));

function PageLoader() {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="w-8 h-8 rounded-full border-2 border-primary/30 border-t-primary animate-spin" />
    </div>
  );
}

function Header() {
  const { gameState, toggleTheme, theme } = useAppStore();
  const xpPct = Math.round(
    (Number(gameState.xp) / (Number(gameState.level) * 100)) * 100,
  );

  return (
    <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-xl border-b border-white/10">
      <div className="flex items-center justify-between px-4 pt-4 pb-3">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg gradient-primary flex items-center justify-center">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <h1 className="font-display font-bold text-lg tracking-tight">
            ZenPlan.
          </h1>
        </div>
        <div className="flex items-center gap-3">
          {/* Level badge */}
          <div
            data-ocid="header.level_badge"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl gradient-gamification"
          >
            <span className="text-xs font-bold text-white">
              Lv.{Number(gameState.level)}
            </span>
            <div className="w-16 h-1.5 rounded-full bg-black/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-white/70 transition-all duration-700"
                style={{ width: `${xpPct}%` }}
              />
            </div>
            <span className="text-[10px] text-white/80">
              {Number(gameState.xp)}xp
            </span>
          </div>
          {/* Theme toggle */}
          <button
            type="button"
            data-ocid="header.theme_toggle"
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl bg-muted border border-white/10 flex items-center justify-center hover:bg-muted/80 transition-smooth"
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-primary" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

function AmbientBlobs() {
  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0"
      aria-hidden
    >
      <div className="absolute -top-32 -left-32 w-72 h-72 rounded-full bg-primary/10 blur-3xl animate-float" />
      <div
        className="absolute top-1/2 -right-24 w-64 h-64 rounded-full bg-accent/8 blur-3xl"
        style={{ animationDelay: "1.5s" }}
      />
      <div
        className="absolute -bottom-24 left-1/4 w-80 h-80 rounded-full bg-primary/6 blur-3xl animate-float"
        style={{ animationDelay: "3s" }}
      />
    </div>
  );
}

function ActivePage() {
  const activeTab = useAppStore((s) => s.activeTab);

  return (
    <Suspense fallback={<PageLoader />}>
      {activeTab === "home" && <HomePage />}
      {activeTab === "planner" && <PlannerPage />}
      {activeTab === "habits" && <HabitsPage />}
      {activeTab === "goals" && <GoalsPage />}
      {activeTab === "insights" && <InsightsPage />}
    </Suspense>
  );
}

function AppInner() {
  const { actor } = useActor(createActor);
  const { loadData, loadedOnce, tasks, focusMode, setFocusMode, toggleTask } =
    useAppStore();

  // Load backend data on mount once actor is ready
  useEffect(() => {
    if (actor && !loadedOnce) {
      loadData(actor);
    }
  }, [actor, loadData, loadedOnce]);

  const firstPendingTask = tasks.find((t) => !t.completed) ?? null;

  const handleCompleteTask = () => {
    if (firstPendingTask) {
      toggleTask(firstPendingTask.id, actor ?? undefined);
    }
  };

  return (
    <div className="relative min-h-screen bg-background flex flex-col">
      <AmbientBlobs />
      <div className="relative z-10 flex flex-col min-h-screen max-w-[480px] mx-auto w-full">
        <Header />
        <main className="flex-1 overflow-y-auto pb-28">
          <ActivePage />
        </main>
        <BottomNav />
      </div>
      <ToastContainer />
      <AddModal />
      <FocusMode
        isOpen={focusMode}
        onClose={() => setFocusMode(false)}
        firstPendingTask={firstPendingTask}
        onCompleteTask={handleCompleteTask}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  );
}
