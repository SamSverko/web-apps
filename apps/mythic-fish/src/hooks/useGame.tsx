import { useContext } from "react";

import GameStateContext from "../contexts/GameStateContext";

/**
 * Custom hook to access the game state and actions from the context.
 */
export default function useGame() {
    const context = useContext(GameStateContext);

    if (!context) {
        throw new Error("useGame must be used within GameStateProvider");
    }

    return context;
}
