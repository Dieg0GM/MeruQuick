"use client";

import { Box, Stack, Typography } from "@mui/material";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { AsciiField } from "@/components/landing/parts/AsciiField";
import { ScrambleText } from "@/components/landing/parts/ScrambleText";
import { ToggleCta } from "@/components/landing/parts/ToggleCta";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

const CYCLE_MS = 2800;

/**
 * Hero v3 — Rollway-inspired full-bleed dark ASCII hero.
 * Preserves `HeroSection` and `HeroSectionV2` behind the flag in `HomeContent`.
 */
export function HeroSectionV3() {
  const { messages } = useLocale();
  const reduced = useReducedMotion() ?? false;
  const [cycleIndex, setCycleIndex] = useState(0);

  const cycles = [
    { eyebrow: messages.rollway.cycle1Eyebrow, text: messages.rollway.cycle1Text },
    { eyebrow: messages.rollway.cycle2Eyebrow, text: messages.rollway.cycle2Text },
    { eyebrow: messages.rollway.cycle3Eyebrow, text: messages.rollway.cycle3Text },
    { eyebrow: messages.rollway.cycle4Eyebrow, text: messages.rollway.cycle4Text },
  ];

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % cycles.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [cycles.length, reduced]);

  const active = cycles[reduced ? 0 : cycleIndex] ?? cycles[0]!;

  const stripItems = [
    messages.rollway.heroStripItem1,
    messages.rollway.heroStripItem2,
    messages.rollway.heroStripItem3,
    messages.rollway.heroStripItem4,
    messages.rollway.heroStripItem5,
    messages.rollway.heroStripItem6,
  ];

  return (
    <Box
      component="section"
      aria-labelledby="landing-hero-title"
      sx={{
        position: "relative",
        width: "100%",
        minHeight: { xs: "88svh", md: "92svh", lg: 780 },
        maxHeight: { lg: 980 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        bgcolor: rw.ink,
        color: rw.onDark,
        pt: "72px",
        overflow: "hidden",
      }}
    >
      <AsciiField />

      {/* Center frame vertical rails */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: rw.frameMax,
          mx: "auto",
          borderInline: { xs: "none", md: `1px solid ${rw.hairlineDark}` },
          px: { xs: 2.5, sm: 6 },
          pt: { xs: 6, md: 10 },
          pb: { xs: 4, md: 5 },
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1.22fr 0.78fr" },
            gap: { xs: 4, lg: 7 },
            alignItems: "end",
            pb: { xs: 5, md: 7 },
          }}
        >
          {/* Left: 3-line display H1 with cyan-boxed cycling phrase */}
          <Box>
            <Typography
              id="landing-hero-title"
              component="h1"
              sx={{
                fontFamily: fontStacks.sans,
                fontSize: "clamp(36px, 4.9vw, 72px)",
                fontWeight: 400,
                lineHeight: 1.06,
                letterSpacing: "-0.035em",
                color: "#FFFFFF",
              }}
            >
              <Box component="span" sx={{ display: "block" }}>
                {messages.rollway.heroLine1}
              </Box>

              {/* Cycling cyan-outlined block */}
              <Box
                component="span"
                sx={{
                  display: "inline-flex",
                  flexDirection: "column",
                  my: { xs: 1, md: 1.25 },
                  maxWidth: "100%",
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.6875rem",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: rw.cyan,
                    mb: 0.5,
                  }}
                >
                  {active.eyebrow}
                </Typography>
                <Box
                  component="span"
                  sx={{
                    display: "inline-block",
                    border: `1px solid ${rw.cyan}`,
                    borderLeftWidth: 4,
                    bgcolor: "rgba(31, 209, 249, 0.06)",
                    px: { xs: 1.5, md: 2 },
                    py: { xs: 0.5, md: 0.75 },
                    overflow: "hidden",
                    minHeight: { xs: 52, md: 78 },
                  }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={active.eyebrow}
                      style={{ display: "inline-block", color: "#FFFFFF" }}
                      initial={reduced ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -14 }}
                      transition={{ duration: 0.28, ease: rw.ease }}
                    >
                      {active.text}
                    </motion.span>
                  </AnimatePresence>
                </Box>
              </Box>

              <Box
                component="span"
                sx={{
                  display: "block",
                  color: "rgba(255, 255, 255, 0.54)",
                }}
              >
                {messages.rollway.heroLine3}
              </Box>
            </Typography>
          </Box>

          {/* Right: subcopy + toggle CTA + scramble secondary anchor */}
          <Stack spacing={3} sx={{ pb: { lg: 1 } }}>
            <Typography
              sx={{
                fontSize: { xs: "1rem", md: "1.0625rem" },
                lineHeight: 1.58,
                color: rw.onDarkSecondary,
                whiteSpace: "pre-line",
              }}
            >
              {messages.landing.heroSubtitle}
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 2, sm: 3 }}
              sx={{ alignItems: { xs: "stretch", sm: "center" } }}
            >
              <ToggleCta
                href="/generator"
                size="lg"
                sx={{ width: { xs: "100%", sm: "auto" } }}
              >
                {messages.landing.heroCtaPrimary}
              </ToggleCta>

              <Box
                component="a"
                href="#lifecycle"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  py: 0.75,
                  fontFamily: fontStacks.mono,
                  fontSize: "0.75rem",
                  color: "#FFFFFF",
                  borderBottom: `1px dashed ${rw.cyan}`,
                  alignSelf: { xs: "center", sm: "auto" },
                  "&:hover": { color: rw.cyan },
                }}
              >
                <ScrambleText text={messages.rollway.heroCtaSecondary} />
              </Box>
            </Stack>
          </Stack>
        </Box>

        {/* Bottom strip: marketplace & spec bar (3x2 grid on mobile, row on desktop) */}
        <Box
          sx={{
            borderTop: `1px solid ${rw.hairlineDark}`,
            pt: 2.5,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "auto 1fr" },
            gap: { xs: 1.5, lg: 4 },
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: fontStacks.mono,
              fontSize: "0.6875rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: rw.onDarkMuted,
              whiteSpace: "nowrap",
            }}
          >
            {messages.rollway.heroStripLabel}
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, minmax(0, 1fr))",
                sm: "repeat(3, minmax(0, 1fr))",
                lg: "repeat(6, minmax(0, auto))",
              },
              gap: { xs: 1, lg: 2.5 },
              justifyContent: { lg: "space-between" },
            }}
          >
            {stripItems.map((item) => (
              <Typography
                key={item}
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.75rem",
                  letterSpacing: "0.04em",
                  color: "rgba(255, 255, 255, 0.72)",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {item}
              </Typography>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
