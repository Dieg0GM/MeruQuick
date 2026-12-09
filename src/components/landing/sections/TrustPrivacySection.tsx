"use client";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Box, Stack, Typography } from "@mui/material";
import NextLink from "next/link";

import { DotMatrixGraphic } from "@/components/landing/parts/DotMatrixGraphic";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import { StaggerContainer, StaggerItem } from "@/components/landing/parts/MotionPrimitives";
import { ScrambleText } from "@/components/landing/parts/ScrambleText";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 8 — Dark Compliance & Trust section matching Rollway Sec 8:
 * pixel-text dot-matrix badges inside an edge-to-edge hairline grid +
 * cyan-bulleted guarantee footer row.
 */
export function TrustPrivacySection() {
  const { messages } = useLocale();

  const badges = [
    {
      variant: "badge-cyan" as const,
      title: messages.rollway.trustBadge1Title,
      sub: messages.rollway.trustBadge1Sub,
    },
    {
      variant: "badge-lavender" as const,
      title: messages.rollway.trustBadge2Title,
      sub: messages.rollway.trustBadge2Sub,
    },
    {
      variant: "badge-mint" as const,
      title: messages.rollway.trustBadge3Title,
      sub: messages.rollway.trustBadge3Sub,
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
    <FramedSection id="trust" theme="dark" borderTop borderBottom noPadding>
      <Stack
        direction={{ xs: "column", md: "row" }}
        spacing={2}
        sx={{
          px: { xs: 2.5, sm: 6 },
          pt: { xs: 8, md: 10 },
          pb: { xs: 5, md: 7 },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", md: "flex-end" },
        }}
      >
        <Stack spacing={1.5} sx={{ maxWidth: 680 }}>
          <WordReveal
            tone="dark"
            text={messages.rollway.trustTitleLead}
            mutedText={messages.rollway.trustTitleMuted}
            sx={{
              fontSize: "clamp(30px, 3.2vw, 44px)",
            }}
          />
          <Typography sx={{ fontSize: "1rem", color: rw.onDarkSecondary, lineHeight: 1.55 }}>
            {messages.home.promiseDescription}
          </Typography>
        </Stack>

        <Box
          component={NextLink}
          href="/generator"
          sx={{
            display: "inline-flex",
            alignItems: "center",
            gap: 1,
            color: "#FFFFFF !important",
            fontFamily: fontStacks.mono,
            fontSize: "0.75rem",
            textDecoration: "none",
            whiteSpace: "nowrap",
            "&:hover": { color: `${rw.cyan} !important` },
          }}
        >
          <ScrambleText text={messages.rollway.trustLink} />
          <ArrowForwardRoundedIcon sx={{ fontSize: 15, color: rw.cyan }} />
        </Box>
      </Stack>

      {/* Edge-to-edge 3-column dot-matrix badges */}
      <StaggerContainer
        stagger={0.09}
        sx={{
          borderTop: `1px solid ${rw.hairlineDark}`,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
        }}
      >
        {badges.map((badge, idx) => (
          <StaggerItem
            key={badge.title}
            hoverLift
            sx={{
              borderTop: idx > 0 ? { xs: `1px solid ${rw.hairlineDark}`, md: "none" } : "none",
              borderLeft: idx > 0 ? { xs: "none", md: `1px solid ${rw.hairlineDark}` } : "none",
              transition: `background-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
              "&:hover": {
                bgcolor: "rgba(31, 209, 249, 0.04)",
                boxShadow: `inset 0 2px 0 ${rw.cyan}`,
              },
            }}
          >
            <Stack
              spacing={2.5}
              sx={{
                p: { xs: 3, md: 4 },
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <DotMatrixGraphic variant={badge.variant} />
              <Stack spacing={0.5}>
                <Typography sx={{ fontSize: "1.0625rem", fontWeight: 500, color: "#FFFFFF" }}>
                  {badge.title}
                </Typography>
                <Typography sx={{ fontSize: "0.875rem", color: rw.onDarkMuted }}>
                  {badge.sub}
                </Typography>
              </Stack>
            </Stack>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Bottom 3-column guarantees with cyan square bullets */}
      <StaggerContainer
        stagger={0.09}
        sx={{
          borderTop: `1px solid ${rw.hairlineDark}`,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
        }}
      >
        {guarantees.map((g, idx) => (
          <StaggerItem
            key={g.title}
            sx={{
              borderTop: idx > 0 ? { xs: `1px solid ${rw.hairlineDark}`, md: "none" } : "none",
              borderLeft: idx > 0 ? { xs: "none", md: `1px solid ${rw.hairlineDark}` } : "none",
              transition: `background-color 200ms ${rw.easeCss}`,
              "&:hover": {
                bgcolor: "rgba(31, 209, 249, 0.03)",
              },
            }}
          >
            <Stack spacing={1} sx={{ p: { xs: 3, md: 4 } }}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                <Box sx={{ width: 6, height: 6, bgcolor: rw.cyan, flexShrink: 0 }} />
                <Typography component="h3" sx={{ fontSize: "1rem", fontWeight: 500, color: "#FFFFFF" }}>
                  {g.title}
                </Typography>
              </Stack>
              <Typography sx={{ fontSize: "0.875rem", lineHeight: 1.58, color: rw.onDarkSecondary }}>
                {g.desc}
              </Typography>
            </Stack>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </FramedSection>
  );
}
