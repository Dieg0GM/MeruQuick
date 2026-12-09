"use client";

import { Box, Button, Stack, Typography } from "@mui/material";
import NextLink from "next/link";

import { FramedSection } from "@/components/landing/parts/FramedSection";
import { ScrollReveal } from "@/components/landing/parts/MotionPrimitives";
import { ToggleCta } from "@/components/landing/parts/ToggleCta";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { rw } from "@/styles/theme";

const SCATTERED_CYAN_DOTS = [
  { left: "12%", top: "24%" },
  { left: "26%", top: "74%" },
  { left: "34%", top: "28%" },
  { left: "66%", top: "22%" },
  { left: "78%", top: "62%" },
  { left: "89%", top: "18%" },
  { left: "18%", top: "84%" },
  { left: "62%", top: "82%" },
] as const;

/**
 * Section 10 — Bottom conversion CTA with Rollway dot field + cyan accent
 * dots and centered soft white radial halo.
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
      {/* Dot matrix backdrop + soft white center halo */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: rw.dotGridInk,
          backgroundSize: "12px 12px",
          opacity: 0.55,
          pointerEvents: "none",
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(46% 52% at 50% 50%, rgba(255,255,255,0.96) 35%, rgba(255,255,255,0) 100%)",
          pointerEvents: "none",
        }}
      />
      {SCATTERED_CYAN_DOTS.map((dot) => (
        <Box
          key={`${dot.left}-${dot.top}`}
          aria-hidden
          sx={{
            position: "absolute",
            left: dot.left,
            top: dot.top,
            width: 5,
            height: 5,
            borderRadius: "50%",
            bgcolor: rw.cyan,
            pointerEvents: "none",
          }}
        />
      ))}

      <ScrollReveal sx={{ position: "relative", zIndex: 1 }}>
        <Stack
          spacing={3}
          sx={{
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
            sx={{
              minHeight: 52,
              bgcolor: rw.paper,
              width: { xs: "100%", sm: "auto" },
            }}
          >
            {messages.rollway.bottomCtaSecondary}
          </Button>
        </Stack>
        </Stack>
      </ScrollReveal>
    </FramedSection>
  );
}
