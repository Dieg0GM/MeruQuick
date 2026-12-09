"use client";

import { Box, Button, Stack, Typography } from "@mui/material";
import NextLink from "next/link";

import { FramedSection } from "@/components/landing/parts/FramedSection";
import { ToggleCta } from "@/components/landing/parts/ToggleCta";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { rw } from "@/styles/theme";

/**
 * Section 10 — Bottom conversion CTA with radial dot-grid halo.
 */
export function FinalCtaSection() {
  const { messages } = useLocale();

  return (
    <FramedSection
      theme="light"
      borderTop
      py={{ xs: 10, sm: 14 }}
      innerSx={{ overflow: "hidden" }}
    >
      {/* Subtle radial dot halo behind the headline */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: rw.dotGridInk,
          backgroundSize: "10px 10px",
          maskImage:
            "radial-gradient(55% 60% at 50% 50%, rgba(0,0,0,0.45) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      <Stack
        spacing={3}
        sx={{
          position: "relative",
          zIndex: 1,
          alignItems: "center",
          textAlign: "center",
          maxWidth: 700,
          mx: "auto",
        }}
      >
        <WordReveal
          text={messages.rollway.bottomCtaTitle}
          sx={{
            fontSize: "clamp(34px, 4.2vw, 56px)",
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            color: rw.text,
          }}
        />
        <Typography
          sx={{
            fontSize: { xs: "1rem", md: "1.0625rem" },
            lineHeight: 1.58,
            color: rw.textSecondary,
            maxWidth: 540,
          }}
        >
          {messages.rollway.bottomCtaSubtitle}
        </Typography>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            pt: 1,
            width: { xs: "100%", sm: "auto" },
            justifyContent: "center",
          }}
        >
          <ToggleCta
            variant="ink"
            href="/generator"
            size="lg"
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            {messages.landing.heroCtaPrimary}
          </ToggleCta>
          <Button
            component={NextLink}
            href="/plan"
            variant="outlined"
            size="large"
            sx={{ minHeight: 52, width: { xs: "100%", sm: "auto" } }}
          >
            {messages.rollway.bottomCtaSecondary}
          </Button>
        </Stack>
      </Stack>
    </FramedSection>
  );
}
