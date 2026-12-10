"use client";

import { Box, Stack, Typography } from "@mui/material";

import { DotMatrixGraphic } from "@/components/landing/parts/DotMatrixGraphic";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import {
  LiveStatusDot,
  ParallaxBox,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/landing/parts/MotionPrimitives";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 3 — Dark AI Check / Guard section matching Rollway Sec 3.
 */
export function AiGuardSection() {
  const { messages } = useLocale();

  const steps = [
    { num: "01", title: messages.rollway.guardStep1Title, desc: messages.rollway.guardStep1Desc },
    { num: "02", title: messages.rollway.guardStep2Title, desc: messages.rollway.guardStep2Desc },
    { num: "03", title: messages.rollway.guardStep3Title, desc: messages.rollway.guardStep3Desc },
  ];

  return (
    <FramedSection id="ai-check" theme="dark" borderTop borderBottom noPadding>
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage: rw.dotGridCyan,
          backgroundSize: "8px 8px",
          maskImage: "radial-gradient(70% 80% at 85% 28%, #000 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      <Box sx={{ position: "relative", zIndex: 1 }}>
        <Box
          sx={{
            px: { xs: 2.5, sm: 6 },
            py: { xs: 8, md: 10 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "0.9fr 1.1fr" },
            gap: { xs: 5, lg: 7 },
            alignItems: "center",
          }}
        >
          <Stack spacing={3}>
            <Box
              sx={{
                alignSelf: "flex-start",
                px: 1.5,
                py: 0.625,
                bgcolor: rw.cyan,
                color: rw.ink,
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {messages.rollway.guardPill}
            </Box>

            <WordReveal
              tone="dark"
              text={messages.rollway.guardTitleLead}
              mutedText={messages.rollway.guardTitleMuted}
              sx={{
                fontSize: "clamp(32px, 3.6vw, 50px)",
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
              }}
            />

            <Typography
              sx={{
                fontSize: "1rem",
                lineHeight: 1.6,
                color: rw.onDarkSecondary,
              }}
            >
              {messages.rollway.guardSubtitle}
            </Typography>
          </Stack>

          {/* Right telemetry console with subtle scroll parallax */}
          <ParallaxBox offset={18}>
            <ScrollReveal delay={0.08}>
              <Stack
                spacing={2}
                sx={{
                  p: { xs: 2, sm: 2.5 },
                  bgcolor: "#090E1C",
                  border: `1px solid ${rw.hairlineDark}`,
                  transition: `border-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
                  "&:hover": {
                    borderColor: rw.cyan,
                    boxShadow: "0 0 42px -12px rgba(31, 209, 249, 0.34)",
                  },
                }}
              >
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 1,
              }}
            >
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.06em",
                  color: rw.onDarkSecondary,
                }}
              >
                {messages.rollway.guardCardHeader}
              </Typography>
              <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                <LiveStatusDot color={rw.cyan} size={6} />
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.625rem",
                    letterSpacing: "0.08em",
                    color: rw.cyan,
                    textTransform: "uppercase",
                  }}
                >
                  {messages.rollway.guardCardStatus}
                </Typography>
              </Stack>
            </Stack>

            <DotMatrixGraphic variant="chart" />

            <Box
              sx={{
                p: 2,
                bgcolor: "#050914",
                border: "1px solid rgba(31, 209, 249, 0.3)",
                borderLeftWidth: 3,
                borderLeftColor: rw.cyan,
              }}
            >
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{ alignItems: { sm: "center" }, justifyContent: "space-between", mb: 1 }}
              >
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.6875rem",
                    letterSpacing: "0.1em",
                    color: rw.cyan,
                  }}
                >
                  {messages.rollway.guardNoteEyebrow}
                </Typography>
                <Stack direction="row" spacing={1}>
                  {["✓ TERMS: 0", "✓ 38/40", "! ADD PHOTO"].map((pill, idx) => (
                    <Box
                      key={pill}
                      sx={{
                        px: 0.75,
                        py: 0.25,
                        bgcolor: idx === 2 ? "rgba(255, 184, 105, 0.14)" : "rgba(31, 209, 249, 0.12)",
                        color: idx === 2 ? "#FFB869" : rw.cyan,
                        fontFamily: fontStacks.mono,
                        fontSize: "0.5625rem",
                      }}
                    >
                      {pill}
                    </Box>
                  ))}
                </Stack>
              </Stack>
              <Typography
                sx={{
                  fontSize: "0.875rem",
                  lineHeight: 1.55,
                  color: "rgba(255, 255, 255, 0.84)",
                }}
              >
                {messages.rollway.guardNoteBody}
              </Typography>
            </Box>
              </Stack>
            </ScrollReveal>
          </ParallaxBox>
        </Box>

        {/* Bottom 3-column hairline-divided steps */}
        <StaggerContainer
          stagger={0.09}
          sx={{
            borderTop: `1px solid ${rw.hairlineDark}`,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
          }}
        >
          {steps.map((step, idx) => (
            <StaggerItem
              key={step.num}
              hoverLift
              sx={{
                borderTop: idx > 0 ? { xs: `1px solid ${rw.hairlineDark}`, md: "none" } : "none",
                borderLeft: idx > 0 ? { xs: "none", md: `1px solid ${rw.hairlineDark}` } : "none",
                transition: `background-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
                "&:hover": {
                  bgcolor: "rgba(31, 209, 249, 0.04)",
                  boxShadow: `inset 0 2px 0 ${rw.cyan}`,
                },
              }}
            >
              <Stack spacing={1} sx={{ p: { xs: 3, sm: 4 } }}>
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.75rem",
                    letterSpacing: "0.1em",
                    color: rw.cyan,
                  }}
                >
                  {step.num}
                </Typography>
                <Typography
                  component="h3"
                  sx={{
                    fontSize: "1.0625rem",
                    fontWeight: 500,
                    color: "#FFFFFF",
                  }}
                >
                  {step.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "0.9375rem",
                    lineHeight: 1.55,
                    color: rw.onDarkSecondary,
                  }}
                >
                  {step.desc}
                </Typography>
              </Stack>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </Box>
    </FramedSection>
  );
}
