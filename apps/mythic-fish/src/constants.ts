import { LocalFireDepartment, Mediation, SetMeal } from "@mui/icons-material";

import type { CpuMode, GameState } from "./types";

export const CPU_MODE_LABELS: Record<CpuMode, string> = {
    goldfish: "Goldfish",
    aggro: "Aggro",
    combo: "Combo",
};

export const CPU_MODE_ICONS: Record<CpuMode, React.FC> = {
    goldfish: SetMeal,
    aggro: LocalFireDepartment,
    combo: Mediation,
};

export const GAME_STATE_DEFAULT_VALUES: GameState = {
    config: {
        cpuMode: "goldfish" as CpuMode,
        damagePerTurn: 3,
        turnLimit: 6,
    },
    gameNumber: 1,
    runtime: {
        activePlayer: "player" as const,
        cpuLife: 20,
        isGameOver: false,
        phase: "setup" as const,
        playerLife: 20,
        turn: 1,
    },
    stats: {
        draws: 0,
        cpuWins: 0,
        playerWins: 0,
    },
};
