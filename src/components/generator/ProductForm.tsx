"use client";

import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import {
  Autocomplete,
  Box,
  Button,
  Chip,
  Collapse,
  FormControl,
  FormHelperText,
  FormLabel,
  Grid,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Controller,
  type Control,
  useController,
  useForm,
} from "react-hook-form";

import {
  INCLUDED_ITEM_OPTIONS,
  VISIBLE_DEFECT_OPTIONS,
  buildConditionSuggestions,
  buildMultipleSuggestions,
  buildProductSuggestions,
  conditionLabel,
  parseMultipleValue,
  serializeMultipleValue,
  type ProductSuggestion,
  type StandardConditionOption,
  type SuggestionField,
} from "@/lib/generator/productSuggestions";
import { useLocale } from "@/lib/i18n";
import type { AnalyzeResult } from "@/schemas/ai-analysis";
import { type ProductFormData, productFormSchema } from "@/schemas/product";

interface ProductFormProps {
  defaultValues?: ProductFormData;
  onChange?: (values: ProductFormData) => void;
  disabled?: boolean;
  analysis?: AnalyzeResult | null;
  resetVersion?: number;
}

const SIMPLE_FIELDS: SuggestionField[] = [
  "name",
  "brand",
  "model",
  "category",
  "color",
  "size",
];

export function ProductForm({
  defaultValues,
  onChange,
  disabled,
  analysis,
  resetVersion = 0,
}: ProductFormProps) {
  const { messages } = useLocale();
  const externalValuesRef = useRef(defaultValues ?? {});
  externalValuesRef.current = defaultValues ?? {};
  const {
    control,
    watch,
    reset,
    getValues,
    setValue,
    formState: { dirtyFields },
  } = useForm<ProductFormData>({
    resolver: zodResolver(productFormSchema),
    defaultValues: defaultValues ?? {},
    mode: "onBlur",
  });

  const suggestions = useMemo(
    () => buildProductSuggestions(analysis),
    [analysis],
  );
  const includedItemSuggestions = useMemo(
    () =>
      buildMultipleSuggestions(
        analysis?.detectedProduct.includedItems,
        INCLUDED_ITEM_OPTIONS,
      ),
    [analysis],
  );
  const defectSuggestions = useMemo(
    () =>
      buildMultipleSuggestions(
        analysis?.detectedProduct.visibleDefects,
        VISIBLE_DEFECT_OPTIONS,
      ),
    [analysis],
  );
  const conditionSuggestions = useMemo(
    () => buildConditionSuggestions(analysis),
    [analysis],
  );

  useEffect(() => {
    reset(externalValuesRef.current);
  }, [reset, resetVersion]);

  useEffect(() => {
    const current = getValues("desiredPriceJpy");
    if (current !== defaultValues?.desiredPriceJpy) {
      setValue("desiredPriceJpy", defaultValues?.desiredPriceJpy, {
        shouldDirty: false,
      });
    }
  }, [defaultValues?.desiredPriceJpy, getValues, setValue]);

  /* eslint-disable react-hooks/incompatible-library */
  useEffect(() => {
    if (!onChange) return;
    const subscription = watch((value) => onChange(value as ProductFormData));
    return () => subscription.unsubscribe();
  }, [watch, onChange]);
  /* eslint-enable react-hooks/incompatible-library */

  useEffect(() => {
    if (!analysis) return;
    const detected = analysis.detectedProduct;
    const safe: Partial<Record<SuggestionField, boolean>> = {
      name: analysis.confidence.product >= 0.6,
      brand: analysis.confidence.brand >= 0.6,
      model: analysis.confidence.model >= 0.6,
      category: analysis.confidence.product >= 0.6,
      color: analysis.confidence.product >= 0.6,
      size: analysis.confidence.product >= 0.6,
    };
    for (const field of SIMPLE_FIELDS) {
      const detectedValue = detected[field];
      if (
        detectedValue &&
        safe[field] &&
        !dirtyFields[field] &&
        !getValues(field)
      ) {
        setValue(field, detectedValue, { shouldDirty: false });
      }
    }
    if (
      detected.condition &&
      analysis.confidence.condition >= 0.6 &&
      !dirtyFields.condition &&
      !getValues("condition")
    ) {
      setValue("condition", detected.condition, { shouldDirty: false });
    }
  }, [analysis, dirtyFields, getValues, setValue]);

  const labels: Record<SuggestionField, string> = {
    name: messages.generator.fieldName,
    brand: messages.generator.fieldBrand,
    model: messages.generator.fieldModel,
    category: messages.generator.fieldCategory,
    color: messages.generator.fieldColor,
    size: messages.generator.fieldSize,
  };

  const [extraOpen, setExtraOpen] = useState(false);

  return (
    <Box component="form" noValidate>
      <Stack spacing={2} sx={{ minWidth: 0 }}>
        <Grid container spacing={2}>
          {SIMPLE_FIELDS.map((field) => (
            <Grid key={field} size={{ xs: 12, sm: 6, md: 4 }} sx={{ minWidth: 0 }}>
              <FreeSoloField
                control={control}
                name={field}
                label={labels[field]}
                options={suggestions[field]}
                disabled={disabled}
              />
            </Grid>
          ))}

          <Grid size={{ xs: 12, sm: 6, md: 4 }} sx={{ minWidth: 0 }}>
            <ConditionField
              control={control}
              options={conditionSuggestions}
              label={messages.generator.fieldCondition}
              disabled={disabled}
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 4 }} sx={{ minWidth: 0 }}>
            <MultipleFreeSoloField
              control={control}
              name="includedItems"
              label={messages.generator.fieldIncludedItems}
              options={includedItemSuggestions}
              disabled={disabled}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 4 }} sx={{ minWidth: 0 }}>
            <MultipleFreeSoloField
              control={control}
              name="visibleDefects"
              label={messages.generator.fieldVisibleDefects}
              options={defectSuggestions}
              disabled={disabled}
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              size="small"
              variant="text"
              onClick={() => setExtraOpen((o) => !o)}
              endIcon={
                <ExpandMoreRoundedIcon
                  sx={{
                    transform: extraOpen ? "rotate(180deg)" : "none",
                    transition: "transform 0.2s",
                  }}
                />
              }
              sx={{ px: 0, color: "text.secondary", fontWeight: 600, fontSize: "0.8125rem" }}
            >
              {messages.generator.extraDetails ?? "詳細情報"}
            </Button>
            <Collapse in={extraOpen}>
              <Grid container spacing={2} sx={{ mt: 1 }}>
                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                  <Controller
                    control={control}
                    name="desiredPriceJpy"
                    render={({ field, fieldState }) => (
                      <TextField
                        {...field}
                        value={field.value == null ? "" : String(field.value)}
                        onChange={(event) => {
                          const value = event.target.value;
                          if (value === "") {
                            field.onChange(undefined);
                            return;
                          }
                          const parsed = Number.parseInt(value, 10);
                          field.onChange(Number.isFinite(parsed) ? parsed : undefined);
                        }}
                        label={messages.generator.fieldDesiredPrice}
                        fullWidth
                        type="number"
                        disabled={disabled}
                        error={Boolean(fieldState.error)}
                        helperText={fieldState.error?.message ?? messages.common.optional}
                        slotProps={{
                          input: {
                            startAdornment: <InputAdornment position="start">¥</InputAdornment>,
                          },
                        }}
                        sx={fieldSx}
                      />
                    )}
                  />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <FormControl fullWidth disabled={disabled}>
                    <FormLabel sx={{ fontSize: "1rem", color: "text.secondary", mb: 0.75 }}>
                      {messages.generator.fieldNotes}
                    </FormLabel>
                    <Controller
                      control={control}
                      name="notes"
                      render={({ field }) => (
                        <TextField
                          {...field}
                          value={field.value ?? ""}
                          multiline
                          minRows={2}
                          maxRows={6}
                          fullWidth
                          disabled={disabled}
                          placeholder={messages.common.optional}
                          sx={fieldSx}
                        />
                      )}
                    />
                    <FormHelperText>{messages.common.optional}</FormHelperText>
                  </FormControl>
                </Grid>
              </Grid>
            </Collapse>
          </Grid>
        </Grid>
      </Stack>
    </Box>
  );
}

function FreeSoloField({
  control,
  name,
  label,
  options,
  disabled,
}: {
  control: Control<ProductFormData>;
  name: SuggestionField;
  label: string;
  options: ProductSuggestion[];
  disabled?: boolean;
}) {
  const { messages } = useLocale();
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Autocomplete<ProductSuggestion, false, false, true>
          freeSolo
          options={options}
          value={field.value ?? null}
          inputValue={field.value ?? ""}
          disabled={disabled}
          getOptionLabel={(option) =>
            typeof option === "string" ? option : option.value
          }
          isOptionEqualToValue={(option, value) =>
            option.value === (typeof value === "string" ? value : value.value)
          }
          onChange={(_, next) =>
            field.onChange(
              next == null
                ? undefined
                : typeof next === "string"
                  ? next
                  : next.value,
            )
          }
          onInputChange={(_, next, reason) => {
            if (reason === "input" || reason === "clear") {
              field.onChange(next || undefined);
            }
          }}
          onBlur={field.onBlur}
          renderOption={(props, option) => (
            <SuggestionOption {...props} option={option} />
          )}
          slotProps={autocompleteSlotProps}
          renderInput={(params) => (
            <TextField
              {...params}
              label={label}
              error={Boolean(fieldState.error)}
              helperText={fieldState.error?.message ?? messages.generator.inputOrSelect}
              sx={fieldSx}
            />
          )}
        />
      )}
    />
  );
}

function MultipleFreeSoloField({
  control,
  name,
  label,
  options,
  disabled,
}: {
  control: Control<ProductFormData>;
  name: "includedItems" | "visibleDefects";
  label: string;
  options: ProductSuggestion[];
  disabled?: boolean;
}) {
  const { messages } = useLocale();
  const { field, fieldState } = useController({ control, name });
  const [inputValue, setInputValue] = useState("");
  const values = parseMultipleValue(field.value);

  return (
    <Autocomplete<ProductSuggestion, true, false, true>
      multiple
      freeSolo
      options={options}
      value={values}
      inputValue={inputValue}
      disabled={disabled}
      getOptionLabel={(option) =>
        typeof option === "string" ? option : option.value
      }
      isOptionEqualToValue={(option, value) =>
        option.value === (typeof value === "string" ? value : value.value)
      }
      onInputChange={(_, next) => setInputValue(next)}
      onChange={(_, next) => {
        field.onChange(
          serializeMultipleValue(
            next.map((item) =>
              typeof item === "string" ? item : item.value,
            ),
          ),
        );
        setInputValue("");
      }}
      onBlur={field.onBlur}
      renderOption={(props, option) => (
        <SuggestionOption {...props} option={option} />
      )}
      slotProps={autocompleteSlotProps}
      sx={{
        minWidth: 0,
        "& .MuiAutocomplete-tag": { minHeight: 32, maxWidth: "calc(100% - 8px)" },
        "& .MuiChip-deleteIcon": { fontSize: 22 },
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          label={label}
          error={Boolean(fieldState.error)}
          helperText={fieldState.error?.message ?? messages.generator.inputOrSelectAdd}
          sx={fieldSx}
        />
      )}
    />
  );
}

function ConditionField({
  control,
  options,
  label,
  disabled,
}: {
  control: Control<ProductFormData>;
  options: StandardConditionOption[];
  label: string;
  disabled?: boolean;
}) {
  const { messages } = useLocale();
  const condition = useController({ control, name: "condition" });
  const detail = useController({ control, name: "conditionDetail" });
  const generatedDetailRef = useRef<string | undefined>(undefined);
  const [inputValue, setInputValue] = useState(conditionLabel(condition.field.value));

  useEffect(() => {
    /* eslint-disable-next-line react-hooks/set-state-in-effect -- synchronize the visible label after external form reset or AI prefill */
    setInputValue(conditionLabel(condition.field.value));
  }, [condition.field.value]);

  return (
    <Stack spacing={1.25} sx={{ minWidth: 0 }}>
      <Autocomplete<StandardConditionOption, false, false, true>
        freeSolo
        options={options}
        value={condition.field.value ? conditionLabel(condition.field.value) : null}
        inputValue={inputValue}
        disabled={disabled}
        getOptionLabel={(option) => typeof option === "string" ? option : option.value}
        isOptionEqualToValue={(option, value) =>
          option.value === (typeof value === "string" ? value : value.value)
        }
        onInputChange={(_, next, reason) => {
          setInputValue(next);
          if (reason === "input") {
            generatedDetailRef.current = undefined;
            detail.field.onChange(next || undefined);
          }
          if (reason === "clear") {
            condition.field.onChange(undefined);
            detail.field.onChange(undefined);
            generatedDetailRef.current = undefined;
          }
        }}
        onChange={(_, next) => {
          if (next == null) {
            condition.field.onChange(undefined);
            detail.field.onChange(undefined);
            generatedDetailRef.current = undefined;
            return;
          }
          if (typeof next === "string") {
            generatedDetailRef.current = undefined;
            detail.field.onChange(next || undefined);
            setInputValue(next);
            return;
          }
          condition.field.onChange(next.condition);
          const previousGeneratedDetail = generatedDetailRef.current;
          if (next.detail) {
            if (!detail.field.value || detail.field.value === previousGeneratedDetail) {
              detail.field.onChange(next.detail);
              generatedDetailRef.current = next.detail;
            }
          } else if (
            previousGeneratedDetail &&
            detail.field.value === previousGeneratedDetail
          ) {
            detail.field.onChange(undefined);
            generatedDetailRef.current = undefined;
          }
          setInputValue(next.value);
        }}
        onBlur={() => {
          condition.field.onBlur();
          detail.field.onBlur();
        }}
        renderOption={(props, option) => (
          <SuggestionOption {...props} option={option} />
        )}
        slotProps={autocompleteSlotProps}
        renderInput={(params) => (
          <TextField
            {...params}
            label={label}
            helperText={messages.generator.inputOrSelect}
            sx={fieldSx}
          />
        )}
      />
      <TextField
        {...detail.field}
        value={detail.field.value ?? ""}
        onChange={(event) => {
          generatedDetailRef.current = undefined;
          detail.field.onChange(event);
        }}
        label={messages.generator.conditionDetailLabel}
        placeholder={messages.generator.conditionDetailPlaceholder}
        disabled={disabled}
        error={Boolean(detail.fieldState.error)}
        helperText={
          detail.fieldState.error?.message ??
          messages.generator.conditionDetailHelper
        }
        sx={fieldSx}
      />
    </Stack>
  );
}

function SuggestionOption({
  option,
  ...props
}: React.HTMLAttributes<HTMLLIElement> & { option: ProductSuggestion }) {
  const { messages } = useLocale();
  return (
    <Box component="li" {...props} sx={{ minHeight: 44, gap: 1, minWidth: 0 }}>
      <Typography sx={{ flex: 1, minWidth: 0, fontSize: "1rem", overflowWrap: "anywhere" }}>
        {option.value}
      </Typography>
      {option.source === "ai" || option.source === "derived" ? (
        <Chip
          size="small"
          color={option.estimated ? "warning" : "primary"}
          variant="outlined"
          label={
            option.estimated
              ? messages.generator.suggestionEstimated
              : messages.generator.suggestionAi
          }
          sx={{ flexShrink: 0 }}
        />
      ) : null}
    </Box>
  );
}

const fieldSx = {
  minWidth: 0,
  "& .MuiInputBase-root": { minHeight: 50, fontSize: "1rem" },
  "& .MuiInputLabel-root": { fontSize: "1rem" },
};

const autocompleteSlotProps = {
  popper: { sx: { zIndex: 1400, minWidth: 0 } },
  listbox: {
    sx: {
      maxHeight: "min(320px, 35dvh)",
      overflowY: "auto",
      overscrollBehavior: "contain",
    },
  },
};
