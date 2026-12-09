"use client";

import { Box, Stack, Typography } from "@mui/material";

import { DotMatrixGraphic } from "@/components/landing/parts/DotMatrixGraphic";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 3 — Dark AI Check / Guard section. Shows how MeruQuick refuses
 * to hallucinate brands and flags missing info / recommended photos.
 */
export function AiGuardSection() {
  const { messages } = useLocale();

  const steps = [
    { num: "01", title: messages.rollway.guardStep1Title, desc: messages.rollway.guardStep1Desc },
    { num: "02", title: messages.rollway.guardStep2Title, desc: messages.rollway.guardStep2Desc },
    { num: "03", title: messages.rollway.guardStep3Title, desc: messages.rollway.guardStep3Desc },
  ];

  return (
    <FramedSection id="ai-check" theme="dark" borderTop borderBottom>
      {/* Radial cyan dot-matrix backdrop masked toward top-right */}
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
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "0.9fr 1.1fr" },
            gap: { xs: 5, lg: 7 },
            alignItems: "center",
          }}
        >
          {/* Left: Pill + large headline + subtitle */}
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
                fontWeight: 500,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              {messages.rollway.guardPill}
            </Box>

            <WordReveal
              text={messages.rollway.guardTitle}
              sx={{
                fontSize: "clamp(32px, 3.6vw, 50px)",
                lineHeight: 1.06,
                letterSpacing: "-0.03em",
                color: "#FFFFFF",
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

          {/* Right: Diagnostic chart + AI Check Note card */}
          <Stack
            spacing={2}
            sx={{
              p: { xs: 2.5, sm: 3 },
              bgcolor: "#0B111F",
              border: `1px solid ${rw.hairlineDark}`,
            }}
          >
            <Stack
              direction="row"
              spacing={1}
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
                  letterSpacing: "0.08em",
                  color: rw.onDarkSecondary,
                }}
              >
                {messages.rollway.guardCardHeader}
              </Typography>
              <Box
                sx={{
                  px: 1,
                  py: 0.375,
                  bgcolor: "rgba(255, 184, 105, 0.14)",
                  border: "1px solid rgba(255, 184, 105, 0.4)",
                  color: "#FFB869",
                  fontFamily: fontStacks.mono,
                  fontSize: "0.625rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                }}
              >
                {messages.rollway.guardCardStatus}
              </Box>
            </Stack>

            <DotMatrixGraphic variant="chart" />

            <Box
              sx={{
                p: 2,
                bgcolor: "#060A14",
                border: `1px solid rgba(31, 209, 249, 0.32)`,
                borderLeftWidth: 3,
                borderLeftColor: rw.cyan,
              }}
            >
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.1em",
                  color: rw.cyan,
                  mb: 0.5,
                }}
              >
                {messages.rollway.guardNoteEyebrow}
              </Typography>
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
        </Box>

        {/* Bottom 3-column numbered steps */}
        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            pt: { xs: 4, md: 5 },
            borderTop: `1px solid ${rw.hairlineDark}`,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            gap: { xs: 3.5, md: 5 },
          }}
        >
          {steps.map((step) => (
            <Stack key={step.num} spacing={1}>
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
          ))}
        </Box>
      </Box>
    </FramedSection>
  );
}
