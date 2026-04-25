import { cn } from "@/lib/utils";
import { useActor } from "@caffeineai/core-infrastructure";
import { X } from "lucide-react";
import { useState } from "react";
import { createActor } from "../backend";
import { useAppStore } from "../store/useAppStore";
import type { Task } from "../types";

type ModalTab = "task" | "habit";

export function AddModal() {
  const { actor } = useActor(createActor);
  const { isAddModalOpen, setAddModalOpen, createTask, createHabit } =
    useAppStore();
  const [modalTab, setModalTab] = useState<ModalTab>("task");

  const [taskTitle, setTaskTitle] = useState("");
  const [taskTime, setTaskTime] = useState("09:00");
  const [taskPriority, setTaskPriority] = useState<Task["priority"]>("medium");
  const [taskCategory, setTaskCategory] = useState("");

  const [habitTitle, setHabitTitle] = useState("");
  const [habitCategory, setHabitCategory] = useState("");

  const resetForms = () => {
    setTaskTitle("");
    setTaskTime("09:00");
    setTaskPriority("medium");
    setTaskCategory("");
    setHabitTitle("");
    setHabitCategory("");
  };

  const handleClose = () => {
    resetForms();
    setAddModalOpen(false);
  };

  const handleBackdropKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") handleClose();
  };

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskTitle.trim() || !actor) return;
    createTask(actor, {
      title: taskTitle.trim(),
      time: taskTime,
      priority: taskPriority,
      category: taskCategory.trim() || "general",
    });
    handleClose();
  };

  const handleHabitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!habitTitle.trim() || !actor) return;
    createHabit(actor, {
      title: habitTitle.trim(),
      category: habitCategory.trim() || "general",
    });
    handleClose();
  };

  if (!isAddModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center"
      data-ocid="add.dialog"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={handleClose}
        onKeyDown={handleBackdropKeyDown}
        role="presentation"
      />
      <div className="relative w-full max-w-[480px] rounded-t-3xl bg-card border-t border-white/10 shadow-elevated animate-in slide-in-from-bottom duration-300 pb-8">
        <div className="flex items-center justify-between px-5 pt-5 pb-4">
          <h2 className="font-display text-lg font-semibold">Add New</h2>
          <button
            type="button"
            data-ocid="add.close_button"
            onClick={handleClose}
            className="p-2 rounded-xl hover:bg-muted transition-smooth"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex mx-5 mb-5 p-1 rounded-xl bg-muted gap-1">
          {(["task", "habit"] as const).map((t) => (
            <button
              type="button"
              key={t}
              data-ocid={`add.${t}_tab`}
              onClick={() => setModalTab(t)}
              className={cn(
                "flex-1 py-2 rounded-lg text-sm font-medium capitalize transition-smooth",
                modalTab === t
                  ? "gradient-primary text-white shadow-xs"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {t}
            </button>
          ))}
        </div>

        {modalTab === "task" && (
          <form
            onSubmit={handleTaskSubmit}
            className="px-5 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="task-title"
                className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
              >
                Task title
              </label>
              <input
                id="task-title"
                data-ocid="task.input"
                value={taskTitle}
                onChange={(e) => setTaskTitle(e.target.value)}
                placeholder="e.g. Review project brief..."
                className="w-full px-4 py-3 rounded-xl bg-muted border border-white/10 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="task-time"
                  className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
                >
                  Time
                </label>
                <input
                  id="task-time"
                  data-ocid="task.time_input"
                  type="time"
                  value={taskTime}
                  onChange={(e) => setTaskTime(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-white/10 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="task-priority"
                  className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
                >
                  Priority
                </label>
                <select
                  id="task-priority"
                  data-ocid="task.priority_select"
                  value={taskPriority}
                  onChange={(e) =>
                    setTaskPriority(e.target.value as Task["priority"])
                  }
                  className="w-full px-4 py-3 rounded-xl bg-muted border border-white/10 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth appearance-none"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="task-category"
                className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
              >
                Category
              </label>
              <input
                id="task-category"
                data-ocid="task.category_input"
                value={taskCategory}
                onChange={(e) => setTaskCategory(e.target.value)}
                placeholder="e.g. work, wellness, learning..."
                className="w-full px-4 py-3 rounded-xl bg-muted border border-white/10 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth"
              />
            </div>
            <button
              type="submit"
              data-ocid="task.submit_button"
              className="w-full py-3.5 rounded-xl gradient-primary text-white font-semibold text-sm transition-smooth hover:opacity-90 active:scale-[0.98] mt-1"
            >
              Create Task
            </button>
          </form>
        )}

        {modalTab === "habit" && (
          <form
            onSubmit={handleHabitSubmit}
            className="px-5 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="habit-title"
                className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
              >
                Habit title
              </label>
              <input
                id="habit-title"
                data-ocid="habit.input"
                value={habitTitle}
                onChange={(e) => setHabitTitle(e.target.value)}
                placeholder="e.g. Meditate 10 minutes..."
                className="w-full px-4 py-3 rounded-xl bg-muted border border-white/10 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth"
                required
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="habit-category"
                className="text-xs font-medium text-muted-foreground uppercase tracking-wide"
              >
                Category
              </label>
              <input
                id="habit-category"
                data-ocid="habit.category_input"
                value={habitCategory}
                onChange={(e) => setHabitCategory(e.target.value)}
                placeholder="e.g. mindfulness, fitness, focus..."
                className="w-full px-4 py-3 rounded-xl bg-muted border border-white/10 text-foreground placeholder:text-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth"
              />
            </div>
            <button
              type="submit"
              data-ocid="habit.submit_button"
              className="w-full py-3.5 rounded-xl gradient-primary text-white font-semibold text-sm transition-smooth hover:opacity-90 active:scale-[0.98] mt-1"
            >
              Create Habit
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
