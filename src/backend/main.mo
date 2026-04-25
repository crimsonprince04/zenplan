import List "mo:core/List";
import TaskTypes "types/tasks";
import HabitTypes "types/habits";
import GoalTypes "types/goals";
import GameTypes "types/gamification";
import Common "types/common";
import GoalLib "lib/goals";
import TasksApi "mixins/tasks-api";
import HabitsApi "mixins/habits-api";
import GoalsApi "mixins/goals-api";
import GameApi "mixins/gamification-api";

actor {
  let tasks = List.empty<TaskTypes.Task>();
  let nextTaskId : Common.Counter = { var value = 0 };

  let habits = List.empty<HabitTypes.Habit>();
  let nextHabitId : Common.Counter = { var value = 0 };

  let goals = List.empty<GoalTypes.Goal>();
  var goalsSeeded : Bool = false;

  let gameState : GameTypes.GameStateStore = { var xp = 0; var level = 0 };

  // Seed default goals on first load
  if (not goalsSeeded) {
    GoalLib.seedDefaultGoals(goals);
    goalsSeeded := true;
  };

  include TasksApi(tasks, nextTaskId);
  include HabitsApi(habits, nextHabitId);
  include GoalsApi(goals);
  include GameApi(gameState);
};
