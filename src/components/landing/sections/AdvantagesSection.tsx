"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import { Box, Stack, Typography } from "@mui/material";

import { useLocale } from "@/lib/i18n";
import { landingColors } from "../landingStyles";
import { LandingSection } from "../parts/LandingSection";
import { SectionHeading } from "./HowItWorksSection";

export function AdvantagesSection() {
  const { messages } = useLocale();
  const cards = [
    { icon: <AutoAwesomeRoundedIcon />, title: messages.home.advantage1Title, description: messages.home.advantage1Description, color: landingColors.primary, span: 2 },
    { icon: <LockRoundedIcon />, title: messages.home.advantage2Title, description: messages.home.advantage2Description, color: landingColors.cyan, span: 1 },
    { icon: <TranslateRoundedIcon />, title: messages.home.advantage3Title, description: messages.home.advantage3Description, color: landingColors.amber, span: 1 },
    { icon: <GavelRoundedIcon />, title: messages.home.advantage4Title, description: messages.home.advantage4Description, color: landingColors.primary, span: 2 },
  ];

  return (
    <LandingSection background={landingColors.backgroundDeep}>
      <SectionHeading eyebrow={messages.home.advantagesEyebrow} title={messages.home.advantagesTitle} />
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "repeat(4, minmax(0, 1fr))" }, gridAutoRows: { md: 280 }, gap: { xs: 2.5, md: 3.5 }, mt: { xs: 5, md: 8 } }}>
        {cards.map((card) => (
          <Stack
            key={card.title}
            spacing={2}
            sx={{
              gridColumn: { md: `span ${card.span}` },
              p: { xs: 3.25, md: 4.5, xl: 5 },
              borderRadius: 4,
              bgcolor: landingColors.surface,
              border: `1px solid ${landingColors.border}`,
              position: "relative",
              overflow: "hidden",
              justifyContent: "space-between",
              transition: "transform 180ms ease, border-color 180ms ease",
              "&:hover": { transform: "translateY(-3px)", borderColor: `${card.color}55` },
            }}
          >
            <Box aria-hidden sx={{ position: "absolute", width: 180, height: 180, borderRadius: "50%", right: -70, bottom: -90, bgcolor: `${card.color}10`, filter: "blur(8px)" }} />
            <Box sx={{ width: 58, height: 58, borderRadius: 3, display: "grid", placeItems: "center", color: card.color, bgcolor: `${card.color}12`, border: `1px solid ${card.color}30`, "& svg": { fontSize: 31 } }}>{card.icon}</Box>
            <Box sx={{ position: "relative", maxWidth: card.span === 2 ? 680 : "none" }}>
              <Typography component="h3" sx={{ color: landingColors.text, fontSize: { xs: "1.25rem", md: card.span === 2 ? "1.5rem" : "1.3rem" }, fontWeight: 700, mb: 1 }}>{card.title}</Typography>
              <Typography sx={{ color: landingColors.textMuted, lineHeight: 1.7, fontSize: { xs: "1rem", md: "1.0625rem" } }}>{card.description}</Typography>
            </Box>
          </Stack>
        ))}
      </Box>
    </LandingSection>
  );
}
