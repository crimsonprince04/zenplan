import Common "common";

module {
  public type Goal = {
    id : Common.GoalId;
    title : Text;
    category : Text;
    progress : Nat; // 0-100
    deadline : Text;
  };
};
