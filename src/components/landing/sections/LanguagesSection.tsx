"use client";

import { Box, Chip, Stack, Typography } from "@mui/material";

import { Section } from "@/components/common/Section";
import { useLocale } from "@/lib/i18n";

const LANGUAGES: Array<{
  key: "ja" | "en" | "zh-CN" | "zh-TW" | "ko" | "es" | "pt" | "vi";
  flag: string;
}> = [
  { key: "ja", flag: "🇯🇵" },
  { key: "en", flag: "🇺🇸" },
  { key: "zh-CN", flag: "🇨🇳" },
  { key: "zh-TW", flag: "🇹🇼" },
  { key: "ko", flag: "🇰🇷" },
  { key: "es", flag: "🇪🇸" },
  { key: "pt", flag: "🇧🇷" },
  { key: "vi", flag: "🇻🇳" },
];

/**
 * Languages section: 8 chips showing the output languages
 * supported by the generator. Pure presentational.
 */
export function LanguagesSection() {
  const { messages } = useLocale();
  return (
    <Section
      eyebrow={messages.landing.languagesEyebrow}
      title={messages.landing.languagesTitle}
      description={messages.landing.languagesDescription}
      density="spacious"
    >
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        {LANGUAGES.map((lang) => {
          const label =
            (messages.outputLanguage as Record<string, string>)[lang.key] ??
            lang.key;
          return (
            <Chip
              key={lang.key}
              label={
                <Stack
                  direction="row"
                  spacing={0.75}
                  sx={{ alignItems: "center" }}
                >
                  <Box
                    aria-hidden
                    component="span"
                    sx={{ fontSize: 14, lineHeight: 1 }}
                  >
                    {lang.flag}
                  </Box>
                  <Typography
                    component="span"
                    variant="body2"
                    sx={{ fontWeight: 500 }}
                  >
                    {label}
                  </Typography>
                </Stack>
              }
              sx={{
                height: 36,
                px: 1.5,
                bgcolor: "background.paper",
                border: 1,
                borderColor: "divider",
                "&:hover": { borderColor: "primary.main" },
              }}
            />
          );
        })}
      </Box>
    </Section>
  );
}
