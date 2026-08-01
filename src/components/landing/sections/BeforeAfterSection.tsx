"use client";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import { Box, Stack, Typography } from "@mui/material";

import { Section } from "@/components/common/Section";
import { useLocale } from "@/lib/i18n";

/**
 * Two-column "before / after" comparison. Same shape and copy
 * as the H3.4 version; moved into `landing/sections` so the
 * landing is self-contained.
 */
export function BeforeAfterSection() {
  const { messages } = useLocale();
  return (
    <Section
      eyebrow={messages.home.compareEyebrow}
      title={messages.home.compareTitle}
      description={messages.home.compareDescription}
      density="spacious"
    >
      <Box
        sx={{
          display: "grid",
          gap: { xs: 2, sm: 3 },
          gridTemplateColumns: { xs: "1fr", md: "1fr 1fr" },
        }}
      >
        <CompareColumn
          tone="neutral"
          title={messages.home.compareBefore}
          items={[
            messages.home.compareBefore1,
            messages.home.compareBefore2,
            messages.home.compareBefore3,
            messages.home.compareBefore4,
          ]}
        />
        <CompareColumn
          tone="primary"
          title={messages.home.compareAfter}
          items={[
            messages.home.compareAfter1,
            messages.home.compareAfter2,
            messages.home.compareAfter3,
            messages.home.compareAfter4,
          ]}
        />
      </Box>
    </Section>
  );
}

interface CompareColumnProps {
  tone: "neutral" | "primary";
  title: string;
  items: string[];
}

function CompareColumn({ tone, title, items }: CompareColumnProps) {
  const isPrimary = tone === "primary";
  return (
    <Stack
      spacing={1.5}
      sx={{
        p: 3,
        borderRadius: 3,
        border: 1,
        borderColor: isPrimary ? "primary.main" : "divider",
        bgcolor: isPrimary ? "rgba(238, 240, 254, 0.5)" : "background.default",
      }}
    >
      <Typography
        variant="overline"
        sx={{
          fontWeight: 700,
          color: isPrimary ? "primary.main" : "text.secondary",
        }}
      >
        {title}
      </Typography>
      {items.map((text, i) => (
        <Stack
          key={i}
          direction="row"
          spacing={1.5}
          sx={{ alignItems: "flex-start" }}
        >
          {isPrimary ? (
            <CheckCircleRoundedIcon
              sx={{ color: "primary.main", mt: 0.25, flexShrink: 0 }}
              fontSize="small"
            />
          ) : (
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: "50%",
                bgcolor: "text.secondary",
                mt: 1.25,
                ml: 0.75,
                flexShrink: 0,
              }}
            />
          )}
          <Typography variant="body2" sx={{ color: "text.primary" }}>
            {text}
          </Typography>
        </Stack>
      ))}
    </Stack>
  );
}
