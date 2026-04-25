import { cn } from "@/lib/utils";
import {
  Activity,
  CalendarDays,
  Home,
  PieChart,
  Plus,
  Target,
} from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import type { TabName } from "../types";

const NAV_ITEMS: { tab: TabName; icon: typeof Home; label: string }[] = [
  { tab: "home", icon: Home, label: "Home" },
  { tab: "planner", icon: CalendarDays, label: "Planner" },
  { tab: "habits", icon: Activity, label: "Habits" },
  { tab: "goals", icon: Target, label: "Goals" },
  { tab: "insights", icon: PieChart, label: "Stats" },
];

export function BottomNav() {
  const { activeTab, setActiveTab, setAddModalOpen } = useAppStore();

  return (
    <nav
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[480px] z-40"
      aria-label="Main navigation"
    >
      <div className="mx-3 mb-3 rounded-2xl glass-dark border border-white/10 backdrop-blur-xl shadow-elevated">
        <div className="flex items-center justify-around px-2 py-2">
          {NAV_ITEMS.slice(0, 2).map(({ tab, icon: Icon, label }) => (
            <button
              type="button"
              key={tab}
              data-ocid={`nav.${tab}`}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-smooth min-w-[44px]",
                activeTab === tab
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
              aria-label={label}
              aria-current={activeTab === tab ? "page" : undefined}
            >
              <Icon
                className={cn(
                  "w-5 h-5",
                  activeTab === tab && "drop-shadow-[0_0_6px_currentColor]",
                )}
              />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          ))}

          {/* Center floating button */}
          <button
            type="button"
            data-ocid="nav.add_button"
            onClick={() => setAddModalOpen(true)}
            className="flex items-center justify-center w-14 h-14 rounded-2xl gradient-primary shadow-elevated -mt-5 transition-smooth hover:scale-105 active:scale-95"
            aria-label="Add new item"
          >
            <Plus className="w-7 h-7 text-white" strokeWidth={2.5} />
          </button>

          {NAV_ITEMS.slice(2).map(({ tab, icon: Icon, label }) => (
            <button
              type="button"
              key={tab}
              data-ocid={`nav.${tab}`}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "flex flex-col items-center gap-0.5 px-4 py-2 rounded-xl transition-smooth min-w-[44px]",
                activeTab === tab
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              )}
              aria-label={label}
              aria-current={activeTab === tab ? "page" : undefined}
            >
              <Icon
                className={cn(
                  "w-5 h-5",
                  activeTab === tab && "drop-shadow-[0_0_6px_currentColor]",
                )}
              />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
