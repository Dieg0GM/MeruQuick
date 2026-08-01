"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { Box, Button, Stack, Typography } from "@mui/material";
import Link from "next/link";

import { useLocale } from "@/lib/i18n";
import { designTokens } from "@/styles/theme";

import { HeroBackground } from "./HeroBackground";
import { HeroBenefits } from "./HeroBenefits";
import { HeroDemo } from "./HeroDemo";
import { ScrollAnchorLink } from "../parts/ScrollAnchorLink";
import { SectionEyebrow } from "../parts/SectionEyebrow";

/**
 * The dark hero. Splits 2-col on md+, stacks on xs. Left side:
 * eyebrow, h1, subtitle, two CTAs, three compact benefits. Right
 * side: the cycling demo panel.
 *
 * The component does NOT read network, does NOT call the AI, and
 * does NOT depend on user state. Everything is static markup
 * plus the demo's internal cycle.
 */
export function HeroSection() {
  const { messages } = useLocale();
  return (
    <Box
      component="section"
      aria-labelledby="landing-hero-title"
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: `${designTokens.radiusHero}px`,
        background: designTokens.glow.indigo, // fallback while HeroBackground paints
        color: "common.white",
        boxShadow: "0 32px 80px -40px rgba(8, 10, 28, 0.55)",
        border: 1,
        borderColor: "rgba(255, 255, 255, 0.06)",
        isolation: "isolate",
      }}
    >
      <HeroBackground />

      <Box
        sx={{
          position: "relative",
          display: "grid",
          gridTemplateColumns: {
            xs: "minmax(0, 1fr)",
            md: "minmax(0, 1.05fr) minmax(0, 1fr)",
          },
          gap: { xs: 4, md: 5 },
          alignItems: "center",
          px: { xs: 3, sm: 4, md: 6 },
          py: { xs: 5, sm: 6, md: 7 },
        }}
      >
        <Stack spacing={2.5} sx={{ minWidth: 0, maxWidth: "100%" }}>
          <SectionEyebrow tone="dark">
            {messages.landing.heroEyebrow}
          </SectionEyebrow>

          <Typography
            component="h1"
            id="landing-hero-title"
            sx={{
              fontSize: { xs: "2rem", sm: "2.5rem", md: "3.25rem" },
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.035em",
              color: "text.primary",
              whiteSpace: "pre-line",
              wordBreak: "break-word",
              overflowWrap: "break-word",
            }}
          >
            {messages.landing.heroTitle}
          </Typography>

          <Typography
            variant="body1"
            sx={{
              color: "text.secondary",
              fontSize: { xs: "0.95rem", sm: "1.0625rem" },
              lineHeight: 1.65,
              maxWidth: 560,
              whiteSpace: "pre-line",
              wordBreak: "break-word",
              overflowWrap: "anywhere",
            }}
          >
            {messages.landing.heroSubtitle}
          </Typography>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{
              alignItems: { xs: "stretch", sm: "center" },
              pt: 1,
            }}
          >
            <Button
              component={Link}
              href="/generator"
              variant="contained"
              color="primary"
              size="large"
              startIcon={<AutoAwesomeRoundedIcon sx={{ fontSize: 18 }} />}
              sx={{
                minWidth: { sm: 220 },
                fontSize: "0.9375rem",
                fontWeight: 600,
                boxShadow: "0 8px 16px -10px rgba(79, 70, 229, 0.3)",
                "&:hover": {
                  boxShadow: "0 12px 20px -10px rgba(79, 70, 229, 0.4)",
                },
              }}
            >
              {messages.landing.heroCtaPrimary}
            </Button>
            <ScrollAnchorLink
              targetId="demo"
              variant="text"
              size="large"
              sx={{
                color: "text.primary",
                fontSize: "0.9375rem",
                fontWeight: 600,
                "&:hover": {
                  backgroundColor: "rgba(79, 70, 229, 0.06)",
                },
              }}
            >
              {messages.landing.heroCtaSecondary}
            </ScrollAnchorLink>
          </Stack>

          <HeroBenefits
            speed={messages.landing.heroBenefitsSpeed}
            speedLabel={messages.landing.heroBenefitsSpeedLabel}
            seo={messages.landing.heroBenefitsSeo}
            seoLabel={messages.landing.heroBenefitsSeoLabel}
            langs={messages.landing.heroBenefitsLangs}
            langsLabel={messages.landing.heroBenefitsLangsLabel}
          />
        </Stack>

        <Box sx={{ minWidth: 0 }}>
          <HeroDemo />
        </Box>
      </Box>
    </Box>
  );
}
