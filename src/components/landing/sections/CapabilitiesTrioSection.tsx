"use client";

import { Box, Stack, Typography } from "@mui/material";

import { DotMatrixGraphic } from "@/components/landing/parts/DotMatrixGraphic";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import { StaggerContainer, StaggerItem } from "@/components/landing/parts/MotionPrimitives";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { rw } from "@/styles/theme";

/**
 * Section 1 — Three core capabilities in equal hairline-bordered columns,
 * each anchored by a deep #060A14 dot-matrix UI screen matching Rollway.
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
    <FramedSection id="capabilities" theme="light" borderTop={false} noPadding>
      <Box sx={{ px: { xs: 2.5, sm: 6 }, pt: { xs: 5, md: 6.5 }, pb: { xs: 4, md: 5.5 } }}>
        <WordReveal
          text={messages.rollway.capTitleLead}
          mutedText={messages.rollway.capTitleMuted}
          sx={{
            fontSize: "clamp(30px, 3.3vw, 46px)",
            maxWidth: 780,
          }}
        />
      </Box>

      <StaggerContainer
        stagger={0.1}
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          borderTop: `1px solid ${rw.hairline}`,
        }}
      >
        {items.map((item, idx) => (
          <StaggerItem
            key={item.index}
            hoverLift
            sx={{
              display: "flex",
              flexDirection: "column",
              borderTop: idx > 0 ? { xs: `1px solid ${rw.hairline}`, md: "none" } : "none",
              borderLeft: idx > 0 ? { xs: "none", md: `1px solid ${rw.hairline}` } : "none",
              transition: `background-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
              "&:hover": {
                bgcolor: "#FAFDFF",
                boxShadow: `inset 0 2px 0 ${rw.cyan}, 0 12px 28px -16px rgba(31, 209, 249, 0.35)`,
              },
            }}
          >
            <Stack spacing={2.5} sx={{ p: { xs: 3, md: 4 }, flexGrow: 1 }}>
              <DotMatrixGraphic variant={item.graphic} />
              <Stack spacing={1}>
                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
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
                  <Box component="span" aria-hidden sx={{ color: rw.cyanText, fontSize: "0.875rem", lineHeight: 1 }}>
                    ▸
                  </Box>
                </Stack>
                <Typography
                  sx={{
                    fontSize: "0.9375rem",
                    lineHeight: 1.58,
                    color: rw.textSecondary,
                  }}
                >
                  {item.description}
                </Typography>
              </Stack>
            </Stack>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </FramedSection>
  );
}
