import GameStateContext from "./GameStateContext";
import useGameState from "../hooks/useGameState";

export default function GameStateProvider({
    children,
}: {
    children: React.ReactNode;
}) {
    const game = useGameState();

    return (
        <GameStateContext.Provider value={game}>
            {children}
        </GameStateContext.Provider>
    );
}
