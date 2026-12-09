"use client";

import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import Inventory2RoundedIcon from "@mui/icons-material/Inventory2Rounded";
import { Box, Stack, Typography } from "@mui/material";

import { useLocale } from "@/lib/i18n";
import { landingColors } from "../landingStyles";
import { LandingSection } from "../parts/LandingSection";
import { SectionHeading } from "./HowItWorksSection";

export function BeforeAfterSection() {
  const { messages } = useLocale();
  const benefits = [messages.home.compareAfter1, messages.home.compareAfter2, messages.home.compareAfter3];

  return (
    <LandingSection>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "0.82fr 1.18fr" }, gap: { xs: 6, md: 8, xl: 11 }, alignItems: "center" }}>
        <Stack spacing={3}>
          <SectionHeading eyebrow={messages.home.compareEyebrow} title={messages.home.compareTitle} description={messages.home.compareDescription} />
          <Stack spacing={1.5}>
            {benefits.map((benefit) => <Stack key={benefit} direction="row" spacing={1.4} sx={{ alignItems: "flex-start" }}><CheckCircleRoundedIcon sx={{ color: landingColors.primary, fontSize: 24, mt: 0.2 }} /><Typography sx={{ color: landingColors.textMuted, fontSize: { xs: "1rem", md: "1.0625rem" }, lineHeight: 1.65 }}>{benefit}</Typography></Stack>)}
          </Stack>
        </Stack>

        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: { xs: 1.5, sm: 3 }, p: { xs: 1.5, sm: 3, xl: 4 }, borderRadius: 5, bgcolor: landingColors.surface, border: `1px solid ${landingColors.border}` }}>
          <ComparisonCard title={messages.home.compareBefore} items={[messages.home.compareBefore1, messages.home.compareBefore2]} before />
          <ComparisonCard title={messages.home.compareAfter} items={[messages.home.compareAfter1, messages.home.compareAfter2]} />
        </Box>
      </Box>
    </LandingSection>
  );
}

function ComparisonCard({ title, items, before = false }: { title: string; items: string[]; before?: boolean }) {
  const color = before ? landingColors.textMuted : landingColors.primary;
  return (
    <Stack spacing={2} sx={{ minWidth: 0 }}>
      <Typography variant="overline" sx={{ color, fontSize: { xs: "0.72rem", sm: "0.82rem" }, fontWeight: 700 }}>{title}</Typography>
      <Box sx={{ aspectRatio: "3 / 4", borderRadius: 3, overflow: "hidden", display: "grid", placeItems: "center", bgcolor: before ? "#202638" : "#151D34", border: `1px solid ${before ? landingColors.border : landingColors.borderStrong}`, position: "relative" }}>
        <Box sx={{ width: "58%", aspectRatio: "1", borderRadius: 4, display: "grid", placeItems: "center", bgcolor: before ? "rgba(203,195,215,0.06)" : "rgba(208,188,255,0.12)", filter: before ? "grayscale(1)" : "none" }}><Inventory2RoundedIcon sx={{ color, fontSize: { xs: 42, sm: 62 } }} /></Box>
        {!before ? <Typography sx={{ position: "absolute", top: 12, right: 12, px: 1, py: 0.4, borderRadius: 99, bgcolor: landingColors.primaryStrong, color: "#17003D", fontSize: { xs: "0.62rem", sm: "0.75rem" }, fontWeight: 800 }}>OPTIMIZED</Typography> : null}
      </Box>
      {items.map((item) => <Stack key={item} direction="row" spacing={0.8} sx={{ alignItems: "flex-start", minWidth: 0 }}>{before ? <CloseRoundedIcon sx={{ color: landingColors.textMuted, fontSize: 18, mt: 0.2 }} /> : <CheckCircleRoundedIcon sx={{ color: landingColors.cyan, fontSize: 18, mt: 0.2 }} />}<Typography sx={{ color: landingColors.textMuted, fontSize: { xs: "0.78rem", sm: "0.95rem" }, lineHeight: 1.5 }}>{item}</Typography></Stack>)}
    </Stack>
  );
}
