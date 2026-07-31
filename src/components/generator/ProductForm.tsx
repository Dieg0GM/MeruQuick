"use client";

import {
  Box,
  FormControl,
  FormHelperText,
  FormLabel,
  Grid,
  InputAdornment,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import { useLocale } from "@/lib/i18n";
import {
  type Condition,
  type ProductFormData,
  productFormSchema,
} from "@/schemas/product";

interface ProductFormProps {
  defaultValues?: ProductFormData;
  onChange?: (values: ProductFormData) => void;
  disabled?: boolean;
}

const CONDITION_VALUES: Condition[] = [
  "new",
  "like_new",
  "good",
  "fair",
  "poor",
];

export function ProductForm({
  defaultValues,
  onChange,
  disabled,
}: ProductFormProps) {
  const { messages } = useLocale();
  const { control, watch } = useForm<ProductFormData>({
    resolver: zodResolver(productFormSchema),
    defaultValues: defaultValues ?? {},
    mode: "onBlur",
  });

  // Subscribe to form changes and notify the parent. Using a
  // subscription (rather than calling onChange during render)
  // avoids the React Hook Form + setState-during-render warning
  // and keeps the orchestrator's state in sync.
  /* eslint-disable react-hooks/incompatible-library */
  useEffect(() => {
    if (!onChange) return;
    const subscription = watch((value) => {
      onChange(value as ProductFormData);
    });
    return () => subscription.unsubscribe();
  }, [watch, onChange]);
  /* eslint-enable react-hooks/incompatible-library */

  return (
    <Box component="form" noValidate>
      <Stack spacing={3}>
        <Typography variant="body2" color="text.secondary">
          {messages.generator.formHint}
        </Typography>

        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              control={control}
              name="name"
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  label={messages.generator.fieldName}
                  fullWidth
                  size="small"
                  disabled={disabled}
                  error={Boolean(fieldState.error)}
                  helperText={
                    fieldState.error?.message ?? messages.common.optional
                  }
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              control={control}
              name="brand"
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  label={messages.generator.fieldBrand}
                  fullWidth
                  size="small"
                  disabled={disabled}
                  error={Boolean(fieldState.error)}
                  helperText={
                    fieldState.error?.message ?? messages.common.optional
                  }
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              control={control}
              name="model"
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  label={messages.generator.fieldModel}
                  fullWidth
                  size="small"
                  disabled={disabled}
                  error={Boolean(fieldState.error)}
                  helperText={
                    fieldState.error?.message ?? messages.common.optional
                  }
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              control={control}
              name="category"
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  label={messages.generator.fieldCategory}
                  fullWidth
                  size="small"
                  disabled={disabled}
                  error={Boolean(fieldState.error)}
                  helperText={
                    fieldState.error?.message ?? messages.common.optional
                  }
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              control={control}
              name="color"
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  label={messages.generator.fieldColor}
                  fullWidth
                  size="small"
                  disabled={disabled}
                  error={Boolean(fieldState.error)}
                  helperText={
                    fieldState.error?.message ?? messages.common.optional
                  }
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              control={control}
              name="size"
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  label={messages.generator.fieldSize}
                  fullWidth
                  size="small"
                  disabled={disabled}
                  error={Boolean(fieldState.error)}
                  helperText={
                    fieldState.error?.message ?? messages.common.optional
                  }
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              control={control}
              name="condition"
              render={({ field }) => (
                <FormControl fullWidth size="small" disabled={disabled}>
                  <TextField
                    select
                    label={messages.generator.fieldCondition}
                    value={field.value ?? ""}
                    onChange={(e) => {
                      const v = e.target.value;
                      field.onChange(
                        v === "" ? undefined : (v as Condition),
                      );
                    }}
                    onBlur={field.onBlur}
                  >
                    <MenuItem value="">{messages.common.optional}</MenuItem>
                    {CONDITION_VALUES.map((c) => (
                      <MenuItem key={c} value={c}>
                        {conditionLabel(c, messages)}
                      </MenuItem>
                    ))}
                  </TextField>
                </FormControl>
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              control={control}
              name="desiredPriceJpy"
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  value={
                    field.value === undefined || field.value === null
                      ? ""
                      : String(field.value)
                  }
                  onChange={(e) => {
                    const v = e.target.value;
                    field.onChange(
                      v === "" ? undefined : Number.parseInt(v, 10),
                    );
                  }}
                  label={messages.generator.fieldDesiredPrice}
                  fullWidth
                  size="small"
                  type="number"
                  disabled={disabled}
                  error={Boolean(fieldState.error)}
                  helperText={
                    fieldState.error?.message ?? messages.common.optional
                  }
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">¥</InputAdornment>
                      ),
                    },
                  }}
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              control={control}
              name="includedItems"
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  label={messages.generator.fieldIncludedItems}
                  fullWidth
                  size="small"
                  disabled={disabled}
                  error={Boolean(fieldState.error)}
                  helperText={
                    fieldState.error?.message ?? messages.common.optional
                  }
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Controller
              control={control}
              name="visibleDefects"
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  label={messages.generator.fieldVisibleDefects}
                  fullWidth
                  size="small"
                  disabled={disabled}
                  error={Boolean(fieldState.error)}
                  helperText={
                    fieldState.error?.message ?? messages.common.optional
                  }
                />
              )}
            />
          </Grid>
          <Grid size={{ xs: 12 }}>
            <FormControl fullWidth disabled={disabled}>
              <FormLabel
                sx={{ fontSize: "0.75rem", color: "text.secondary", mb: 0.5 }}
              >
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
                    size="small"
                    disabled={disabled}
                    placeholder={messages.common.optional}
                  />
                )}
              />
              <FormHelperText>{messages.common.optional}</FormHelperText>
            </FormControl>
          </Grid>
        </Grid>
      </Stack>
    </Box>
  );
}

function conditionLabel(c: Condition, messages: ReturnType<typeof useLocale>["messages"]): string {
  switch (c) {
    case "new":
      return messages.generator.conditionNew;
    case "like_new":
      return messages.generator.conditionLikeNew;
    case "good":
      return messages.generator.conditionGood;
    case "fair":
      return messages.generator.conditionFair;
    case "poor":
      return messages.generator.conditionPoor;
  }
}
