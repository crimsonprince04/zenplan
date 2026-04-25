import Common "common";

module {
  public type Habit = {
    id : Common.HabitId;
    title : Text;
    category : Text;
    streak : Nat;
    completedToday : Bool;
    lastCompletedDate : Common.Timestamp;
  };

  public type CreateHabitArgs = {
    title : Text;
    category : Text;
  };

  public type UpdateHabitArgs = {
    id : Common.HabitId;
    title : Text;
    category : Text;
  };
};
