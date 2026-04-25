import List "mo:core/List";
import GoalTypes "../types/goals";
import Common "../types/common";
import GoalLib "../lib/goals";

mixin (
  goals : List.List<GoalTypes.Goal>,
) {
  public query func getGoals() : async [GoalTypes.Goal] {
    GoalLib.getGoals(goals);
  };

  public func updateGoalProgress(id : Common.GoalId, progress : Nat) : async Bool {
    GoalLib.updateGoalProgress(goals, id, progress);
  };
};
