"use client";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Box, Stack, Typography } from "@mui/material";
import NextLink from "next/link";

import { DotMatrixGraphic } from "@/components/landing/parts/DotMatrixGraphic";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import { ScrambleText } from "@/components/landing/parts/ScrambleText";
import { SectionEyebrow } from "@/components/landing/parts/SectionEyebrow";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 8 — Dark Compliance & Trust section matching Rollway's 3x
 * dot-matrix badges + 3 bottom guarantees.
 */
export function TrustPrivacySection() {
  const { messages } = useLocale();

  const badges = [
    {
      variant: "badge-cyan" as const,
      title: messages.rollway.trustBadge1Title,
      sub: messages.rollway.trustBadge1Sub,
      accent: rw.cyan,
    },
    {
      variant: "badge-lavender" as const,
      title: messages.rollway.trustBadge2Title,
      sub: messages.rollway.trustBadge2Sub,
      accent: rw.lavender,
    },
    {
      variant: "badge-mint" as const,
      title: messages.rollway.trustBadge3Title,
      sub: messages.rollway.trustBadge3Sub,
      accent: rw.mint,
    },
  ];

  const guarantees = [
    {
      title: messages.home.advantage1Title,
      desc: messages.home.advantage1Description,
    },
    {
      title: messages.home.advantage2Title,
      desc: messages.home.advantage2Description,
    },
    {
      title: messages.home.advantage3Title,
      desc: messages.home.advantage3Description,
    },
  ];

  return (
    <FramedSection id="trust" theme="dark" borderTop borderBottom>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "flex-end" },
          mb: { xs: 5, md: 7 },
        }}
      >
        <Stack spacing={1.5} sx={{ maxWidth: 640 }}>
          <SectionEyebrow tone="dark">{messages.rollway.trustEyebrow}</SectionEyebrow>
          <WordReveal
            text={messages.rollway.trustTitle}
            sx={{
              fontSize: "clamp(30px, 3.2vw, 44px)",
              color: "#FFFFFF",
            }}
          />
        </Stack>

        <Box
          component={NextLink}
          href="/generator"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            color: rw.cyan,
            fontFamily: fontStacks.mono,
            fontSize: "0.75rem",
            textDecoration: "none",
            borderBottom: `1px solid rgba(31, 209, 249, 0.35)`,
            pb: 0.5,
            "&:hover": { color: "#FFFFFF", borderColor: "#FFFFFF" },
          }}
        >
          <ScrambleText text={messages.rollway.trustLink} />
          <ArrowForwardRoundedIcon sx={{ fontSize: 15 }} />
        </Box>
      </Stack>

      {/* 3-column dot-matrix badges */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          gap: 2,
          mb: { xs: 5, md: 7 },
        }}
      >
        {badges.map((badge) => (
          <Stack
            key={badge.title}
            spacing={2}
            sx={{
              p: 2.5,
              border: `1px solid ${rw.hairlineDark}`,
              bgcolor: "rgba(255, 255, 255, 0.02)",
            }}
          >
            <DotMatrixGraphic variant={badge.variant} />
            <Stack spacing={0.5}>
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.08em",
                  color: badge.accent,
                  textTransform: "uppercase",
                }}
              >
                {badge.sub}
              </Typography>
              <Typography sx={{ fontSize: "1.0625rem", fontWeight: 500, color: "#FFFFFF" }}>
                {badge.title}
              </Typography>
            </Stack>
          </Stack>
        ))}
      </Box>

      {/* 3-column bottom guarantees */}
      <Box
        sx={{
          pt: { xs: 4, md: 5 },
          borderTop: `1px solid ${rw.hairlineDark}`,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          gap: { xs: 3.5, md: 5 },
        }}
      >
        {guarantees.map((g) => (
          <Stack key={g.title} spacing={1}>
            <Typography component="h3" sx={{ fontSize: "1.0625rem", fontWeight: 500, color: "#FFFFFF" }}>
              {g.title}
            </Typography>
            <Typography sx={{ fontSize: "0.9375rem", lineHeight: 1.58, color: rw.onDarkSecondary }}>
              {g.desc}
            </Typography>
          </Stack>
        ))}
      </Box>
    </FramedSection>
  );
}
