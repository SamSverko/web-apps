import { Box, styled } from "@mui/material";

import GamePlay from "./components/GamePlay";
import GameSetup from "./components/GameSetup";
import useGame from "./hooks/useGame";

const Container = styled(Box)(({ theme }) => ({
    alignItems: "center",
    boxSizing: "border-box",
    display: "flex",
    flexDirection: "column",
    gap: theme.spacing(2),
    height: "100dvh",
    padding: theme.spacing(2),
    width: "100%",
}));

export default function App() {
    const { restart, state, startGame } = useGame();

    return (
        <Container>
            {state.runtime.phase === "setup" && (
                <GameSetup onStart={startGame} />
            )}
            {state.runtime.phase === "playing" && (
                <GamePlay onRestart={restart} />
            )}
        </Container>
    );
}
