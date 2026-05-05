import { Delete, Face, Draw, SmartToy } from "@mui/icons-material";
import {
    Box,
    Button as ButtonMUI,
    type ButtonProps,
    Chip as ChipMUI,
    type ChipProps,
    Divider,
    IconButton,
    lighten,
    Paper,
    type PaperProps,
    styled,
    Tooltip,
    Typography,
} from "@mui/material";

import LifeTracker from "./LifeTracker";

import useGame from "../hooks/useGame";
import { CPU_MODE_ICONS, CPU_MODE_LABELS } from "../constants";
import { createElement } from "react";

const Container = styled(Box)(({ theme }) => ({
    display: "grid",
    gridTemplateRows: "auto auto 1fr auto",
    gap: theme.spacing(1),
    height: "100%",
    width: "100%",
}));

type SectionProps = PaperProps & {
    isActivePlayer?: boolean;
};

const Section = (props: SectionProps) => {
    const { sx, isActivePlayer, ...rest } = props;
    return (
        <Paper
            variant="outlined"
            sx={{
                alignItems: "center",
                bgcolor: (theme) =>
                    isActivePlayer
                        ? lighten(theme.palette.primary.main, 0.85)
                        : theme.palette.background.paper,
                display: "grid",
                gridTemplateColumns: "1fr auto 1fr",
                gap: 1,
                p: 1,
                ...(isActivePlayer
                    ? {
                          border: (theme) =>
                              `1px solid ${theme.palette.primary.main}`,
                      }
                    : undefined),
                "& > :first-of-type": {
                    justifySelf: "start",
                },
                "& > :nth-of-type(2)": {
                    justifySelf: "center",
                },
                "& > :last-of-type": {
                    justifySelf: "end",
                },
                ...sx,
            }}
            {...rest}
        />
    );
};

const HeadingSection = styled(Box)(({ theme }) => ({
    alignItems: "center",
    display: "flex",
    flexWrap: "wrap",
    gap: theme.spacing(1),
}));

const Button = (props: ButtonProps) => (
    <ButtonMUI size="small" variant="contained" {...props} />
);

const Chip = (props: ChipProps) => (
    <ChipMUI
        color="primary"
        variant="outlined"
        sx={{
            bgcolor: "common.white",
        }}
        {...props}
    />
);

type GamePlayProps = {
    onRestart: () => void;
};

export default function GamePlay({ onRestart }: GamePlayProps) {
    const { nextGame, passPlayerTurn, runCpuTurn, state, setState } = useGame();

    return (
        <Container>
            {/* GAME INFORMATION */}
            <Section>
                <Box>
                    <Typography>Game Information</Typography>
                </Box>
                <Box
                    sx={{
                        alignItems: "center",
                        display: "flex",
                        gap: 1,
                    }}
                >
                    <Typography>Game: {state.gameNumber}</Typography>
                    <Divider flexItem orientation="vertical" />
                    <Typography>Turn: {state.runtime.turn}</Typography>
                </Box>
                <Box
                    sx={{
                        alignItems: "center",
                        display: "flex",
                        gap: 1,
                    }}
                >
                    <Tooltip
                        placement="bottom"
                        title="Player wins current game and start next game"
                    >
                        <IconButton
                            color="secondary"
                            onClick={() => nextGame("player")}
                            size="small"
                        >
                            <Face />
                        </IconButton>
                    </Tooltip>
                    <Tooltip
                        placement="bottom"
                        title="CPU wins current game and start next game"
                    >
                        <IconButton
                            onClick={() => nextGame("cpu")}
                            size="small"
                            sx={{
                                color: (theme) => theme.palette.grey[600],
                            }}
                        >
                            <SmartToy />
                        </IconButton>
                    </Tooltip>
                    <Tooltip
                        placement="bottom"
                        title="Declare current game a draw and start next game"
                    >
                        <IconButton
                            color="info"
                            onClick={() => nextGame("draw")}
                            size="small"
                        >
                            <Draw />
                        </IconButton>
                    </Tooltip>
                    <Divider flexItem orientation="vertical" />
                    <Tooltip
                        placement="bottom"
                        title="Abandon current game and return to setup screen"
                    >
                        <IconButton
                            color="error"
                            onClick={onRestart}
                            size="small"
                        >
                            <Delete />
                        </IconButton>
                    </Tooltip>
                </Box>
            </Section>

            {/* CPU */}
            <Section isActivePlayer={state.runtime.activePlayer === "cpu"}>
                <HeadingSection>
                    <SmartToy
                        sx={{ color: (theme) => theme.palette.grey[500] }}
                    />
                    <Typography>
                        CPU ({state.stats.cpuWins}-{state.stats.playerWins}-
                        {state.stats.draws})
                    </Typography>
                    {state.runtime.activePlayer === "cpu" && (
                        <Chip label="Active Player" />
                    )}
                </HeadingSection>
                <LifeTracker
                    onChange={(value) =>
                        setState((prev) => ({
                            ...prev,
                            runtime: { ...prev.runtime, cpuLife: value },
                        }))
                    }
                    value={state.runtime.cpuLife}
                />
                <Chip
                    color="default"
                    icon={createElement(CPU_MODE_ICONS[state.config.cpuMode])}
                    label={CPU_MODE_LABELS[state.config.cpuMode]}
                />
            </Section>

            {/* BATTLEFIELD */}
            <Section>
                <HeadingSection sx={{ width: "100%" }}>
                    <Typography>Battlefield</Typography>
                </HeadingSection>
            </Section>

            {/* PLAYER */}
            <Section isActivePlayer={state.runtime.activePlayer === "player"}>
                <HeadingSection>
                    <Face color="secondary" />
                    <Typography>
                        Player ({state.stats.playerWins}-{state.stats.cpuWins}-
                        {state.stats.draws})
                    </Typography>
                    {state.runtime.activePlayer === "player" && (
                        <Chip label="Active Player" />
                    )}
                </HeadingSection>
                <LifeTracker
                    onChange={(value) =>
                        setState((prev) => ({
                            ...prev,
                            runtime: { ...prev.runtime, playerLife: value },
                        }))
                    }
                    value={state.runtime.playerLife}
                />
                <Button
                    disabled={state.runtime.isGameOver}
                    onClick={
                        state.runtime.activePlayer === "player"
                            ? passPlayerTurn
                            : runCpuTurn
                    }
                    startIcon={
                        state.runtime.activePlayer === "player" ? (
                            <Face />
                        ) : (
                            <SmartToy />
                        )
                    }
                >
                    {state.runtime.activePlayer === "player"
                        ? "End your turn"
                        : "Resolve CPU turn"}
                </Button>
            </Section>
        </Container>
    );
}
