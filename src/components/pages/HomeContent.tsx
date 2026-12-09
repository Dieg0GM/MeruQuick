"use client";

import { Box } from "@mui/material";

import { HeroSection } from "@/components/landing/Hero/HeroSection";
import { HeroSectionV2 } from "@/components/landing/Hero/HeroSectionV2";
import { AdvantagesSection } from "@/components/landing/sections/AdvantagesSection";
import { BeforeAfterSection } from "@/components/landing/sections/BeforeAfterSection";
import { FaqSection } from "@/components/landing/sections/FaqSection";
import { HowItWorksSection } from "@/components/landing/sections/HowItWorksSection";
import { LandingFooter } from "@/components/landing/sections/LandingFooter";
import { PricingSection } from "@/components/landing/sections/PricingSection";
import { TrustPrivacySection } from "@/components/landing/sections/TrustPrivacySection";
import { landingColors } from "@/components/landing/landingStyles";

/**
 * Hero feature flag. Flip to `false` to restore the original hero
 * (`HeroSection`) and keep `HeroSectionV2` on the shelf. Reversible.
 */
const USE_HERO_V2 =  true;

export function HomeContent() {
  return (
    <Box sx={{ width: "100%", overflowX: "clip", bgcolor: landingColors.background }}>
      {USE_HERO_V2 ? <HeroSectionV2 /> : <HeroSection />}
      <HowItWorksSection />
      <BeforeAfterSection />
      <AdvantagesSection />
      <TrustPrivacySection />
      <PricingSection />
      <FaqSection />
      <LandingFooter />
    </Box>
  );
}
