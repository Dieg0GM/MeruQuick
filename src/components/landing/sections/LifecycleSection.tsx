"use client";

import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import PriorityHighRoundedIcon from "@mui/icons-material/PriorityHighRounded";
import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

import { FramedSection } from "@/components/landing/parts/FramedSection";
import { ParallaxBox, ScrollReveal } from "@/components/landing/parts/MotionPrimitives";
import { ToggleCta } from "@/components/landing/parts/ToggleCta";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { HERO_DEMO_PRODUCT } from "@/lib/landing/heroDemoScript";
import { fontStacks, rw } from "@/styles/theme";

const STEP_DURATION_MS = 3800;

/**
 * Section 4 — Interactive 4-step listing lifecycle matching Rollway Sec 4:
 * flush edge-to-edge #1FD1F9 right panel with dotted grid + floating
 * sharp white UI mockup card with hard dark offset frame.
 */
export function LifecycleSection() {
  const { messages } = useLocale();
  const reduced = useReducedMotion() ?? false;
  const [activeStep, setActiveStep] = useState(1);
  const [autoAdvance, setAutoAdvance] = useState(true);

  const steps = [
    { num: "01", title: messages.rollway.lifecycleStep1Title, desc: messages.rollway.lifecycleStep1Desc },
    { num: "02", title: messages.rollway.lifecycleStep2Title, desc: messages.rollway.lifecycleStep2Desc },
    { num: "03", title: messages.rollway.lifecycleStep3Title, desc: messages.rollway.lifecycleStep3Desc },
    { num: "04", title: messages.rollway.lifecycleStep4Title, desc: messages.rollway.lifecycleStep4Desc },
  ];

  useEffect(() => {
    if (reduced || !autoAdvance) return;
    const id = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, STEP_DURATION_MS);
    return () => window.clearInterval(id);
  }, [autoAdvance, reduced]);

  return (
    <FramedSection id="lifecycle" theme="light" borderTop noPadding>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "0.88fr 1.12fr" },
        }}
      >
        {/* Left: Headline + 4-step accordion + CTA */}
        <Stack
          spacing={4}
          sx={{
            p: { xs: 3, sm: 6 },
            py: { xs: 6, md: 9 },
            justifyContent: "center",
          }}
        >
          <WordReveal
            text={messages.rollway.lifecycleTitle}
            sx={{
              fontSize: "clamp(30px, 3.2vw, 44px)",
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
                          fontWeight: isActive ? 500 : 400,
                          color: isActive ? rw.text : rw.textMuted,
                        }}
                      >
                        {step.title}
                      </Typography>
                    </Stack>

                    <AnimatePresence initial={false}>
                      {isActive ? (
                        <motion.div
                          key={`desc-${step.num}`}
                          initial={reduced ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={reduced ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: rw.ease }}
                          style={{ overflow: "hidden", width: "100%" }}
                        >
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
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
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

        {/* Right: Flush edge-to-edge #1FD1F9 dotted canvas + sharp offset white card */}
        <Box
          sx={{
            bgcolor: rw.cyan,
            backgroundImage: rw.dotGridInk,
            backgroundSize: "10px 10px",
            borderTop: { xs: `1px solid ${rw.hairline}`, lg: "none" },
            borderLeft: { xs: "none", lg: `1px solid ${rw.hairline}` },
            p: { xs: 3, sm: 5, md: 6 },
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            minHeight: { xs: 360, md: 500 },
          }}
        >
          <ParallaxBox offset={20} sx={{ width: "100%", maxWidth: 480 }}>
            <ScrollReveal sx={{ width: "100%" }}>
            <Box
              sx={{
                width: "100%",
                bgcolor: rw.paper,
                border: `1px solid ${rw.ink}`,
                boxShadow: `8px 8px 0 ${rw.ink}`,
                p: { xs: 2.5, sm: 3.5 },
              }}
            >
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.08em",
                  color: rw.textMuted,
                  mb: 2,
                }}
              >
                {`WORKSPACE · STEP ${steps[activeStep]?.num}`}
              </Typography>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeStep}
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: rw.ease }}
                >

            {activeStep === 0 ? (
              <Stack spacing={1.25}>
                {[
                  { src: "/showcase/iphone-pro.webp", name: "iphone-15-pro.webp", size: "142 KB" },
                  { src: "/showcase/camera-sony.webp", name: "camera-body.webp", size: "118 KB" },
                  { src: "/showcase/watch-chrono.webp", name: "dial-detail.webp", size: "96 KB" },
                ].map((f) => (
                  <Stack
                    key={f.name}
                    direction="row"
                    sx={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      p: 1,
                      border: `1px solid ${rw.hairline}`,
                    }}
                  >
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                      <Box sx={{ position: "relative", width: 44, height: 36, overflow: "hidden", border: `1px solid ${rw.hairline}` }}>
                        <Image src={f.src} alt={f.name} fill loading="eager" unoptimized sizes="44px" style={{ objectFit: "cover" }} />
                      </Box>
                      <Stack>
                        <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: rw.text }}>{f.name}</Typography>
                        <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.textMuted }}>{`${f.size} · WEBP 1600PX`}</Typography>
                      </Stack>
                    </Stack>
                    <CyanCheckBadge />
                  </Stack>
                ))}
              </Stack>
            ) : null}

            {activeStep === 1 ? (
              <Stack spacing={1.25}>
                {[
                  { field: "Brand", op: "is", val: "Apple", ok: true },
                  { field: "Model", op: "is one of", val: "iPhone 15 Pro, 128GB", ok: true },
                  { field: "Condition", op: "is", val: "目立った傷や汚れなし", ok: true },
                  { field: "Check", op: "missing", val: "Battery health screenshot", ok: false },
                ].map((rule) => (
                  <Stack
                    key={rule.field}
                    direction="row"
                    sx={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: 1.5,
                      py: 1.125,
                      border: `1px solid ${rw.hairline}`,
                    }}
                  >
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap", gap: 0.5 }}>
                      <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: rw.text }}>
                        {rule.field}
                      </Typography>
                      <Typography sx={{ fontSize: "0.8125rem", color: rw.textMuted }}>
                        {rule.op}
                      </Typography>
                      <Box
                        sx={{
                          px: 1,
                          py: 0.25,
                          bgcolor: rule.ok ? rw.ice : "#FEF3C7",
                          color: rw.ink,
                          fontSize: "0.8125rem",
                          fontWeight: 500,
                        }}
                      >
                        {rule.val}
                      </Box>
                    </Stack>
                    <CyanCheckBadge warn={!rule.ok} />
                  </Stack>
                ))}
              </Stack>
            ) : null}

            {activeStep === 2 ? (
              <Stack spacing={1.25}>
                {[
                  { label: "Tone", val: "Professional (丁寧・信頼感)", ok: true },
                  { label: "Profile", val: "Mercari (40 / 1000 / 10)", ok: true },
                  { label: "Template", val: "SIMフリー / バッテリー状態", ok: true },
                ].map((row) => (
                  <Stack
                    key={row.label}
                    direction="row"
                    sx={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: 1.5,
                      py: 1.25,
                      border: `1px solid ${rw.hairline}`,
                    }}
                  >
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: rw.text }}>
                        {row.label}
                      </Typography>
                      <Box sx={{ px: 1, py: 0.25, bgcolor: rw.ice, fontSize: "0.8125rem", color: rw.ink }}>
                        {row.val}
                      </Box>
                    </Stack>
                    <CyanCheckBadge />
                  </Stack>
                ))}
              </Stack>
            ) : null}

            {activeStep === 3 ? (
              <Stack spacing={1.5}>
                <Box sx={{ p: 1.5, bgcolor: rw.ink, color: "#FFFFFF" }}>
                  <Stack direction="row" sx={{ justifyContent: "space-between", mb: 0.5 }}>
                    <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.cyan }}>
                      TITLE · 29 / 40
                    </Typography>
                    <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.mint }}>
                      LIMIT SAFE
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: "0.9375rem", fontWeight: 500 }}>
                    {HERO_DEMO_PRODUCT.title}
                  </Typography>
                </Box>
                <Box sx={{ p: 1.5, border: `1px solid ${rw.hairline}` }}>
                  <Typography sx={{ fontSize: "0.8125rem", color: rw.textSecondary, lineHeight: 1.55 }}>
                    {HERO_DEMO_PRODUCT.description}
                  </Typography>
                </Box>
                <Box
                  sx={{
                    py: 1,
                    textAlign: "center",
                    bgcolor: rw.cyan,
                    color: rw.ink,
                    fontFamily: fontStacks.mono,
                    fontSize: "0.6875rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                  }}
                >
                  COPIED TO CLIPBOARD ✓
                </Box>
              </Stack>
            ) : null}
                </motion.div>
              </AnimatePresence>
              </Box>
            </ScrollReveal>
          </ParallaxBox>
        </Box>
      </Box>
    </FramedSection>
  );
}

function CyanCheckBadge({ warn = false }: { warn?: boolean }) {
  return (
    <Box
      aria-hidden
      sx={{
        width: 22,
        height: 22,
        bgcolor: warn ? "#F59E0B" : rw.cyan,
        color: rw.ink,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      {warn ? <PriorityHighRoundedIcon sx={{ fontSize: 14 }} /> : <CheckRoundedIcon sx={{ fontSize: 15 }} />}
    </Box>
  );
}
