"use client";

import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import {
  Box,
  Chip,
  FormControl,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";

import { useLocale } from "@/lib/i18n";
import { listTemplates, type TemplateId } from "@/lib/generator/descriptionTemplates";

function templateName(nameKey: string): string {
  const parts = nameKey.split(".");
  return parts[1] ?? nameKey;
}

interface DescriptionTemplateSelectorProps {
  value: TemplateId | null;
  onChange: (next: TemplateId | null) => void;
  disabled?: boolean;
  templateDisabled?: boolean;
  /**
   * Compact mode renders only the Select (no label row, no status chips),
   * intended to live inside a field's action toolbar.
   */
  compact?: boolean;
}

export function DescriptionTemplateSelector({
  value,
  onChange,
  disabled,
  templateDisabled,
  compact = false,
}: DescriptionTemplateSelectorProps) {
  const { messages } = useLocale();
  const templates = listTemplates();

  const select = (
    <Select
      value={value ?? ""}
      onChange={(e) => {
        const next = e.target.value as TemplateId | "";
        onChange(next === "" ? null : next);
      }}
      displayEmpty
      IconComponent={ExpandMoreRoundedIcon}
      renderValue={(v) => {
        if (!v) return messages.generator.templateSelectPlaceholder;
        const t = templates.find((t) => t.id === v);
        if (!t) return v;
        return templateName(t.nameKey);
      }}
    >
      <MenuItem value="" disabled>
        <Typography variant="body2" color="text.secondary">
          {messages.generator.templateSelectPlaceholder}
        </Typography>
      </MenuItem>
      {templates.map((t) => (
        <MenuItem key={t.id} value={t.id}>
          <Stack spacing={0.25}>
            <Typography variant="body2">{templateName(t.nameKey)}</Typography>
            <Typography variant="caption" color="text.secondary">
              {t.category}
            </Typography>
          </Stack>
        </MenuItem>
      ))}
    </Select>
  );

  if (compact) {
    return (
      <FormControl
        size="small"
        disabled={disabled}
        sx={{ width: { xs: "100%", sm: 150 }, flexShrink: 0 }}
      >
        {select}
      </FormControl>
    );
  }

  return (
    <Box>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1, flexWrap: "wrap", gap: 0.5 }}>
        <Typography variant="body2" sx={{ fontWeight: 600, color: "text.secondary" }}>
          {messages.generator.templateLabel}
        </Typography>
        <TemplateStatusChips value={value} templateDisabled={templateDisabled} />
      </Stack>
      <FormControl fullWidth size="small" disabled={disabled}>
        {select}
      </FormControl>
    </Box>
  );
}

export function TemplateStatusChips({
  value,
  templateDisabled,
}: {
  value: TemplateId | null;
  templateDisabled?: boolean;
}) {
  const { messages } = useLocale();
  const templates = listTemplates();
  const selectedTemplate = value ? templates.find((t) => t.id === value) : null;

  return (
    <>
      {selectedTemplate ? (
        <Chip
          label={templateName(selectedTemplate.nameKey)}
          size="small"
          color="primary"
          variant="outlined"
        />
      ) : null}
      {templateDisabled ? (
        <Chip
          label={messages.generator.templateDisabled}
          size="small"
          color="warning"
          variant="filled"
        />
      ) : (
        <Chip
          label={messages.generator.templateFreeTrialRemaining}
          size="small"
          color="success"
          variant="outlined"
        />
      )}
    </>
  );
}
