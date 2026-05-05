import {
    Box,
    Button,
    FormControl,
    InputLabel,
    ListItemIcon,
    ListItemText,
    MenuItem,
    Paper,
    Select,
    TextField,
    Typography,
    type BoxProps,
} from "@mui/material";
import { Controller, useForm, useWatch } from "react-hook-form";

import { type GameConfig } from "../types";
import {
    CPU_MODE_ICONS,
    CPU_MODE_LABELS,
    GAME_STATE_DEFAULT_VALUES,
} from "../constants";
import { useEffect } from "react";

const Container = (props: BoxProps) => (
    <Paper
        component="form"
        variant="outlined"
        sx={{
            alignItems: "center",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            gap: 1,
            maxWidth: "360px",
            p: 1,
            width: "100%",
        }}
        {...props}
    />
);

type GameSetupProps = {
    onStart: (data: GameConfig) => void;
};

export default function GameSetup({ onStart }: GameSetupProps) {
    const { clearErrors, control, handleSubmit, setValue } =
        useForm<GameConfig>({
            defaultValues: GAME_STATE_DEFAULT_VALUES.config,
            mode: "onBlur",
        });

    const cpuMode = useWatch({
        control,
        name: "cpuMode",
    });

    const isAggro = cpuMode === "aggro";
    const isCombo = cpuMode === "combo";

    useEffect(() => {
        if (cpuMode !== "aggro") {
            setValue(
                "damagePerTurn",
                GAME_STATE_DEFAULT_VALUES.config.damagePerTurn,
            );
        }

        if (cpuMode !== "combo") {
            setValue("turnLimit", GAME_STATE_DEFAULT_VALUES.config.turnLimit);
        }
    }, [cpuMode, setValue]);

    return (
        <Container onSubmit={handleSubmit(onStart)}>
            <Typography>Game setup</Typography>
            <Typography variant="caption">
                Choose your opponent and the pressure mode. You can choose
                between a passive opponent (<b>{CPU_MODE_LABELS.goldfish}</b>),
                an aggressive one that will deal damage to you each turn (
                <b>{CPU_MODE_LABELS.aggro}</b>), or a combo opponent that will
                try to win by dealing a lot of damage in a single turn (
                <b>{CPU_MODE_LABELS.combo}</b>). Each mode has its own settings,
                so choose wisely! You can always <b>restart</b> the game if you
                want to change them. Good luck!
            </Typography>
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 3,
                    mt: 2,
                    width: "100%",
                }}
            >
                <Controller
                    control={control}
                    name="cpuMode"
                    render={({ field, fieldState: { error } }) => (
                        <FormControl error={!!error} fullWidth>
                            <InputLabel id="cpuModeLabel">CPU Mode</InputLabel>
                            <Select
                                {...field}
                                label="CPU Mode"
                                labelId="cpuModeLabel"
                                onChange={(event) => {
                                    field.onChange(event.target.value);
                                    clearErrors("cpuMode");
                                }}
                                renderValue={(value) =>
                                    CPU_MODE_LABELS[
                                        value as keyof typeof CPU_MODE_LABELS
                                    ]
                                }
                                size="small"
                            >
                                {Object.entries(CPU_MODE_LABELS).map(
                                    ([type, label]) => {
                                        const Icon =
                                            CPU_MODE_ICONS[
                                                type as keyof typeof CPU_MODE_ICONS
                                            ];
                                        return (
                                            <MenuItem key={type} value={type}>
                                                <ListItemIcon>
                                                    <Icon />
                                                </ListItemIcon>
                                                <ListItemText>
                                                    {label}
                                                </ListItemText>
                                            </MenuItem>
                                        );
                                    },
                                )}
                            </Select>
                        </FormControl>
                    )}
                />
                <Controller
                    control={control}
                    name="damagePerTurn"
                    render={({ field, fieldState: { error } }) => (
                        <TextField
                            disabled={!isAggro}
                            error={!!error}
                            fullWidth
                            helperText={
                                isAggro
                                    ? "Amount of damage the CPU will deal to you each turn."
                                    : "Only used in Aggro mode."
                            }
                            label="Damage per turn"
                            placeholder="Damage per turn"
                            size="small"
                            slotProps={{
                                htmlInput: {
                                    inputMode: "numeric",
                                    pattern: "[0-9]*",
                                    style: {
                                        fontFamily: "monospace",
                                        textAlign: "center",
                                    },
                                },
                            }}
                            {...field}
                        />
                    )}
                />
                <Controller
                    control={control}
                    name="turnLimit"
                    render={({ field, fieldState: { error } }) => (
                        <TextField
                            error={!!error}
                            disabled={!isCombo}
                            fullWidth
                            helperText={
                                isCombo
                                    ? "Number of turns before you lose the game."
                                    : "Only used in Combo mode."
                            }
                            label="Turn Limit"
                            placeholder="Turn limit"
                            size="small"
                            slotProps={{
                                htmlInput: {
                                    inputMode: "numeric",
                                    pattern: "[0-9]*",
                                    style: {
                                        fontFamily: "monospace",
                                        textAlign: "center",
                                    },
                                },
                            }}
                            {...field}
                        />
                    )}
                />
            </Box>
            <Button variant="contained" type="submit">
                Start Game
            </Button>
        </Container>
    );
}
