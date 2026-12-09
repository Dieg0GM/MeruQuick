"use client";

import { Box } from "@mui/material";

import { HeroSection } from "@/components/landing/Hero/HeroSection";
import { HeroSectionV2 } from "@/components/landing/Hero/HeroSectionV2";
import { HeroSectionV3 } from "@/components/landing/Hero/HeroSectionV3";
import { AiGuardSection } from "@/components/landing/sections/AiGuardSection";
import { BentoFeaturesSection } from "@/components/landing/sections/BentoFeaturesSection";
import { CapabilitiesTrioSection } from "@/components/landing/sections/CapabilitiesTrioSection";
import { CategoryCarouselSection } from "@/components/landing/sections/CategoryCarouselSection";
import { FaqSection } from "@/components/landing/sections/FaqSection";
import { FinalCtaSection } from "@/components/landing/sections/FinalCtaSection";
import { LandingFooter } from "@/components/landing/sections/LandingFooter";
import { LanguageOutputSection } from "@/components/landing/sections/LanguageOutputSection";
import { LifecycleSection } from "@/components/landing/sections/LifecycleSection";
import { PricingSection } from "@/components/landing/sections/PricingSection";
import { ProductImpactSection } from "@/components/landing/sections/ProductImpactSection";
import { TrustPrivacySection } from "@/components/landing/sections/TrustPrivacySection";
import { rw } from "@/styles/theme";

/**
 * Hero feature flag. Flip to `"v2"` or `"v1"` to restore earlier heroes.
 */
const HERO_VERSION: "v1" | "v2" | "v3" = "v3";

export function HomeContent() {
  return (
    <Box sx={{ width: "100%", overflowX: "clip", bgcolor: rw.canvas }}>
      {HERO_VERSION === "v3" ? (
        <HeroSectionV3 />
      ) : HERO_VERSION === "v2" ? (
        <HeroSectionV2 />
      ) : (
        <HeroSection />
      )}
      <CapabilitiesTrioSection />
      <ProductImpactSection />
      <AiGuardSection />
      <LifecycleSection />
      <BentoFeaturesSection />
      <LanguageOutputSection />
      <CategoryCarouselSection />
      <TrustPrivacySection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
      <LandingFooter />
    </Box>
  );
}
