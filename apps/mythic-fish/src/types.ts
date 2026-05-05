export type CpuMode = "goldfish" | "aggro" | "combo";
export type GamePhase = "setup" | "playing";
export type GameResult = "player" | "cpu" | "draw";
export type PlayerType = "player" | "cpu";

export type Stats = {
    cpuWins: number;
    draws: number;
    playerWins: number;
};

export type GameConfig = {
    cpuMode: CpuMode;
    damagePerTurn: number;
    turnLimit: number;
};

export type GameState = {
    config: GameConfig;
    runtime: {
        activePlayer: PlayerType;
        cpuLife: number;
        isGameOver: boolean;
        phase: GamePhase;
        playerLife: number;
        turn: number;
    };
    stats: Stats;
    gameNumber: number;
};
