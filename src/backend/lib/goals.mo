import List "mo:core/List";
import GoalTypes "../types/goals";
import Common "../types/common";

module {
  public func seedDefaultGoals(goals : List.List<GoalTypes.Goal>) {
    goals.add({ id = 0; title = "Launch Startup MVP"; category = "Career"; progress = 65; deadline = "2026-12-31" });
    goals.add({ id = 1; title = "Run a Marathon"; category = "Health"; progress = 30; deadline = "2026-10-01" });
    goals.add({ id = 2; title = "Save $10,000"; category = "Finance"; progress = 80; deadline = "2026-12-31" });
  };

  public func getGoals(goals : List.List<GoalTypes.Goal>) : [GoalTypes.Goal] {
    goals.toArray();
  };

  public func updateGoalProgress(
    goals : List.List<GoalTypes.Goal>,
    id : Common.GoalId,
    progress : Nat,
  ) : Bool {
    var found = false;
    let clamped = if (progress > 100) { 100 } else { progress };
    goals.mapInPlace(func(g) {
      if (g.id == id) {
        found := true;
        { g with progress = clamped };
      } else { g };
    });
    found;
  };
};
