"use client";

import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import WarningAmberRoundedIcon from "@mui/icons-material/WarningAmberRounded";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Fragment, type ReactNode } from "react";

import { CopyButton } from "@/components/common/CopyButton";
import {
  DescriptionTemplateSelector,
  TemplateStatusChips,
} from "@/components/generator/DescriptionTemplateSelector";
import { TemplateQuestionsForm } from "@/components/generator/TemplateQuestionsForm";
import { fontStacks, rw } from "@/styles/theme";
import { useLocale } from "@/lib/i18n";
import { getMarketplaceProfile } from "@/lib/marketplaces/profiles";
import type { TemplateId } from "@/lib/generator/descriptionTemplates";
import type { ListingResult } from "@/schemas/ai-generation";

interface ListingPreviewProps {
  listing: ListingResult;
  onChange: (next: ListingResult) => void;
  onRegenerateTitle: () => void;
  onRegenerateDescription: () => void;
  onRegenerateKeywords: () => void;
  regeneratingTarget: "title" | "description" | "keywords" | null;
  disabled?: boolean;
  /** Template state — optional for backward compatibility */
  selectedTemplateId?: TemplateId | null;
  templateAnswers?: Record<string, string>;
  templatePreview?: string | null;
  onTemplateChange?: (id: TemplateId | null) => void;
  onTemplateAnswerChange?: (questionId: string, value: string) => void;
  onApplyTemplate?: () => void;
  /** True when Free trial has been exhausted */
  templateDisabled?: boolean;
}

export function ListingPreview({
  listing,
  onChange,
  onRegenerateTitle,
  onRegenerateDescription,
  onRegenerateKeywords,
  regeneratingTarget,
  disabled,
  selectedTemplateId,
  templateAnswers,
  templatePreview,
  onTemplateChange,
  onTemplateAnswerChange,
  onApplyTemplate,
  templateDisabled,
}: ListingPreviewProps) {
  const { messages } = useLocale();
  const profile = getMarketplaceProfile(listing.marketplaceProfile);
  const hasTemplate = selectedTemplateId != null;

  const update = <K extends keyof ListingResult>(
    key: K,
    next: ListingResult[K],
  ) => {
    onChange({ ...listing, [key]: next });
  };

  return (
    <Stack spacing={3}>
      <Alert
        severity="info"
        icon={false}
        sx={{ alignItems: "flex-start" }}
      >
        <Typography sx={{ fontSize: "1rem", fontWeight: 650, mb: 0.5 }}>
          {messages.generator.authenticityTitle}
        </Typography>
        <Typography sx={{ fontSize: "0.9375rem", lineHeight: 1.6 }}>{messages.generator.authenticityWarning}</Typography>
      </Alert>

      <Field
        title={messages.generator.titleLabel}
        used={listing.title.length}
        max={profile.maxTitleChars}
        counterLabel={messages.generator.charactersUsed}
        actions={
          <ActionGroup
            items={[
              <CopyButton
                key="copy"
                value={listing.title}
                label={messages.generator.copyTitle}
                size="small"
                variant="text"
                sx={groupButtonSx}
              />,
              <Button
                key="regen"
                size="small"
                variant="text"
                onClick={onRegenerateTitle}
                disabled={disabled || regeneratingTarget !== null}
                startIcon={
                  regeneratingTarget === "title" ? (
                    <CircularProgress size={12} thickness={5} />
                  ) : (
                    <RefreshRoundedIcon fontSize="small" />
                  )
                }
                sx={groupButtonSx}
              >
                {regeneratingTarget === "title"
                  ? messages.generator.regenerating
                  : messages.generator.regenerateTitle}
              </Button>,
            ]}
          />
        }
      >
        <TextField
          value={listing.title}
          onChange={(e) => update("title", e.target.value)}
          fullWidth
          size="small"
          slotProps={{ htmlInput: { maxLength: profile.maxTitleChars } }}
          disabled={disabled || regeneratingTarget === "title"}
        />
      </Field>

      <Field
        title={messages.generator.descriptionLabel}
        used={listing.description.length}
        max={profile.maxDescriptionChars}
        counterLabel={messages.generator.charactersUsed}
        actions={
          <Stack
            direction="row"
            sx={{ alignItems: "stretch", width: { xs: "100%", sm: "auto" }, minWidth: 0, flexWrap: "wrap", gap: 1 }}
          >
            <DescriptionTemplateSelector
              value={selectedTemplateId ?? null}
              onChange={onTemplateChange ?? (() => {})}
              disabled={disabled || templateDisabled}
              templateDisabled={templateDisabled}
              compact
            />
            <ActionGroup
              items={[
                <CopyButton
                  key="copy"
                  value={listing.description}
                  label={messages.generator.copyDescription}
                  size="small"
                  variant="text"
                  sx={groupButtonSx}
                />,
                <Button
                  key="regen"
                  size="small"
                  variant="text"
                  onClick={onRegenerateDescription}
                  disabled={disabled || regeneratingTarget !== null}
                  startIcon={
                    regeneratingTarget === "description" ? (
                      <CircularProgress size={12} thickness={5} />
                    ) : (
                      <RefreshRoundedIcon fontSize="small" />
                    )
                  }
                  sx={groupButtonSx}
                >
                  {regeneratingTarget === "description"
                    ? messages.generator.regenerating
                    : messages.generator.regenerateDescription}
                </Button>,
              ]}
            />
          </Stack>
        }
      >
        <Stack spacing={1.5}>
          <TextField
            value={listing.description}
            onChange={(e) => update("description", e.target.value)}
            fullWidth
            multiline
            size="small"
            slotProps={{
              htmlInput: { maxLength: profile.maxDescriptionChars },
            }}
            disabled={disabled || regeneratingTarget === "description"}
            sx={{
              "& .MuiInputBase-root": {
                minHeight: { xs: 280, sm: 400, md: 600 },
                bgcolor: "background.paper",
                borderRadius: 0,
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderWidth: 1,
                borderColor: rw.hairline,
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: rw.ink,
              },
              "& .MuiInputBase-inputMultiline": {
                fontSize: { xs: "0.9375rem", sm: "1rem" },
                lineHeight: 1.7,
              },
            }}
          />

          <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap", gap: 0.5 }}>
            <TemplateStatusChips
              value={selectedTemplateId ?? null}
              templateDisabled={templateDisabled}
            />
          </Stack>

          {hasTemplate && onTemplateChange && onTemplateAnswerChange && onApplyTemplate && selectedTemplateId && (
            <TemplateQuestionsForm
              templateId={selectedTemplateId}
              answers={templateAnswers ?? {}}
              onAnswerChange={onTemplateAnswerChange}
              onApply={onApplyTemplate}
              onCancel={() => onTemplateChange(null)}
              disabled={disabled || templateDisabled}
            />
          )}

          {hasTemplate && templatePreview && (
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 600, color: "text.secondary", display: "block", mb: 0.5 }}>
                {messages.generator.templatePreview}
              </Typography>
              <TextField
                value={templatePreview}
                fullWidth
                multiline
                minRows={3}
                maxRows={8}
                size="small"
                slotProps={{
                  htmlInput: { readOnly: true },
                }}
                sx={{
                  "& .MuiInputBase-input": {
                    color: "text.secondary",
                    fontSize: "0.875rem",
                  },
                }}
              />
            </Box>
          )}
        </Stack>
      </Field>

      <Field
        title={messages.generator.keywordsLabel}
        used={listing.keywords.length}
        max={profile.maxKeywords}
        counterLabel={messages.generator.keywordsCount}
        actions={
          <ActionGroup
            items={[
              <CopyButton
                key="copy"
                value={listing.keywords.join(", ")}
                label={messages.generator.copyKeywords}
                size="small"
                variant="text"
                sx={groupButtonSx}
              />,
              <Button
                key="regen"
                size="small"
                variant="text"
                onClick={onRegenerateKeywords}
                disabled={disabled || regeneratingTarget !== null}
                startIcon={
                  regeneratingTarget === "keywords" ? (
                    <CircularProgress size={12} thickness={5} />
                  ) : (
                    <RefreshRoundedIcon fontSize="small" />
                  )
                }
                sx={groupButtonSx}
              >
                {regeneratingTarget === "keywords"
                  ? messages.generator.regenerating
                  : messages.generator.regenerateKeywords}
              </Button>,
            ]}
          />
        }
      >
        <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap" }}>
          {listing.keywords.map((kw, i) => (
            <Chip
              key={`${kw}-${i}`}
              label={kw}
              size="small"
              variant="outlined"
              sx={{
                borderRadius: 0,
                bgcolor: rw.canvas,
                borderColor: rw.hairline,
                color: rw.text,
              }}
              onDelete={
                disabled || regeneratingTarget === "keywords"
                  ? undefined
                  : () =>
                      update(
                        "keywords",
                        listing.keywords.filter((_, idx) => idx !== i),
                      )
              }
            />
          ))}
        </Stack>
      </Field>
    </Stack>
  );
}

interface FieldProps {
  title: string;
  used: number;
  max: number;
  counterLabel: string;
  actions?: ReactNode;
  children: ReactNode;
}

const groupButtonSx = {
  borderRadius: 0,
  minHeight: { xs: 44, sm: 36 },
  width: { xs: "100%", sm: "auto" },
  justifyContent: { xs: "flex-start", sm: "center" },
} as const;

function ActionGroup({ items }: { items: ReactNode[] }) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      sx={{
        border: 1,
        borderColor: rw.hairline,
        borderRadius: 0,
        overflow: "hidden",
        bgcolor: "background.paper",
        width: { xs: "100%", sm: "auto" },
        minWidth: 0,
      }}
    >
      {items.map((item, i) => (
        <Fragment key={i}>
          {i > 0 ? <GroupDivider /> : null}
          {item}
        </Fragment>
      ))}
    </Stack>
  );
}

function GroupDivider() {
  return (
    <Box
      aria-hidden
      sx={{
        flexShrink: 0,
        alignSelf: "stretch",
        borderColor: "divider",
        borderStyle: "solid",
        borderWidth: 0,
        borderTopWidth: { xs: 1, sm: 0 },
        borderRightWidth: { xs: 0, sm: 1 },
      }}
    />
  );
}

function CounterChip({
  used,
  max,
  counterLabel,
}: {
  used: number;
  max: number;
  counterLabel: string;
}) {
  const ratio = used / Math.max(1, max);
  const over = ratio > 1;
  const near = ratio > 0.95;
  const label = counterLabel
    .replace("{used}", String(used))
    .replace("{count}", String(used))
    .replace("{max}", String(max));

  return (
    <Chip
      size="small"
      variant="outlined"
      color={over ? "error" : near ? "warning" : "default"}
      icon={over ? <ErrorOutlineRoundedIcon /> : near ? <WarningAmberRoundedIcon /> : undefined}
      label={label}
      sx={{
        borderRadius: 0,
        fontFamily: fontStacks.mono,
        fontSize: "0.75rem",
        fontVariantNumeric: "tabular-nums",
        height: 28,
        "& .MuiChip-icon": { fontSize: 16 },
      }}
    />
  );
}

function Field({ title, used, max, counterLabel, actions, children }: FieldProps) {
  return (
    <Stack spacing={1.5}>
      <Stack
        direction="row"
        sx={{ alignItems: "center", justifyContent: "space-between", minWidth: 0, flexWrap: "wrap", gap: { xs: 1, sm: 2 } }}
      >
        <Typography
          variant="h4"
          sx={{ color: rw.text, fontWeight: 500, fontSize: { xs: "1.125rem", md: "1.25rem" }, lineHeight: 1.3 }}
        >
          {title}
        </Typography>
        {actions}
      </Stack>
      <Box>{children}</Box>
      <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
        <CounterChip used={used} max={max} counterLabel={counterLabel} />
      </Stack>
    </Stack>
  );
}
