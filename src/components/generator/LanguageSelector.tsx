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

const OUTPUT_LANGUAGES = [
  "ja",
  "en",
  "zh-CN",
  "zh-TW",
  "ko",
  "es",
  "pt",
  "vi",
] as const;

export type OutputLanguage = (typeof OUTPUT_LANGUAGES)[number];

function isOutputLanguage(value: string): value is OutputLanguage {
  return (OUTPUT_LANGUAGES as readonly string[]).includes(value);
}

interface LanguageSelectorProps {
  value: OutputLanguage;
  onChange: (next: OutputLanguage) => void;
  disabled?: boolean;
}

export function LanguageSelector({
  value,
  onChange,
  disabled,
}: LanguageSelectorProps) {
  const { messages } = useLocale();
  const handleChange = (event: SelectChangeEvent<string>) => {
    const next = event.target.value;
    if (isOutputLanguage(next)) onChange(next);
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
      <InputLabel id="language-selector-label">
        {messages.generator.languageTitle}
      </InputLabel>
      <Select
        labelId="language-selector-label"
        label={messages.generator.languageTitle}
        value={value}
        onChange={handleChange}
      >
        {OUTPUT_LANGUAGES.map((code) => (
          <MenuItem key={code} value={code}>
            {messages.outputLanguage[code]}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
