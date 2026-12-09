"use client";

import { Box, Stack, Typography } from "@mui/material";

import { DotMatrixGraphic } from "@/components/landing/parts/DotMatrixGraphic";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import { SectionEyebrow } from "@/components/landing/parts/SectionEyebrow";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 1 — Three core capabilities in equal hairline-bordered columns.
 */
export function CapabilitiesTrioSection() {
  const { messages } = useLocale();

  const items = [
    {
      index: "01",
      graphic: "analyze" as const,
      title: messages.home.featureAnalysisTitle,
      description: messages.home.featureAnalysisDescription,
    },
    {
      index: "02",
      graphic: "generate" as const,
      title: messages.home.featureGenerateTitle,
      description: messages.home.featureGenerateDescription,
    },
    {
      index: "03",
      graphic: "regenerate" as const,
      title: messages.landing.howItWorksStep3Title,
      description: messages.landing.howItWorksStep3Description,
    },
  ];

  return (
    <FramedSection id="capabilities" theme="light" borderTop>
      <Stack spacing={2} sx={{ maxWidth: 680, mb: { xs: 5, md: 7 } }}>
        <SectionEyebrow>{messages.home.workflowEyebrow}</SectionEyebrow>
        <WordReveal
          text={messages.landing.howItWorksTitle}
          sx={{
            fontSize: "clamp(30px, 3.2vw, 44px)",
            color: rw.text,
          }}
        />
        <Typography sx={{ color: rw.textSecondary, fontSize: "1rem", lineHeight: 1.55 }}>
          {messages.landing.howItWorksDescription}
        </Typography>
      </Stack>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          border: `1px solid ${rw.hairline}`,
        }}
      >
        {items.map((item, idx) => (
          <Stack
            key={item.index}
            spacing={2.5}
            sx={{
              p: { xs: 3, md: 3.5 },
              borderTop: idx > 0 ? { xs: `1px solid ${rw.hairline}`, md: "none" } : "none",
              borderLeft: idx > 0 ? { xs: "none", md: `1px solid ${rw.hairline}` } : "none",
            }}
          >
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.75rem",
                letterSpacing: "0.08em",
                color: rw.cyanText,
              }}
            >
              {item.index}
            </Typography>
            <DotMatrixGraphic variant={item.graphic} />
            <Stack spacing={1}>
              <Typography
                component="h3"
                sx={{
                  fontSize: "1.125rem",
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                  color: rw.text,
                }}
              >
                {item.title}
              </Typography>
              <Typography
                sx={{
                  fontSize: "0.9375rem",
                  lineHeight: 1.55,
                  color: rw.textSecondary,
                }}
              >
                {item.description}
              </Typography>
            </Stack>
          </Stack>
        ))}
      </Box>
    </FramedSection>
  );
}
