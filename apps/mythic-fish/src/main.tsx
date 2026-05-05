import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import GameStateProvider from "./contexts/GameStateProvider.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <GameStateProvider>
            <App />
        </GameStateProvider>
    </StrictMode>,
);
