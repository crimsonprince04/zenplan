import List "mo:core/List";
import HabitTypes "../types/habits";
import Common "../types/common";

module {
  // One day in nanoseconds
  let _DAY_NS : Int = 86_400_000_000_000;

  public func createHabit(
    habits : List.List<HabitTypes.Habit>,
    nextId : Nat,
    args : HabitTypes.CreateHabitArgs,
  ) : (HabitTypes.Habit, Nat) {
    let habit : HabitTypes.Habit = {
      id = nextId;
      title = args.title;
      category = args.category;
      streak = 0;
      completedToday = false;
      lastCompletedDate = 0;
    };
    habits.add(habit);
    (habit, nextId + 1);
  };

  public func getHabits(habits : List.List<HabitTypes.Habit>) : [HabitTypes.Habit] {
    habits.toArray();
  };

  public func updateHabit(
    habits : List.List<HabitTypes.Habit>,
    args : HabitTypes.UpdateHabitArgs,
  ) : Bool {
    var found = false;
    habits.mapInPlace(func(h) {
      if (h.id == args.id) {
        found := true;
        { h with title = args.title; category = args.category };
      } else { h };
    });
    found;
  };

  public func deleteHabit(
    habits : List.List<HabitTypes.Habit>,
    id : Common.HabitId,
  ) : Bool {
    let sizeBefore = habits.size();
    let filtered = habits.filter(func(h) { h.id != id });
    habits.clear();
    habits.append(filtered);
    habits.size() < sizeBefore;
  };

  public func toggleHabitComplete(
    habits : List.List<HabitTypes.Habit>,
    id : Common.HabitId,
    now : Common.Timestamp,
  ) : Bool {
    var found = false;
    habits.mapInPlace(func(h) {
      if (h.id == id) {
        found := true;
        if (h.completedToday) {
          // Uncomplete: reset streak
          { h with completedToday = false; streak = 0; lastCompletedDate = 0 };
        } else {
          // Complete: increment streak
          let newStreak = h.streak + 1;
          { h with completedToday = true; streak = newStreak; lastCompletedDate = now };
        };
      } else { h };
    });
    found;
  };
};
