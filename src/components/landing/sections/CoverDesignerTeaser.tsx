"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { Box, Stack, Typography } from "@mui/material";

import { Section } from "@/components/common/Section";
import { useLocale } from "@/lib/i18n";

/**
 * "AI Cover Designer — Próximamente" teaser. H3.5-D will close
 * the design + add a stub route. This component is presentational
 * only: a wireframe mockup drawn in CSS, no engine.
 */
export function CoverDesignerTeaser() {
  const { messages } = useLocale();
  return (
    <Section
      eyebrow={messages.landing.coverDesignerEyebrow}
      title={messages.landing.coverDesignerTitle}
      description={messages.landing.coverDesignerDescription}
      density="spacious"
    >
      <Box
        sx={{
          display: "grid",
          gap: { xs: 3, md: 4 },
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 1fr) minmax(0, 1fr)" },
          alignItems: "center",
        }}
      >
        <Stack spacing={2}>
          <Box
            sx={{
              alignSelf: "flex-start",
              display: "inline-flex",
              alignItems: "center",
              gap: 0.75,
              px: 1.25,
              py: 0.5,
              borderRadius: 999,
              bgcolor: "violet.50" as string,
              color: "secondary.dark",
              border: 1,
              borderColor: "secondary.light" as string,
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            <AutoAwesomeRoundedIcon sx={{ fontSize: 14 }} />
            {messages.landing.coverDesignerBadge}
          </Box>

          <Stack spacing={0.75}>
            <Feature text={messages.landing.coverDesignerFeature1} />
            <Feature text={messages.landing.coverDesignerFeature2} />
            <Feature text={messages.landing.coverDesignerFeature3} />
          </Stack>

          <Stack direction="row" spacing={0.75} sx={{ flexWrap: "wrap", pt: 1 }}>
            <StylePill label={messages.landing.coverDesignerStyleMinimal} />
            <StylePill label={messages.landing.coverDesignerStyleMarketplace} />
            <StylePill label={messages.landing.coverDesignerStylePremium} />
          </Stack>
        </Stack>

        <CoverMockup />
      </Box>
    </Section>
  );
}

function Feature({ text }: { text: string }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "flex-start" }}>
      <Box
        aria-hidden
        sx={{
          mt: "7px",
          width: 6,
          height: 6,
          borderRadius: "50%",
          bgcolor: "primary.main",
          flexShrink: 0,
        }}
      />
      <Typography variant="body2" sx={{ color: "text.primary" }}>
        {text}
      </Typography>
    </Stack>
  );
}

function StylePill({ label }: { label: string }) {
  return (
    <Box
      sx={{
        px: 1.25,
        py: 0.5,
        borderRadius: 999,
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        fontSize: "0.75rem",
        fontWeight: 600,
        color: "text.primary",
      }}
    >
      {label}
    </Box>
  );
}

/**
 * CSS-only mockup. No images, no API. A 4:3 surface with a
 * placeholder image area and three label chips overlapping the
 * bottom-left. Drawn from the design system tokens.
 */
function CoverMockup() {
  return (
    <Box
      aria-hidden
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: 420,
        mx: { xs: "auto", md: "unset" },
        aspectRatio: "4 / 3",
        borderRadius: 3,
        overflow: "hidden",
        border: 1,
        borderColor: "divider",
        boxShadow: "0 16px 40px -20px rgba(15, 18, 36, 0.18)",
        background:
          "linear-gradient(135deg, #EEF0FE 0%, #F5F1FE 50%, #FFFFFF 100%)",
      }}
    >
      {/* Placeholder product silhouette */}
      <Box
        sx={{
          position: "absolute",
          top: "12%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "42%",
          height: "62%",
          borderRadius: 2,
          background:
            "linear-gradient(180deg, rgba(79, 70, 229, 0.10) 0%, rgba(124, 58, 237, 0.10) 100%)",
          border: 1,
          borderColor: "rgba(79, 70, 229, 0.16)",
        }}
      />

      {/* Overlapping label chips */}
      <Stack
        spacing={0.5}
        sx={{
          position: "absolute",
          left: 12,
          bottom: 12,
          right: 12,
        }}
      >
        <Stack direction="row" spacing={0.75}>
          <MockChip label="SIMフリー" tone="primary" />
          <MockChip label="128GB" tone="violet" />
        </Stack>
        <Stack direction="row" spacing={0.75}>
          <MockChip label="美品" tone="success" />
          <MockChip label="送料無料" tone="neutral" />
        </Stack>
      </Stack>
    </Box>
  );
}

function MockChip({
  label,
  tone,
}: {
  label: string;
  tone: "primary" | "violet" | "success" | "neutral";
}) {
  const palette = {
    primary: { bg: "#4F46E5", fg: "#FFFFFF" },
    violet: { bg: "#7C3AED", fg: "#FFFFFF" },
    success: { bg: "#10B981", fg: "#FFFFFF" },
    neutral: { bg: "#0B0B12", fg: "#FFFFFF" },
  } as const;
  const c = palette[tone];
  return (
    <Box
      sx={{
        px: 1,
        py: 0.5,
        borderRadius: 1,
        bgcolor: c.bg,
        color: c.fg,
        fontSize: "0.75rem",
        fontWeight: 700,
        letterSpacing: "-0.01em",
        boxShadow: "0 4px 10px -4px rgba(8, 10, 28, 0.4)",
      }}
    >
      {label}
    </Box>
  );
}
