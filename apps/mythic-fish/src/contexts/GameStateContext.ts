import { createContext } from "react";
import type useGameState from "../hooks/useGameState";

const GameStateContext = createContext<ReturnType<typeof useGameState> | null>(
    null,
);

export default GameStateContext;
