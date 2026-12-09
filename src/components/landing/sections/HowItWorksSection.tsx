"use client";

import AddPhotoAlternateRoundedIcon from "@mui/icons-material/AddPhotoAlternateRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import { Box, Stack, Typography } from "@mui/material";

import { useLocale } from "@/lib/i18n";
import { landingColors } from "../landingStyles";
import { LandingSection } from "../parts/LandingSection";

export function HowItWorksSection() {
  const { messages } = useLocale();
  const steps = [
    [<AddPhotoAlternateRoundedIcon key="photo" />, messages.landing.howItWorksStep1Title, messages.landing.howItWorksStep1Description, landingColors.primary],
    [<AutoAwesomeRoundedIcon key="ai" />, messages.landing.howItWorksStep2Title, messages.landing.howItWorksStep2Description, landingColors.cyan],
    [<RocketLaunchRoundedIcon key="launch" />, messages.landing.howItWorksStep3Title, messages.landing.howItWorksStep3Description, landingColors.amber],
  ] as const;

  return (
    <LandingSection background={landingColors.surfaceLow}>
      <SectionHeading eyebrow={messages.landing.howItWorksEyebrow} title={messages.landing.howItWorksTitle} description={messages.landing.howItWorksDescription} centered />
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" }, gap: { xs: 2.5, md: 3.5, xl: 4 }, mt: { xs: 5, md: 8 } }}>
        {steps.map(([icon, title, description, color], index) => (
          <Stack key={title} spacing={2.5} sx={{ height: "100%", minHeight: { md: 300 }, p: { xs: 3.25, md: 4.5, xl: 5 }, borderRadius: 4, bgcolor: "rgba(23,31,51,0.88)", border: `1px solid ${landingColors.border}`, borderTop: `2px solid ${color}55`, boxShadow: "inset 0 1px rgba(255,255,255,0.025)" }}>
            <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
              <Box sx={{ width: 60, height: 60, borderRadius: 3, display: "grid", placeItems: "center", color, bgcolor: `${color}14`, border: `1px solid ${color}2f`, "& svg": { fontSize: 31 } }}>{icon}</Box>
              <Typography sx={{ color: `${color}55`, fontSize: "2.4rem", fontWeight: 750 }}>0{index + 1}</Typography>
            </Stack>
            <Typography component="h3" sx={{ color: landingColors.text, fontSize: { xs: "1.25rem", md: "1.4rem", xl: "1.5rem" }, fontWeight: 700 }}>{title}</Typography>
            <Typography sx={{ color: landingColors.textMuted, fontSize: { xs: "1rem", md: "1.0625rem" }, lineHeight: 1.72 }}>{description}</Typography>
          </Stack>
        ))}
      </Box>
    </LandingSection>
  );
}

export function SectionHeading({ eyebrow, title, description, centered = false }: { eyebrow: string; title: string; description?: string; centered?: boolean }) {
  return (
    <Stack spacing={1.75} sx={{ maxWidth: 800, mx: centered ? "auto" : 0, textAlign: centered ? "center" : "left", alignItems: centered ? "center" : "flex-start" }}>
      <Typography variant="overline" sx={{ color: landingColors.primary, fontSize: { xs: "0.75rem", md: "0.82rem" }, fontWeight: 750, letterSpacing: "0.12em" }}>{eyebrow}</Typography>
      <Typography component="h2" sx={{ color: landingColors.text, fontSize: { xs: "2.25rem", sm: "2.6rem", md: "2.85rem", xl: "3.25rem" }, lineHeight: 1.1, fontWeight: 720, letterSpacing: "-0.035em" }}>{title}</Typography>
      {description ? <Typography sx={{ color: landingColors.textMuted, fontSize: { xs: "1rem", md: "1.125rem", xl: "1.1875rem" }, lineHeight: 1.72 }}>{description}</Typography> : null}
    </Stack>
  );
}
