"use client";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import {
  Chip,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
} from "@mui/material";
import { useState } from "react";

import { rw } from "@/styles/theme";
import { useLocale } from "@/lib/i18n";
import type { DetectedProduct } from "@/schemas/ai-analysis";

interface DetectedProductEditorProps {
  value: DetectedProduct;
  onChange: (next: DetectedProduct) => void;
  disabled?: boolean;
}

const CONDITION_OPTIONS: Array<{
  value: NonNullable<DetectedProduct["condition"]>;
  labelKey:
    | "conditionNew"
    | "conditionLikeNew"
    | "conditionGood"
    | "conditionFair"
    | "conditionPoor";
}> = [
  { value: "new", labelKey: "conditionNew" },
  { value: "like_new", labelKey: "conditionLikeNew" },
  { value: "good", labelKey: "conditionGood" },
  { value: "fair", labelKey: "conditionFair" },
  { value: "poor", labelKey: "conditionPoor" },
];

export function DetectedProductEditor({
  value,
  onChange,
  disabled,
}: DetectedProductEditorProps) {
  const { messages } = useLocale();
  const [draftItem, setDraftItem] = useState("");
  const [draftDefect, setDraftDefect] = useState("");

  const update = <K extends keyof DetectedProduct>(
    key: K,
    next: DetectedProduct[K],
  ) => {
    onChange({ ...value, [key]: next });
  };

  const handleConditionChange = (next: string) => {
    if (next === "") {
      update("condition", null);
      return;
    }
    const found = CONDITION_OPTIONS.find((o) => o.value === next);
    update("condition", found ? found.value : null);
  };

  return (
    <Stack spacing={1.5}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <TextField
          label={messages.generator.fieldName}
          value={value.name ?? ""}
          onChange={(e) => update("name", e.target.value || null)}
          size="small"
          fullWidth
          disabled={disabled}
        />
        <TextField
          label={messages.generator.fieldBrand}
          value={value.brand ?? ""}
          onChange={(e) => update("brand", e.target.value || null)}
          size="small"
          fullWidth
          disabled={disabled}
        />
      </Stack>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <TextField
          label={messages.generator.fieldModel}
          value={value.model ?? ""}
          onChange={(e) => update("model", e.target.value || null)}
          size="small"
          fullWidth
          disabled={disabled}
        />
        <TextField
          label={messages.generator.fieldCategory}
          value={value.category ?? ""}
          onChange={(e) => update("category", e.target.value || null)}
          size="small"
          fullWidth
          disabled={disabled}
        />
      </Stack>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
        <TextField
          label={messages.generator.fieldColor}
          value={value.color ?? ""}
          onChange={(e) => update("color", e.target.value || null)}
          size="small"
          fullWidth
          disabled={disabled}
        />
        <TextField
          label={messages.generator.fieldSize}
          value={value.size ?? ""}
          onChange={(e) => update("size", e.target.value || null)}
          size="small"
          fullWidth
          disabled={disabled}
        />
        <FormControl size="small" fullWidth disabled={disabled}>
          <InputLabel id="detected-condition-label">
            {messages.generator.fieldCondition}
          </InputLabel>
          <Select
            labelId="detected-condition-label"
            label={messages.generator.fieldCondition}
            value={value.condition ?? ""}
            onChange={(e) => handleConditionChange(e.target.value)}
          >
            <MenuItem value="">{messages.common.optional}</MenuItem>
            {CONDITION_OPTIONS.map((opt) => (
              <MenuItem key={opt.value} value={opt.value}>
                {messages.generator[opt.labelKey]}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Stack>
      <ChipInput
        label={messages.generator.fieldIncludedItems}
        values={value.includedItems}
        onChange={(next) => update("includedItems", next)}
        draft={draftItem}
        setDraft={setDraftItem}
        disabled={disabled}
        addLabel={messages.generator.addItem}
        hint={messages.generator.addItemHint}
      />
      <ChipInput
        label={messages.generator.fieldVisibleDefects}
        values={value.visibleDefects}
        onChange={(next) => update("visibleDefects", next)}
        draft={draftDefect}
        setDraft={setDraftDefect}
        disabled={disabled}
        addLabel={messages.generator.addItem}
        hint={messages.generator.addItemHint}
      />
    </Stack>
  );
}

interface ChipInputProps {
  label: string;
  values: string[];
  onChange: (next: string[]) => void;
  draft: string;
  setDraft: (next: string) => void;
  disabled?: boolean;
  addLabel: string;
  hint: string;
}

function ChipInput({
  label,
  values,
  onChange,
  draft,
  setDraft,
  disabled,
  addLabel,
  hint,
}: ChipInputProps) {
  const addDraft = () => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    if (values.includes(trimmed)) {
      setDraft("");
      return;
    }
    onChange([...values, trimmed]);
    setDraft("");
  };

  return (
    <Stack spacing={1}>
      <TextField
        label={label}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault();
            addDraft();
          }
        }}
        size="small"
        fullWidth
        disabled={disabled}
        helperText={hint}
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  size="small"
                  onClick={addDraft}
                  disabled={disabled || !draft.trim()}
                  aria-label={addLabel}
                >
                  <AddRoundedIcon fontSize="small" />
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
      />
      {values.length > 0 ? (
        <Stack
          direction="row"
          spacing={0.75}
          useFlexGap
          sx={{ flexWrap: "wrap" }}
        >
          {values.map((v, i) => (
            <Chip
              key={`${v}-${i}`}
              label={v}
              onDelete={
                disabled
                  ? undefined
                  : () => onChange(values.filter((_, idx) => idx !== i))
              }
              size="small"
              variant="outlined"
              sx={{
                borderRadius: 0,
                bgcolor: "#ECFBFF",
                borderColor: "#B5EEFC",
                color: rw.text,
              }}
            />
          ))}
        </Stack>
      ) : null}
    </Stack>
  );
}
