"use client";

import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import LockRoundedIcon from "@mui/icons-material/LockRounded";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import { Box, Stack, Typography } from "@mui/material";

import { IconBadge } from "@/components/common/IconBadge";
import { Section } from "@/components/common/Section";
import { useLocale } from "@/lib/i18n";

const ADVANTAGES: Array<{
  icon: React.ReactNode;
  titleKey:
    | "advantage1Title"
    | "advantage2Title"
    | "advantage3Title"
    | "advantage4Title";
  descKey:
    | "advantage1Description"
    | "advantage2Description"
    | "advantage3Description"
    | "advantage4Description";
  tone: "primary" | "violet" | "success" | "warning";
}> = [
  {
    icon: <VerifiedRoundedIcon />,
    titleKey: "advantage1Title",
    descKey: "advantage1Description",
    tone: "primary",
  },
  {
    icon: <LockRoundedIcon />,
    titleKey: "advantage2Title",
    descKey: "advantage2Description",
    tone: "violet",
  },
  {
    icon: <TranslateRoundedIcon />,
    titleKey: "advantage3Title",
    descKey: "advantage3Description",
    tone: "success",
  },
  {
    icon: <GavelRoundedIcon />,
    titleKey: "advantage4Title",
    descKey: "advantage4Description",
    tone: "warning",
  },
];

/**
 * Four benefits explained as cards. Same data as H3.4; lives in
 * `landing/sections` to keep the landing self-contained.
 */
export function AdvantagesSection() {
  const { messages } = useLocale();
  return (
    <Section
      eyebrow={messages.home.advantagesEyebrow}
      title={messages.home.advantagesTitle}
      density="spacious"
    >
      <Box
        sx={{
          display: "grid",
          gap: { xs: 2, sm: 3 },
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
          },
        }}
      >
        {ADVANTAGES.map((a) => (
          <Box
            key={a.titleKey}
            sx={{
              display: "flex",
              alignItems: "flex-start",
              gap: 2,
              p: 3,
              borderRadius: 3,
              border: 1,
              borderColor: "divider",
              bgcolor: "background.paper",
              transition:
                "transform 200ms, border-color 200ms, box-shadow 200ms",
              "&:hover": {
                transform: "translateY(-2px)",
                borderColor: "primary.light",
                boxShadow: "0 10px 24px -14px rgba(79, 70, 229, 0.18)",
              },
            }}
          >
            <IconBadge tone={a.tone} size="md">
              {a.icon}
            </IconBadge>
            <Stack spacing={0.5} sx={{ flexGrow: 1 }}>
              <Typography variant="h3" sx={{ fontSize: "1.0625rem" }}>
                {(messages.home as Record<string, string>)[a.titleKey] ?? ""}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {(messages.home as Record<string, string>)[a.descKey] ?? ""}
              </Typography>
            </Stack>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
