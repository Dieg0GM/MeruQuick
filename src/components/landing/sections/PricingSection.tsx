"use client";

import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import Link from "next/link";

import { useLocale } from "@/lib/i18n";
import { landingColors } from "../landingStyles";
import { LandingSection } from "../parts/LandingSection";
import { SectionHeading } from "./HowItWorksSection";

export function PricingSection() {
  const { messages } = useLocale();
  const freeFeatures = Object.values(messages.plan.free);
  const proFeatures = Object.values(messages.plan.pro);

  return (
    <LandingSection>
      <SectionHeading eyebrow={messages.nav.plan} title={messages.plan.title} description={messages.plan.description} centered />
      <Box sx={{ width: "100%", display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" }, gap: { xs: 3, md: 4, xl: 5 }, mt: { xs: 5, md: 8 } }}>
        <PlanCard name={messages.plan.freeName} tagline={messages.plan.freeTagline} price={messages.plan.freePrice} cta={messages.plan.freeCta} features={freeFeatures} />
        <PlanCard name={messages.plan.proName} tagline={messages.plan.proTagline} price={messages.plan.proPrice} cta={messages.plan.proCta} features={proFeatures} recommended={messages.plan.proRecommended} featured />
      </Box>
    </LandingSection>
  );
}

function PlanCard({ name, tagline, price, cta, features, recommended, featured = false }: { name: string; tagline: string; price: string; cta: string; features: string[]; recommended?: string; featured?: boolean }) {
  return (
    <Stack spacing={3.5} sx={{ position: "relative", minHeight: { md: 540 }, p: { xs: 3.5, md: 5, xl: 6 }, borderRadius: 5, bgcolor: featured ? "rgba(160,120,255,0.08)" : landingColors.surface, border: `1px solid ${featured ? landingColors.primaryStrong : landingColors.border}`, boxShadow: featured ? "0 28px 70px -42px rgba(160,120,255,0.7)" : "none" }}>
      {recommended ? <Chip label={recommended} size="small" sx={{ position: "absolute", top: 20, right: 20, bgcolor: landingColors.primaryStrong, color: "#17003D", fontWeight: 800 }} /> : null}
      <Box>
        <Typography component="h3" sx={{ color: featured ? landingColors.primary : landingColors.text, fontSize: { xs: "1.35rem", md: "1.5rem" }, fontWeight: 720 }}>{name}</Typography>
        <Typography sx={{ color: landingColors.textMuted, fontSize: { xs: "1rem", md: "1.125rem" }, mt: 0.75 }}>{tagline}</Typography>
      </Box>
      <Typography sx={{ color: landingColors.text, fontSize: { xs: "2.75rem", md: "3.25rem" }, fontWeight: 760, letterSpacing: "-0.04em" }}>{price}</Typography>
      <Stack spacing={1.4} sx={{ flexGrow: 1 }}>
        {features.map((feature) => <Stack key={feature} direction="row" spacing={1.4} sx={{ alignItems: "flex-start" }}><CheckRoundedIcon sx={{ color: featured ? landingColors.cyan : landingColors.primary, fontSize: 23, mt: 0.2 }} /><Typography sx={{ color: landingColors.textMuted, fontSize: { xs: "1rem", md: "1.0625rem" }, lineHeight: 1.55 }}>{feature}</Typography></Stack>)}
      </Stack>
      <Button component={Link} href="/plan" variant={featured ? "contained" : "outlined"} size="large" sx={{ py: 1.6, borderRadius: 3, fontSize: "1.0625rem", color: featured ? "#17003D" : landingColors.text, bgcolor: featured ? landingColors.primaryStrong : "transparent", borderColor: landingColors.borderStrong, "&:hover": { bgcolor: featured ? landingColors.primary : "rgba(208,188,255,0.08)", borderColor: landingColors.primary } }}>{cta}</Button>
    </Stack>
  );
}
