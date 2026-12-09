"use client";

import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import { Accordion, AccordionDetails, AccordionSummary, Stack, Typography } from "@mui/material";

import { useLocale } from "@/lib/i18n";
import { landingColors } from "../landingStyles";
import { LandingSection } from "../parts/LandingSection";
import { SectionHeading } from "./HowItWorksSection";

export function FaqSection() {
  const { messages } = useLocale();
  const items = [
    [messages.home.advantage1Title, messages.home.advantage1Description],
    [messages.home.advantage2Title, messages.home.advantage2Description],
    [messages.home.advantage3Title, messages.home.advantage3Description],
  ];

  return (
    <LandingSection background={landingColors.surfaceLow}>
      <SectionHeading eyebrow={messages.home.advantagesEyebrow} title={messages.home.promiseTitle} centered />
      <Stack spacing={2} sx={{ maxWidth: 940, mx: "auto", mt: { xs: 5, md: 7 } }}>
        {items.map(([question, answer]) => (
          <Accordion key={question} disableGutters elevation={0} sx={{ color: landingColors.text, bgcolor: landingColors.surface, border: `1px solid ${landingColors.border}`, borderRadius: "16px !important", "&:before": { display: "none" }, overflow: "hidden" }}>
            <AccordionSummary expandIcon={<ExpandMoreRoundedIcon sx={{ color: landingColors.primary, fontSize: 28 }} />} sx={{ px: { xs: 2.5, md: 4 }, py: { xs: 1.25, md: 1.75 }, minHeight: 72 }}><Typography sx={{ fontSize: { xs: "1rem", md: "1.125rem" }, fontWeight: 680 }}>{question}</Typography></AccordionSummary>
            <AccordionDetails sx={{ px: { xs: 2.5, md: 4 }, pt: 0, pb: { xs: 3, md: 4 } }}><Typography sx={{ color: landingColors.textMuted, fontSize: { xs: "1rem", md: "1.0625rem" }, lineHeight: 1.72 }}>{answer}</Typography></AccordionDetails>
          </Accordion>
        ))}
      </Stack>
    </LandingSection>
  );
}
