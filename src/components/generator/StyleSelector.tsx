"use client";

import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from "@mui/material";

import { rw } from "@/styles/theme";
import { useLocale } from "@/lib/i18n";
import type { Style } from "@/schemas/ai-generation";

const STYLE_VALUES: Style[] = ["standard", "professional", "friendly"];

interface StyleSelectorProps {
  value: Style;
  onChange: (next: Style) => void;
  disabled?: boolean;
}

export function StyleSelector({
  value,
  onChange,
  disabled,
}: StyleSelectorProps) {
  const { messages } = useLocale();
  const handleChange = (event: SelectChangeEvent<string>) => {
    const next = event.target.value as Style;
    if (STYLE_VALUES.includes(next)) onChange(next);
  };
  return (
    <FormControl
      fullWidth
      size="small"
      disabled={disabled}
      sx={{
        minWidth: 130,
        "& .MuiOutlinedInput-root": {
          borderRadius: 0,
          bgcolor: "background.paper",
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: rw.ink,
            borderWidth: 1,
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: rw.ink,
            borderWidth: 1,
          },
        },
        "& .MuiInputLabel-root": {
          fontWeight: 600,
          fontSize: "0.8125rem",
        },
        "& .MuiSelect-select": {
          fontWeight: 500,
          fontSize: "0.875rem",
        },
      }}
    >
      <InputLabel id="style-selector-label">
        {messages.generator.styleTitle}
      </InputLabel>
      <Select
        labelId="style-selector-label"
        label={messages.generator.styleTitle}
        value={value}
        onChange={handleChange}
      >
        <MenuItem value="standard">{messages.generator.styleStandard}</MenuItem>
        <MenuItem value="professional">
          {messages.generator.styleProfessional}
        </MenuItem>
        <MenuItem value="friendly">{messages.generator.styleFriendly}</MenuItem>
      </Select>
    </FormControl>
  );
}
