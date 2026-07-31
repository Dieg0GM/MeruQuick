"use client";

import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import { MenuItem, Select, type SelectChangeEvent } from "@mui/material";

import { LOCALE_LABELS, SUPPORTED_LOCALES, useLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

/**
 * Compact locale switcher used in the header. Icon-only on small
 * screens, expanded label on larger breakpoints.
 */
export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

  const handleChange = (event: SelectChangeEvent<string>) => {
    setLocale(event.target.value as Locale);
  };

  return (
    <Select
      size="small"
      value={locale}
      onChange={handleChange}
      aria-label="Language"
      startAdornment={
        <LanguageRoundedIcon
          fontSize="small"
          sx={{ color: "text.secondary", mr: 0.5 }}
        />
      }
      sx={{
        minWidth: { xs: 0, sm: 132 },
        fontSize: "0.8125rem",
        fontWeight: 500,
        borderRadius: 999,
        "& .MuiSelect-select": {
          py: 0.5,
          pl: 0.25,
          pr: "28px !important",
          display: "flex",
          alignItems: "center",
          gap: 0.5,
        },
        "& fieldset": { border: "1px solid", borderColor: "divider" },
        "&:hover fieldset": { borderColor: "grey.300" },
        "&.Mui-focused fieldset": { borderColor: "primary.main" },
        // Hide text on small screens, keep only the icon
        "& .MuiSelect-select span:last-of-type": {
          display: { xs: "none", sm: "inline" },
        },
      }}
    >
      {SUPPORTED_LOCALES.map((code) => (
        <MenuItem key={code} value={code} dense>
          {LOCALE_LABELS[code]}
        </MenuItem>
      ))}
    </Select>
  );
}
