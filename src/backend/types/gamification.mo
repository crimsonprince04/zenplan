module {
  public type GameState = {
    xp : Nat;
    level : Nat;
  };

  public type GameStateStore = {
    var xp : Nat;
    var level : Nat;
  };
};
