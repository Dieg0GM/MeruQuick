"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import Link from "next/link";

import { useLocale } from "@/lib/i18n";

import { HeroDemo } from "./HeroDemo";
import { HeroFloatingCards } from "./HeroFloatingCards";
import { landingColors, landingInnerSx } from "../landingStyles";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const leftColVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.6, ease: EASE },
  },
};

const headlineVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } },
};

const wordVariants: Variants = {
  hidden: { opacity: 0, y: 14, filter: "blur(5px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: EASE },
  },
};

const rightColVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.7, ease: EASE, delay: 0.12 },
  },
};

const wordSpanStyle = {
  display: "inline-block",
  marginRight: "0.26em",
} as const;

const highlightGradient = {
  background: `linear-gradient(135deg, ${landingColors.primary} 0%, ${landingColors.cyan} 100%)`,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
} as const;

/**
 * Hero v2 — layered, staggered, depth-first composition.
 *
 * Keeps the original `HeroDemo` (with its internal sequence, 3D tilt and
 * typing reveal) and the original copy, but adds:
 *  - an orchestrated staggered entrance (eyebrow → word-by-word headline →
 *    description → CTAs → stats → demo);
 *  - a word-level blur+slide reveal for the headline;
 *  - a depth layer of floating info cards around the demo with subtle cursor
 *    parallax and a micro scroll response.
 *
 * Reversible: switch `USE_HERO_V2` in `HomeContent.tsx` back to `false` to
 * restore the original `HeroSection`.
 */
export function HeroSectionV2() {
  const { messages } = useLocale();
  const reduced = useReducedMotion() ?? false;

  const prefixWords = messages.taglinePrefix.trim().split(/\s+/);
  const highlightWords = messages.taglineHighlight.trim().split(/\s+/);

  return (
    <Box
      component="section"
      aria-labelledby="landing-hero-title"
      sx={{
        width: "100%",
        minHeight: { lg: 840 },
        display: "flex",
        alignItems: "center",
        overflow: "hidden",
        color: landingColors.text,
        background:
          "radial-gradient(70% 90% at 8% 10%, rgba(160,120,255,0.2) 0%, transparent 60%), " +
          "radial-gradient(55% 75% at 92% 35%, rgba(76,215,246,0.12) 0%, transparent 65%), " +
          `linear-gradient(180deg, ${landingColors.background} 0%, ${landingColors.backgroundDeep} 100%)`,
        borderBottom: `1px solid ${landingColors.border}`,
      }}
    >
      <Box
        sx={{
          ...landingInnerSx,
          display: "grid",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(0, 0.96fr) minmax(0, 1.04fr)" },
          gap: { xs: 6, md: 8, lg: 7, xl: 10 },
          alignItems: "center",
          py: { xs: 8, sm: 10, lg: 8 },
        }}
      >
        <motion.div
          initial={reduced ? false : "hidden"}
          animate="visible"
          variants={leftColVariants}
          style={{ minWidth: 0 }}
        >
          <Stack spacing={{ xs: 3, md: 3.5 }} sx={{ minWidth: 0 }}>
            <motion.div variants={itemVariants}>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
                <Chip
                  icon={<AutoAwesomeRoundedIcon />}
                  label={messages.home.eyebrow}
                  size="small"
                  sx={{
                    height: 30,
                    color: landingColors.primary,
                    bgcolor: "rgba(208,188,255,0.1)",
                    border: `1px solid ${landingColors.borderStrong}`,
                    "& .MuiChip-icon": { color: landingColors.primary },
                  }}
                />
                <Typography variant="body2" sx={{ color: landingColors.textMuted }}>
                  {messages.home.subEyebrow}
                </Typography>
              </Stack>
            </motion.div>

            <motion.div variants={headlineVariants}>
              <Typography
                component="h1"
                id="landing-hero-title"
                sx={{
                  maxWidth: 720,
                  color: landingColors.text,
                  fontSize: { xs: "2.5rem", sm: "3.4rem", md: "4rem", lg: "4.5rem", xl: "5rem" },
                  fontWeight: 750,
                  lineHeight: 1.03,
                  letterSpacing: "-0.05em",
                  wordBreak: "keep-all",
                  overflowWrap: "normal",
                }}
              >
                {prefixWords.map((word, i) => (
                  <motion.span key={`prefix-${i}`} variants={wordVariants} style={wordSpanStyle}>
                    {word}
                  </motion.span>
                ))}
                {highlightWords.map((word, i) => (
                  <motion.span
                    key={`highlight-${i}`}
                    variants={wordVariants}
                    style={{ ...wordSpanStyle, ...highlightGradient }}
                  >
                    {word}
                  </motion.span>
                ))}
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Typography sx={{ maxWidth: 650, color: landingColors.textMuted, fontSize: { xs: "1.0625rem", sm: "1.125rem", lg: "1.25rem" }, lineHeight: 1.72 }}>
                {messages.tagline}
              </Typography>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ pt: 0.5 }}>
                <Button
                  component={Link}
                  href="/generator"
                  variant="contained"
                  size="large"
                  startIcon={<AutoAwesomeRoundedIcon />}
                  sx={{
                    minWidth: { sm: 232 },
                    px: 3,
                    py: 1.65,
                    borderRadius: 3,
                    fontSize: { xs: "1rem", md: "1.0625rem" },
                    bgcolor: landingColors.primaryStrong,
                    color: "#17003D",
                    boxShadow: "0 14px 34px rgba(160,120,255,0.24)",
                    "&:hover": { bgcolor: landingColors.primary },
                  }}
                >
                  {messages.nav.generator}
                </Button>
                <Button
                  component={Link}
                  href="/drafts"
                  variant="outlined"
                  size="large"
                  sx={{
                    minWidth: { sm: 190 },
                    px: 3,
                    py: 1.65,
                    borderRadius: 3,
                    fontSize: { xs: "1rem", md: "1.0625rem" },
                    color: landingColors.text,
                    borderColor: landingColors.borderStrong,
                    bgcolor: "rgba(255,255,255,0.02)",
                    "&:hover": { borderColor: landingColors.primary, bgcolor: "rgba(208,188,255,0.08)" },
                  }}
                >
                  {messages.home.secondaryCta}
                </Button>
              </Stack>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Stack direction="row" spacing={{ xs: 2.5, sm: 4 }} sx={{ pt: 2, flexWrap: "wrap" }}>
                <HeroStat label={messages.home.statListings} value={messages.home.statListingsValue} />
                <HeroStat label={messages.home.statLanguages} value={messages.home.statLanguagesValue} />
                <HeroStat label={messages.home.statTime} value={messages.home.statTimeValue} />
              </Stack>
            </motion.div>
          </Stack>
        </motion.div>

        <motion.div
          initial={reduced ? false : "hidden"}
          animate="visible"
          variants={rightColVariants}
          style={{ minWidth: 0, width: "100%" }}
        >
          <Box sx={{ position: "relative", minWidth: 0, width: "100%", "& > *": { maxWidth: "780px !important" } }}>
            <HeroDemo />
            <HeroFloatingCards />
          </Box>
        </motion.div>
      </Box>
    </Box>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <Stack spacing={0.25}>
      <Typography sx={{ fontSize: { xs: "1.35rem", md: "1.6rem" }, fontWeight: 750, color: landingColors.text }}>{value}</Typography>
      <Typography sx={{ color: landingColors.textMuted, fontSize: { xs: "0.78rem", md: "0.875rem" }, letterSpacing: "0.06em", textTransform: "uppercase" }}>{label}</Typography>
    </Stack>
  );
}
