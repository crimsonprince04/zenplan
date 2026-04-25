import GameTypes "../types/gamification";

module {
  public func computeLevel(xp : Nat) : Nat {
    xp / 100;
  };

  public func addXP(
    currentXP : Nat,
    amount : Nat,
  ) : (Nat, Nat) {
    let newXP = currentXP + amount;
    let newLevel = newXP / 100;
    (newXP, newLevel);
  };

  public func getGameState(xp : Nat, level : Nat) : GameTypes.GameState {
    { xp; level };
  };
};
