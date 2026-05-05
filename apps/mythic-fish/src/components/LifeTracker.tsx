import { Add, Remove } from "@mui/icons-material";
import { Box, IconButton, TextField } from "@mui/material";
import { useState } from "react";

type LifeTrackerProps = {
    onChange: (value: number) => void;
    value: number;
    label?: string;
    max?: number;
    min?: number;
};

export default function LifeTracker({
    max,
    min = 0,
    onChange,
    value,
}: LifeTrackerProps) {
    const [inputValue, setInputValue] = useState<string>(value.toString());
    const [isEditing, setIsEditing] = useState(false);

    const clamp = (val: number) => {
        if (val < min) return min;
        if (max !== undefined && val > max) return max;
        return val;
    };

    const handleIncrement = () => {
        const next = clamp(value + 1);
        onChange(next);
        setInputValue(next.toString());
    };

    const handleDecrement = () => {
        const next = clamp(value - 1);
        onChange(next);
        setInputValue(next.toString());
    };

    const handleBlur = () => {
        const parsed = parseInt(inputValue, 10);
        const next = isNaN(parsed) ? value : clamp(parsed);

        onChange(next);
        setInputValue(next.toString());
    };

    const handleChange = (val: string) => {
        // allow empty string while typing
        if (/^-?\d*$/.test(val)) {
            setInputValue(val);
        }
    };

    return (
        <Box sx={{ alignItems: "center", display: "flex", gap: 1 }}>
            <IconButton
                onClick={handleDecrement}
                sx={{
                    bgcolor: "common.white",
                }}
            >
                <Remove />
            </IconButton>
            <TextField
                onFocus={() => {
                    setIsEditing(true);
                    setInputValue(value.toString());
                }}
                onBlur={() => {
                    setIsEditing(false);
                    handleBlur();
                }}
                onChange={(e) => handleChange(e.target.value)}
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
                sx={{
                    width: "10ch",
                    ".MuiInputBase-root": { backgroundColor: "white" },
                }}
                value={isEditing ? inputValue : value.toString()}
            />
            <IconButton
                onClick={handleIncrement}
                sx={{
                    bgcolor: "common.white",
                }}
            >
                <Add />
            </IconButton>
        </Box>
    );
}
