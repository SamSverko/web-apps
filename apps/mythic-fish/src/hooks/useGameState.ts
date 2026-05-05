import { useEffect, useState } from "react";
import type { GameConfig, GameResult, GameState, PlayerType } from "../types";
import { GAME_STATE_DEFAULT_VALUES } from "../constants";

/**
 * Custom hook to manage the game state and logic. Provides functions
 * to progress the game, reset it, and run CPU turns, as well as the
 * current state of the game.
 *
 * Only used internally by the `GameStateProvider` to provide context
 * to the rest of the app. Not intended for direct use in components.
 */
export default function useGameState() {
    const [state, setState] = useState<GameState>(GAME_STATE_DEFAULT_VALUES);

    const nextGame = (result: GameResult) => {
        setState((prev) => ({
            ...prev,
            gameNumber: prev.gameNumber + 1,

            stats: {
                cpuWins: prev.stats.cpuWins + (result === "cpu" ? 1 : 0),
                playerWins:
                    prev.stats.playerWins + (result === "player" ? 1 : 0),
                draws: prev.stats.draws + (result === "draw" ? 1 : 0),
            },

            runtime: {
                ...GAME_STATE_DEFAULT_VALUES.runtime,
                phase: "playing",
            },
        }));
    };

    const nextTurn = () => {
        setState((prev) => {
            if (prev.runtime.isGameOver) return prev;

            let nextTurnOwner: PlayerType;
            let nextTurn = prev.runtime.turn;
            let newLife = prev.runtime.playerLife;

            if (prev.runtime.activePlayer === "player") {
                nextTurnOwner = "cpu";
            } else {
                // CPU acts
                if (prev.config.cpuMode === "aggro") {
                    newLife -= prev.config.damagePerTurn;
                }

                nextTurnOwner = "player";
                nextTurn += 1;
            }

            const isGameOver =
                newLife <= 0 ||
                (prev.config.cpuMode === "combo" &&
                    nextTurn > prev.config.turnLimit);

            return {
                ...prev,
                runtime: {
                    ...prev.runtime,
                    activePlayer: nextTurnOwner,
                    isGameOver,
                    playerLife: newLife,
                    turn: nextTurn,
                },
            };
        });
    };

    const passPlayerTurn = () => {
        setState((prev) => {
            if (
                prev.runtime.activePlayer !== "player" ||
                prev.runtime.isGameOver
            )
                return prev;

            return {
                ...prev,
                runtime: {
                    ...prev.runtime,
                    activePlayer: "cpu",
                },
            };
        });
    };

    const restart = () => {
        setState(() => ({
            ...GAME_STATE_DEFAULT_VALUES,
        }));
    };

    const runCpuTurn = () => {
        setState((prev) => {
            if (prev.runtime.activePlayer !== "cpu" || prev.runtime.isGameOver)
                return prev;

            let newLife = prev.runtime.playerLife;

            if (prev.config.cpuMode === "aggro") {
                newLife -= prev.config.damagePerTurn;
            }

            const nextTurn = prev.runtime.turn + 1;

            const isGameOver =
                newLife <= 0 ||
                (prev.config.cpuMode === "combo" &&
                    nextTurn > prev.config.turnLimit);

            return {
                ...prev,
                runtime: {
                    ...prev.runtime,
                    activePlayer: "player",
                    playerLife: newLife,
                    turn: nextTurn,
                },
                isGameOver,
            };
        });
    };

    const startGame = (config: GameConfig) => {
        setState((prev) => ({
            ...prev,
            config: {
                ...config,
            },
            runtime: {
                ...prev.runtime,
                phase: "playing",
            },
        }));
    };

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            if (
                e.target instanceof HTMLElement &&
                ["INPUT", "TEXTAREA"].includes(e.target.tagName)
            ) {
                return;
            }

            // Optional: prevent key hold spam
            if (e.repeat) return;

            if (e.key === " ") {
                e.preventDefault(); // prevent page scroll
                nextTurn();
                return;
            }

            setState((prev) => {
                if (prev.runtime.isGameOver) return prev;

                const { playerLife, cpuLife } = prev.runtime;

                // Player controls (up/down)
                if (e.key === "ArrowUp") {
                    return {
                        ...prev,
                        runtime: {
                            ...prev.runtime,
                            playerLife: playerLife + 1,
                        },
                    };
                }

                if (e.key === "ArrowDown") {
                    return {
                        ...prev,
                        runtime: {
                            ...prev.runtime,
                            playerLife: playerLife - 1,
                        },
                    };
                }

                // CPU controls (left/right)
                if (e.key === "ArrowRight") {
                    return {
                        ...prev,
                        runtime: {
                            ...prev.runtime,
                            cpuLife: cpuLife + 1,
                        },
                    };
                }

                if (e.key === "ArrowLeft") {
                    return {
                        ...prev,
                        runtime: {
                            ...prev.runtime,
                            cpuLife: cpuLife - 1,
                        },
                    };
                }

                return prev;
            });
        };

        window.addEventListener("keydown", handler);
        return () => window.removeEventListener("keydown", handler);
    }, [setState]);

    return {
        state,
        nextGame,
        nextTurn,
        passPlayerTurn,
        restart,
        runCpuTurn,
        startGame,
        setState,
    };
}
