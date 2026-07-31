"use client";

import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  LinearProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

import { CopyButton } from "@/components/common/CopyButton";
import { useLocale } from "@/lib/i18n";
import { getMarketplaceProfile } from "@/lib/marketplaces/profiles";
import type { ListingResult } from "@/schemas/ai-generation";

interface ListingPreviewProps {
  listing: ListingResult;
  onChange: (next: ListingResult) => void;
  onRegenerateTitle: () => void;
  onRegenerateDescription: () => void;
  onRegenerateKeywords: () => void;
  regeneratingTarget: "title" | "description" | "keywords" | null;
  disabled?: boolean;
}

export function ListingPreview({
  listing,
  onChange,
  onRegenerateTitle,
  onRegenerateDescription,
  onRegenerateKeywords,
  regeneratingTarget,
  disabled,
}: ListingPreviewProps) {
  const { messages } = useLocale();
  const profile = getMarketplaceProfile(listing.marketplaceProfile);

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
        <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.25 }}>
          {messages.generator.authenticityTitle}
        </Typography>
        <Typography variant="body2">{messages.generator.authenticityWarning}</Typography>
      </Alert>

      <Field
        title={messages.generator.titleLabel}
        used={listing.title.length}
        max={profile.maxTitleChars}
        counterLabel={messages.generator.charactersUsed}
        actions={
          <Stack direction="row" spacing={1}>
            <CopyButton
              value={listing.title}
              label={messages.generator.copyTitle}
              size="small"
              variant="outlined"
            />
            <Button
              size="small"
              variant="outlined"
              onClick={onRegenerateTitle}
              disabled={disabled || regeneratingTarget !== null}
              startIcon={
                regeneratingTarget === "title" ? (
                  <CircularProgress size={12} thickness={5} />
                ) : (
                  <RefreshRoundedIcon fontSize="small" />
                )
              }
            >
              {regeneratingTarget === "title"
                ? messages.generator.regenerating
                : messages.generator.regenerateTitle}
            </Button>
          </Stack>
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
          <Stack direction="row" spacing={1}>
            <CopyButton
              value={listing.description}
              label={messages.generator.copyDescription}
              size="small"
              variant="outlined"
            />
            <Button
              size="small"
              variant="outlined"
              onClick={onRegenerateDescription}
              disabled={disabled || regeneratingTarget !== null}
              startIcon={
                regeneratingTarget === "description" ? (
                  <CircularProgress size={12} thickness={5} />
                ) : (
                  <RefreshRoundedIcon fontSize="small" />
                )
              }
            >
              {regeneratingTarget === "description"
                ? messages.generator.regenerating
                : messages.generator.regenerateDescription}
            </Button>
          </Stack>
        }
      >
        <TextField
          value={listing.description}
          onChange={(e) => update("description", e.target.value)}
          fullWidth
          multiline
          minRows={4}
          maxRows={12}
          size="small"
          slotProps={{
            htmlInput: { maxLength: profile.maxDescriptionChars },
          }}
          disabled={disabled || regeneratingTarget === "description"}
        />
      </Field>

      <Field
        title={messages.generator.keywordsLabel}
        used={listing.keywords.length}
        max={profile.maxKeywords}
        counterLabel={messages.generator.keywordsCount}
        actions={
          <Stack direction="row" spacing={1}>
            <CopyButton
              value={listing.keywords.join(", ")}
              label={messages.generator.copyKeywords}
              size="small"
              variant="outlined"
            />
            <Button
              size="small"
              variant="outlined"
              onClick={onRegenerateKeywords}
              disabled={disabled || regeneratingTarget !== null}
              startIcon={
                regeneratingTarget === "keywords" ? (
                  <CircularProgress size={12} thickness={5} />
                ) : (
                  <RefreshRoundedIcon fontSize="small" />
                )
              }
            >
              {regeneratingTarget === "keywords"
                ? messages.generator.regenerating
                : messages.generator.regenerateKeywords}
            </Button>
          </Stack>
        }
      >
        <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap" }}>
          {listing.keywords.map((kw, i) => (
            <Chip
              key={`${kw}-${i}`}
              label={kw}
              size="small"
              color="primary"
              variant="filled"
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
  actions?: React.ReactNode;
  children: React.ReactNode;
}

function Field({ title, used, max, counterLabel, actions, children }: FieldProps) {
  const ratio = Math.min(1, used / Math.max(1, max));
  return (
    <Stack spacing={1.5}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1}
        sx={{ alignItems: { xs: "flex-start", sm: "center" }, justifyContent: "space-between", gap: 1 }}
      >
        <Typography variant="h4" sx={{ color: "text.primary" }}>
          {title}
        </Typography>
        {actions ? <Stack direction="row" spacing={1}>{actions}</Stack> : null}
      </Stack>
      <Box>{children}</Box>
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <LinearProgress
          variant="determinate"
          value={ratio * 100}
          color={ratio > 0.95 ? "warning" : "primary"}
          sx={{ flexGrow: 1, height: 4, borderRadius: 999 }}
        />
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}
        >
          {counterLabel.replace("{used}", String(used)).replace("{max}", String(max))}
        </Typography>
      </Stack>
    </Stack>
  );
}
