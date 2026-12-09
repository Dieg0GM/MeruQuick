"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import Link from "next/link";

import { useLocale } from "@/lib/i18n";

import { landingColors, landingInnerSx } from "../landingStyles";
import { HeroDemo } from "./HeroDemo";

export function HeroSection() {
  const { messages } = useLocale();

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
        <Stack spacing={{ xs: 3, md: 3.5 }} sx={{ minWidth: 0 }}>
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
            {messages.taglinePrefix}{" "}
            <Box
              component="span"
              sx={{
                whiteSpace: "nowrap",
                background: `linear-gradient(135deg, ${landingColors.primary} 0%, ${landingColors.cyan} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {messages.taglineHighlight}
            </Box>
          </Typography>

          <Typography sx={{ maxWidth: 650, color: landingColors.textMuted, fontSize: { xs: "1.0625rem", sm: "1.125rem", lg: "1.25rem" }, lineHeight: 1.72 }}>
            {messages.tagline}
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} sx={{ pt: 0.5 }}>
            <Button component={Link} href="/generator" variant="contained" size="large" startIcon={<AutoAwesomeRoundedIcon />} sx={{ minWidth: { sm: 232 }, px: 3, py: 1.65, borderRadius: 3, fontSize: { xs: "1rem", md: "1.0625rem" }, bgcolor: landingColors.primaryStrong, color: "#17003D", boxShadow: "0 14px 34px rgba(160,120,255,0.24)", "&:hover": { bgcolor: landingColors.primary } }}>
              {messages.nav.generator}
            </Button>
            <Button component={Link} href="/drafts" variant="outlined" size="large" sx={{ minWidth: { sm: 190 }, px: 3, py: 1.65, borderRadius: 3, fontSize: { xs: "1rem", md: "1.0625rem" }, color: landingColors.text, borderColor: landingColors.borderStrong, bgcolor: "rgba(255,255,255,0.02)", "&:hover": { borderColor: landingColors.primary, bgcolor: "rgba(208,188,255,0.08)" } }}>
              {messages.home.secondaryCta}
            </Button>
          </Stack>

          <Stack direction="row" spacing={{ xs: 2.5, sm: 4 }} sx={{ pt: 2, flexWrap: "wrap" }}>
            <HeroStat label={messages.home.statListings} value={messages.home.statListingsValue} />
            <HeroStat label={messages.home.statLanguages} value={messages.home.statLanguagesValue} />
            <HeroStat label={messages.home.statTime} value={messages.home.statTimeValue} />
          </Stack>
        </Stack>

        <Box sx={{ minWidth: 0, width: "100%", "& > *": { maxWidth: "780px !important" } }}>
          <HeroDemo />
        </Box>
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
