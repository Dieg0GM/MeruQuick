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
import {
  isMarketplaceProfileId,
  listMarketplaceProfiles,
} from "@/lib/marketplaces/profiles";

interface MarketplaceProfileSelectorProps {
  value: string;
  onChange: (next: string) => void;
  disabled?: boolean;
}

export function MarketplaceProfileSelector({
  value,
  onChange,
  disabled,
}: MarketplaceProfileSelectorProps) {
  const { messages } = useLocale();
  const profiles = listMarketplaceProfiles();

  const handleChange = (event: SelectChangeEvent<string>) => {
    const next = event.target.value;
    if (isMarketplaceProfileId(next)) onChange(next);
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
      <InputLabel id="marketplace-selector-label">
        {messages.generator.marketplaceTitle}
      </InputLabel>
      <Select
        labelId="marketplace-selector-label"
        label={messages.generator.marketplaceTitle}
        value={value}
        onChange={handleChange}
      >
        {profiles.map((p) => (
          <MenuItem key={p.id} value={p.id}>
            {p.id === "mercari"
              ? messages.generator.marketplaceMercari
              : messages.generator.marketplaceGeneric}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
