import List "mo:core/List";
import Time "mo:core/Time";
import HabitTypes "../types/habits";
import Common "../types/common";
import HabitLib "../lib/habits";

mixin (
  habits : List.List<HabitTypes.Habit>,
  nextHabitId : Common.Counter,
) {
  public func createHabit(args : HabitTypes.CreateHabitArgs) : async HabitTypes.Habit {
    let (habit, newId) = HabitLib.createHabit(habits, nextHabitId.value, args);
    nextHabitId.value := newId;
    habit;
  };

  public query func getHabits() : async [HabitTypes.Habit] {
    HabitLib.getHabits(habits);
  };

  public func updateHabit(args : HabitTypes.UpdateHabitArgs) : async Bool {
    HabitLib.updateHabit(habits, args);
  };

  public func deleteHabit(id : Common.HabitId) : async Bool {
    HabitLib.deleteHabit(habits, id);
  };

  public func toggleHabitComplete(id : Common.HabitId) : async Bool {
    let now = Time.now();
    HabitLib.toggleHabitComplete(habits, id, now);
  };
};
