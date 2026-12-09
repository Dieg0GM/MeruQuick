"use client";

import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

import { FramedSection } from "@/components/landing/parts/FramedSection";
import { ToggleCta } from "@/components/landing/parts/ToggleCta";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { HERO_DEMO_PHOTO_ALT, HERO_DEMO_PHOTO_SRC, HERO_DEMO_PRODUCT } from "@/lib/landing/heroDemoScript";
import { fontStacks, rw } from "@/styles/theme";

const STEP_DURATION_MS = 3800;

/**
 * Section 4 — Interactive 4-step listing lifecycle accordion paired
 * with a cyan dot-grid canvas showing the live UI card for each step.
 */
export function LifecycleSection() {
  const { messages } = useLocale();
  const reduced = useReducedMotion() ?? false;
  const [activeStep, setActiveStep] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);

  const steps = [
    {
      num: "01",
      title: messages.rollway.lifecycleStep1Title,
      desc: messages.rollway.lifecycleStep1Desc,
    },
    {
      num: "02",
      title: messages.rollway.lifecycleStep2Title,
      desc: messages.rollway.lifecycleStep2Desc,
    },
    {
      num: "03",
      title: messages.rollway.lifecycleStep3Title,
      desc: messages.rollway.lifecycleStep3Desc,
    },
    {
      num: "04",
      title: messages.rollway.lifecycleStep4Title,
      desc: messages.rollway.lifecycleStep4Desc,
    },
  ];

  useEffect(() => {
    if (reduced || !autoAdvance) return;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(id);
  }, [autoAdvance, reduced]);

  return (
    <FramedSection id="lifecycle" theme="light" borderTop>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "0.85fr 1.15fr" },
          gap: { xs: 5, lg: 7 },
          alignItems: "center",
        }}
      >
        {/* Left: Headline + 4-step accordion + CTA */}
        <Stack spacing={4}>
          <WordReveal
            text={messages.rollway.lifecycleTitle}
            sx={{
              fontSize: "clamp(30px, 3.2vw, 44px)",
              color: rw.text,
            }}
          />

          <Stack sx={{ borderTop: `1px solid ${rw.hairline}` }}>
            {steps.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <Box
                  key={step.num}
                  sx={{
                    position: "relative",
                    borderBottom: `1px solid ${rw.hairline}`,
                  }}
                >
                  <ButtonBase
                    onClick={() => {
                      setAutoAdvance(false);
                      setActiveStep(idx);
                    }}
                    sx={{
                      width: "100%",
                      textAlign: "left",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "flex-start",
                      py: 2,
                      px: 0.5,
                    }}
                  >
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", width: "100%" }}>
                      <Typography
                        sx={{
                          fontFamily: fontStacks.mono,
                          fontSize: "0.75rem",
                          letterSpacing: "0.08em",
                          color: isActive ? rw.cyanText : rw.textMuted,
                          fontWeight: 600,
                        }}
                      >
                        {step.num}
                      </Typography>
                      <Typography
                        sx={{
                          fontSize: "1.0625rem",
                          fontWeight: isActive ? 600 : 400,
                          color: isActive ? rw.text : rw.textSecondary,
                        }}
                      >
                        {step.title}
                      </Typography>
                    </Stack>

                    {isActive ? (
                      <Typography
                        sx={{
                          mt: 1,
                          pl: 4,
                          fontSize: "0.9375rem",
                          lineHeight: 1.55,
                          color: rw.textSecondary,
                        }}
                      >
                        {step.desc}
                      </Typography>
                    ) : null}
                  </ButtonBase>

                  {isActive ? (
                    <Box
                      aria-hidden
                      sx={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        bottom: 0,
                        height: "2px",
                        bgcolor: rw.hairline,
                        overflow: "hidden",
                      }}
                    >
                      <motion.div
                        key={`progress-${activeStep}-${autoAdvance}`}
                        style={{
                          width: "100%",
                          height: "100%",
                          backgroundColor: rw.cyan,
                          transformOrigin: "0% 50%",
                        }}
                        initial={{ scaleX: reduced || !autoAdvance ? 1 : 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{
                          duration: reduced || !autoAdvance ? 0 : STEP_DURATION_MS / 1000,
                          ease: "linear",
                        }}
                      />
                    </Box>
                  ) : null}
                </Box>
              );
            })}
          </Stack>

          <Box>
            <ToggleCta variant="ink" href="/generator" size="md">
              {messages.rollway.lifecycleCta}
            </ToggleCta>
          </Box>
        </Stack>

        {/* Right: Cyan dot-grid showcase with hard offset dark frame */}
        <Box
          sx={{
            bgcolor: rw.cyan,
            backgroundImage: rw.dotGridInk,
            backgroundSize: "10px 10px",
            border: `1px solid ${rw.text}`,
            p: { xs: 2.5, sm: 4 },
          }}
        >
          <Box
            sx={{
              bgcolor: rw.paper,
              border: `1px solid ${rw.ink}`,
              boxShadow: `6px 6px 0 ${rw.ink}`,
              p: { xs: 2.5, sm: 3 },
              minHeight: 340,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                pb: 1.5,
                borderBottom: `1px solid ${rw.hairline}`,
              }}
            >
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.08em",
                  color: rw.cyanText,
                }}
              >
                {`STEP ${steps[activeStep]?.num} · WORKSPACE`}
              </Typography>
              <Box
                sx={{
                  px: 1,
                  py: 0.25,
                  bgcolor: rw.ink,
                  color: rw.cyan,
                  fontFamily: fontStacks.mono,
                  fontSize: "0.625rem",
                  letterSpacing: "0.08em",
                }}
              >
                MERCARI PROFILE
              </Box>
            </Stack>

            <Box sx={{ py: 2.5, flexGrow: 1 }}>
              {activeStep === 0 ? (
                <Stack spacing={2}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "84px 1fr",
                      gap: 2,
                      p: 1.5,
                      border: `1px dashed ${rw.hairlineStrong}`,
                      bgcolor: rw.canvas,
                      alignItems: "center",
                    }}
                  >
                    <Box sx={{ position: "relative", width: 84, height: 84, border: `1px solid ${rw.hairline}` }}>
                      <Image
                        src={HERO_DEMO_PHOTO_SRC}
                        alt={HERO_DEMO_PHOTO_ALT}
                        fill
                        sizes="84px"
                        style={{ objectFit: "cover" }}
                      />
                    </Box>
                    <Stack spacing={0.5}>
                      <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.cyanText }}>
                        01 · COVER · WEBP 1600PX
                      </Typography>
                      <Typography sx={{ fontSize: "0.9375rem", fontWeight: 500, color: rw.text }}>
                        iphone_15_pro.webp
                      </Typography>
                      <Typography sx={{ fontSize: "0.8125rem", color: rw.textSecondary }}>
                        142 KB · compressed client-side
                      </Typography>
                    </Stack>
                  </Box>
                </Stack>
              ) : null}

              {activeStep === 1 ? (
                <Stack spacing={1.5}>
                  {HERO_DEMO_PRODUCT.detections.map((tag, idx) => (
                    <Stack
                      key={tag}
                      direction="row"
                      sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                        px: 1.5,
                        py: 1,
                        border: `1px solid ${rw.hairline}`,
                        bgcolor: idx === 0 ? "#ECFBFF" : rw.paper,
                      }}
                    >
                      <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.textMuted }}>
                        {idx === 0 ? "BRAND" : idx === 1 ? "MODEL" : "CAPACITY"}
                      </Typography>
                      <Typography sx={{ fontSize: "0.9375rem", fontWeight: 500, color: rw.text }}>
                        {tag}
                      </Typography>
                    </Stack>
                  ))}
                </Stack>
              ) : null}

              {activeStep === 2 ? (
                <Stack spacing={1.5}>
                  <Stack direction="row" spacing={1}>
                    {["Standard", "Professional", "Friendly"].map((tone, i) => (
                      <Box
                        key={tone}
                        sx={{
                          flex: 1,
                          py: 1,
                          textAlign: "center",
                          border: `1px solid ${i === 1 ? rw.ink : rw.hairline}`,
                          bgcolor: i === 1 ? rw.ink : rw.paper,
                          color: i === 1 ? rw.cyan : rw.textSecondary,
                          fontFamily: fontStacks.mono,
                          fontSize: "0.6875rem",
                          textTransform: "uppercase",
                        }}
                      >
                        {tone}
                      </Box>
                    ))}
                  </Stack>
                  <Box sx={{ p: 1.5, border: `1px solid ${rw.hairline}`, bgcolor: rw.canvas }}>
                    <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.cyanText, mb: 0.5 }}>
                      TEMPLATE · SMARTPHONE
                    </Typography>
                    <Typography sx={{ fontSize: "0.875rem", color: rw.text }}>
                      SIMフリー / 動作確認済み / バッテリー最大容量
                    </Typography>
                  </Box>
                </Stack>
              ) : null}

              {activeStep === 3 ? (
                <Stack spacing={1.5}>
                  <Box sx={{ p: 1.5, border: `1px solid ${rw.ink}`, bgcolor: "#060A14", color: "#FFFFFF" }}>
                    <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.cyan, mb: 0.5 }}>
                      TITLE · 29 / 40 CHARS
                    </Typography>
                    <Typography sx={{ fontSize: "0.9375rem", fontWeight: 500 }}>
                      {HERO_DEMO_PRODUCT.title}
                    </Typography>
                  </Box>
                  <Box sx={{ p: 1.5, border: `1px solid ${rw.hairline}` }}>
                    <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.textMuted, mb: 0.5 }}>
                      DESCRIPTION · MERCARI
                    </Typography>
                    <Typography sx={{ fontSize: "0.8125rem", color: rw.textSecondary, lineHeight: 1.55 }}>
                      {HERO_DEMO_PRODUCT.description}
                    </Typography>
                  </Box>
                </Stack>
              ) : null}
            </Box>

            <Stack
              direction="row"
              sx={{
                justifyContent: "space-between",
                alignItems: "center",
                pt: 1.5,
                borderTop: `1px solid ${rw.hairline}`,
              }}
            >
              <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.textMuted }}>
                SESSIONSTORAGE · AUTOSAVED
              </Typography>
              <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.cyanText }}>
                {HERO_DEMO_PRODUCT.price}
              </Typography>
            </Stack>
          </Box>
        </Box>
      </Box>
    </FramedSection>
  );
}
