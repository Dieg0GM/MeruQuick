"use client";

import { Stack } from "@mui/material";

import { PageContainer } from "@/components/layout/PageContainer";
import { HeroSection } from "@/components/landing/Hero/HeroSection";
import { AdvantagesSection } from "@/components/landing/sections/AdvantagesSection";
import { BeforeAfterSection } from "@/components/landing/sections/BeforeAfterSection";
import { CategoriesSection } from "@/components/landing/sections/CategoriesSection";
import { CoverDesignerTeaser } from "@/components/landing/sections/CoverDesignerTeaser";
import { FinalCtaSection } from "@/components/landing/sections/FinalCtaSection";
import { HowItWorksSection } from "@/components/landing/sections/HowItWorksSection";
import { LanguagesSection } from "@/components/landing/sections/LanguagesSection";
import { VisualDemoSection } from "@/components/landing/sections/VisualDemoSection";

/**
 * Landing page composition (H3.5-B).
 *
 * Order:
 *   1. Hero (dark) with cycling demo
 *   2. HowItWorks (3 steps)
 *   3. VisualDemo (Photo → AI → Publication, id="demo")
 *   4. Categories (6)
 *   5. BeforeAfter (2 cols)
 *   6. Advantages (4)
 *   7. Languages (8)
 *   8. CoverDesignerTeaser (Próximamente)
 *   9. FinalCta
 *
 * The hero and final CTA have their own backgrounds; the rest
 * sit on the page's neutral surface via `<Section>`.
 */
export function HomeContent() {
  return (
    <PageContainer maxWidth="lg" density="hero">
      <Stack spacing={{ xs: 8, sm: 10, md: 14 }}>
        <HeroSection />
        <HowItWorksSection />
        <VisualDemoSection />
        <CategoriesSection />
        <BeforeAfterSection />
        <AdvantagesSection />
        <LanguagesSection />
        <CoverDesignerTeaser />
        <FinalCtaSection />
      </Stack>
    </PageContainer>
  );
}
