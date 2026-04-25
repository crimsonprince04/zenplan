import GameTypes "../types/gamification";
import GameLib "../lib/gamification";

mixin (state : GameTypes.GameStateStore) {
  public query func getGameState() : async GameTypes.GameState {
    GameLib.getGameState(state.xp, state.level);
  };

  public func addXP(amount : Nat) : async GameTypes.GameState {
    let (newXP, newLevel) = GameLib.addXP(state.xp, amount);
    state.xp := newXP;
    state.level := newLevel;
    GameLib.getGameState(state.xp, state.level);
  };

  public query func getLevel() : async Nat {
    state.level;
  };
};
