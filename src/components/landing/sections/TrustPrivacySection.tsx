"use client";

import LockRoundedIcon from "@mui/icons-material/LockRounded";
import ShieldRoundedIcon from "@mui/icons-material/ShieldRounded";
import VerifiedUserRoundedIcon from "@mui/icons-material/VerifiedUserRounded";
import { Stack, Typography } from "@mui/material";

import { useLocale } from "@/lib/i18n";
import { landingColors } from "../landingStyles";
import { LandingSection } from "../parts/LandingSection";
import { SectionHeading } from "./HowItWorksSection";

export function TrustPrivacySection() {
  const { messages } = useLocale();
  const badges = [
    [<VerifiedUserRoundedIcon key="verified" />, messages.home.promiseHonest],
    [<ShieldRoundedIcon key="shield" />, messages.home.promiseVisual],
    [<LockRoundedIcon key="lock" />, messages.home.promiseFast],
  ] as const;

  return (
    <LandingSection borderTop borderBottom>
      <SectionHeading eyebrow={messages.home.promiseEyebrow} title={messages.home.promiseTitle} description={messages.home.promiseDescription} centered />
      <Stack direction={{ xs: "column", md: "row" }} spacing={{ xs: 2, md: 4 }} sx={{ justifyContent: "center", mt: { xs: 5, md: 7 } }}>
        {badges.map(([icon, label]) => (
          <Stack key={label} direction="row" spacing={1.5} sx={{ flex: 1, minHeight: 86, alignItems: "center", justifyContent: "center", color: landingColors.textMuted, px: { xs: 2.5, md: 3.5 }, py: 2, borderRadius: 3.5, bgcolor: "rgba(23,31,51,0.62)", border: `1px solid ${landingColors.border}`, "& svg": { color: landingColors.primary, fontSize: 28 } }}>
            {icon}
            <Typography sx={{ maxWidth: 320, fontSize: { xs: "1rem", md: "1.0625rem" }, lineHeight: 1.5, fontWeight: 600 }}>{label}</Typography>
          </Stack>
        ))}
      </Stack>
    </LandingSection>
  );
}
