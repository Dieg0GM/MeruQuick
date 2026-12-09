"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { Box, Stack, Typography } from "@mui/material";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import NextLink from "next/link";
import { useEffect, useState } from "react";

import { AsciiField } from "@/components/landing/parts/AsciiField";
import { ScrambleText } from "@/components/landing/parts/ScrambleText";
import { ToggleCta } from "@/components/landing/parts/ToggleCta";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

const CYCLE_MS = 2800;

const DETECTED_ROWS = [
  { key: "BRAND", value: "SONY", pct: 99 },
  { key: "MODEL", value: "ILCE-7CM2 (α7C II)", pct: 98 },
  { key: "CONDITION", value: "目立った傷や汚れなし", pct: 94 },
  { key: "EST. PRICE", value: "¥218,000", pct: 92 },
] as const;

/**
 * Hero v3 — Rollway-inspired full-bleed dark ASCII hero paired with a
 * realistic MeruQuick AI Listing Studio workspace mockup.
 */
export function HeroSectionV3() {
  const { messages } = useLocale();
  const reduced = useReducedMotion() ?? false;
  const [cycleIndex, setCycleIndex] = useState(0);

  const cycles = [
    { eyebrow: messages.rollway.cycle1Eyebrow, text: messages.rollway.cycle1Text },
    { eyebrow: messages.rollway.cycle2Eyebrow, text: messages.rollway.cycle2Text },
    { eyebrow: messages.rollway.cycle3Eyebrow, text: messages.rollway.cycle3Text },
    { eyebrow: messages.rollway.cycle4Eyebrow, text: messages.rollway.cycle4Text },
  ];

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % cycles.length);
    }, CYCLE_MS);
    return () => window.clearInterval(id);
  }, [cycles.length, reduced]);

  const active = cycles[reduced ? 0 : cycleIndex] ?? cycles[0]!;

  const stripItems = [
    messages.rollway.heroStripItem1,
    messages.rollway.heroStripItem2,
    messages.rollway.heroStripItem3,
    messages.rollway.heroStripItem4,
    messages.rollway.heroStripItem5,
    messages.rollway.heroStripItem6,
  ];

  return (
    <Box
      component="section"
      aria-labelledby="landing-hero-title"
      sx={{
        position: "relative",
        width: "100%",
        minHeight: { xs: "92svh", lg: 820 },
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        bgcolor: rw.ink,
        color: rw.onDark,
        pt: "76px",
        overflow: "hidden",
      }}
    >
      <AsciiField />

      {/* Soft dark vignette behind left headline so text stays crisp over the portal */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(52% 62% at 22% 54%, rgba(6, 10, 20, 0.72) 0%, rgba(6, 10, 20, 0) 100%)",
          pointerEvents: "none",
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: rw.frameMax,
          mx: "auto",
          borderInline: { xs: "none", md: `1px solid ${rw.hairlineDark}` },
          px: { xs: 2.5, sm: 6 },
          pt: { xs: 4, md: 7 },
          pb: { xs: 4, md: 5 },
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: { xs: 5, md: 6 },
        }}
      >
        {/* Main 2-column hero split */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1.02fr 0.98fr" },
            gap: { xs: 5, lg: 5 },
            alignItems: "center",
            my: "auto",
          }}
        >
          {/* Left: 3-line display H1 + subcopy + CTAs */}
          <Stack spacing={3.5}>
            <Typography
              id="landing-hero-title"
              component="h1"
              sx={{
                fontFamily: fontStacks.sans,
                fontSize: "clamp(34px, 4.1vw, 58px)",
                fontWeight: 400,
                lineHeight: 1.07,
                letterSpacing: "-0.035em",
                color: "#FFFFFF",
              }}
            >
              <Box component="span" sx={{ display: "block" }}>
                {messages.rollway.heroLine1}
              </Box>

              {/* Cycling cyan-outlined block */}
              <Box
                component="span"
                sx={{
                  display: "inline-flex",
                  flexDirection: "column",
                  my: { xs: 1, md: 1.25 },
                  maxWidth: "100%",
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.6875rem",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: rw.cyan,
                    mb: 0.5,
                  }}
                >
                  {active.eyebrow}
                </Typography>
                <Box
                  component="span"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    border: `1px solid ${rw.cyan}`,
                    borderLeftWidth: 4,
                    bgcolor: "rgba(31, 209, 249, 0.08)",
                    boxShadow: "0 0 28px rgba(31, 209, 249, 0.14)",
                    px: { xs: 1.5, md: 2 },
                    py: { xs: 0.5, md: 0.75 },
                    overflow: "hidden",
                    minHeight: { xs: 50, md: 70 },
                  }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={active.eyebrow}
                      style={{
                        display: "inline-block",
                        color: "#FFFFFF",
                        whiteSpace: "nowrap",
                      }}
                      initial={reduced ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: -12 }}
                      transition={{ duration: 0.26, ease: rw.ease }}
                    >
                      {active.text}
                    </motion.span>
                  </AnimatePresence>
                </Box>
              </Box>

              <Box
                component="span"
                sx={{
                  display: "block",
                  color: "rgba(255, 255, 255, 0.54)",
                }}
              >
                {messages.rollway.heroLine3}
              </Box>
            </Typography>

            <Typography
              sx={{
                fontSize: { xs: "0.9375rem", md: "1.0625rem" },
                lineHeight: 1.6,
                color: rw.onDarkSecondary,
                whiteSpace: "pre-line",
                maxWidth: 500,
              }}
            >
              {messages.landing.heroSubtitle}
            </Typography>

            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={{ xs: 2, sm: 3 }}
              sx={{ alignItems: { xs: "stretch", sm: "center" } }}
            >
              <ToggleCta
                href="/generator"
                size="lg"
                sx={{ width: { xs: "100%", sm: "auto" } }}
              >
                {messages.landing.heroCtaPrimary}
              </ToggleCta>

              <Box
                component="a"
                href="#lifecycle"
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  py: 0.75,
                  fontFamily: fontStacks.mono,
                  fontSize: "0.75rem",
                  color: "#FFFFFF !important",
                  borderBottom: `1px dashed ${rw.cyan}`,
                  alignSelf: { xs: "center", sm: "auto" },
                  "&:hover": { color: `${rw.cyan} !important` },
                }}
              >
                <ScrambleText text={messages.rollway.heroCtaSecondary} />
              </Box>
            </Stack>
          </Stack>

          {/* Right: Realistic MeruQuick AI Studio Mockup */}
          <Box
            component={NextLink}
            href="/generator"
            aria-label="Open MeruQuick AI Listing Studio"
            sx={{
              display: "block",
              textDecoration: "none",
              bgcolor: "#0A101D",
              border: "1px solid rgba(31, 209, 249, 0.34)",
              boxShadow:
                "0 28px 80px rgba(0, 0, 0, 0.72), 0 0 64px -16px rgba(31, 209, 249, 0.24)",
              p: { xs: 2, sm: 2.5 },
              color: "#FFFFFF !important",
              transition: `border-color 200ms ${rw.easeCss}`,
              "&:hover": {
                borderColor: rw.cyan,
              },
            }}
          >
            {/* Studio window header */}
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                pb: 1.5,
                mb: 2,
                borderBottom: "1px solid rgba(255, 255, 255, 0.10)",
              }}
            >
              <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
                <Box sx={{ width: 6, height: 6, bgcolor: rw.cyan }} />
                <Box sx={{ width: 6, height: 6, bgcolor: "rgba(255,255,255,0.28)" }} />
                <Box sx={{ width: 6, height: 6, bgcolor: "rgba(255,255,255,0.12)" }} />
                <Typography
                  sx={{
                    pl: 1,
                    fontFamily: fontStacks.mono,
                    fontSize: "0.625rem",
                    letterSpacing: "0.08em",
                    color: "rgba(255,255,255,0.72)",
                    whiteSpace: "nowrap",
                  }}
                >
                  MERUQUICK STUDIO
                  <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
                    {" "}· MERCARI
                  </Box>
                </Typography>
              </Stack>

              <Stack
                direction="row"
                spacing={0.75}
                sx={{
                  alignItems: "center",
                  px: 1,
                  py: 0.375,
                  bgcolor: "rgba(31, 209, 249, 0.12)",
                  border: "1px solid rgba(31, 209, 249, 0.35)",
                  flexShrink: 0,
                  whiteSpace: "nowrap",
                }}
              >
                <AutoAwesomeRoundedIcon sx={{ fontSize: 12, color: rw.cyan }} />
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.625rem",
                    letterSpacing: "0.08em",
                    color: rw.cyan,
                    whiteSpace: "nowrap",
                  }}
                >
                  AI READY · 0.8s
                </Typography>
              </Stack>
            </Stack>

            {/* Top Split: Studio Photo + Detected Attributes */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "152px 1fr" },
                gap: 2,
                mb: 2,
              }}
            >
              {/* Scanned photo container */}
              <Box
                sx={{
                  position: "relative",
                  height: { xs: 164, sm: 132 },
                  border: "1px solid rgba(31, 209, 249, 0.38)",
                  overflow: "hidden",
                  bgcolor: "#050914",
                }}
              >
                <Image
                  src="/showcase/camera-sony.webp"
                  alt="Sony α7C II Mirrorless Camera"
                  fill
                  priority
                  loading="eager"
                  unoptimized
                  sizes="(max-width: 600px) 100vw, 160px"
                  style={{ objectFit: "cover" }}
                />
                {/* Cyan scan line */}
                {!reduced ? (
                  <Box
                    aria-hidden
                    sx={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      height: "2px",
                      bgcolor: rw.cyan,
                      boxShadow: `0 0 14px 2px ${rw.cyan}`,
                      animation: "mq-scan 2.8s ease-in-out infinite",
                    }}
                  />
                ) : null}
                {/* Viewfinder corner brackets */}
                <Box
                  aria-hidden
                  sx={{
                    position: "absolute",
                    top: 6,
                    left: 6,
                    width: 10,
                    height: 10,
                    borderTop: `2px solid ${rw.cyan}`,
                    borderLeft: `2px solid ${rw.cyan}`,
                  }}
                />
                <Box
                  aria-hidden
                  sx={{
                    position: "absolute",
                    bottom: 6,
                    right: 6,
                    width: 10,
                    height: 10,
                    borderBottom: `2px solid ${rw.cyan}`,
                    borderRight: `2px solid ${rw.cyan}`,
                  }}
                />
                <Box
                  sx={{
                    position: "absolute",
                    left: 6,
                    bottom: 6,
                    px: 0.75,
                    py: 0.25,
                    bgcolor: "rgba(6, 10, 20, 0.88)",
                    border: "1px solid rgba(31, 209, 249, 0.4)",
                    fontFamily: fontStacks.mono,
                    fontSize: "0.5625rem",
                    color: rw.cyan,
                  }}
                >
                  α7C II · 98%
                </Box>
              </Box>

              {/* Detected attribute matrix */}
              <Stack spacing={0.75} sx={{ justifyContent: "space-between" }}>
                {DETECTED_ROWS.map((row) => (
                  <Stack
                    key={row.key}
                    direction="row"
                    sx={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: 1.25,
                      py: 0.55,
                      bgcolor: "rgba(255, 255, 255, 0.03)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: fontStacks.mono,
                        fontSize: "0.5625rem",
                        letterSpacing: "0.08em",
                        color: rw.onDarkMuted,
                      }}
                    >
                      {row.key}
                    </Typography>
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <Typography
                        sx={{
                          fontSize: "0.75rem",
                          fontWeight: 500,
                          color: row.key === "EST. PRICE" ? rw.cyan : "#FFFFFF",
                        }}
                      >
                        {row.value}
                      </Typography>
                      <Box
                        sx={{
                          width: 24,
                          height: 4,
                          bgcolor: "rgba(255,255,255,0.12)",
                          display: { xs: "none", sm: "block" },
                        }}
                      >
                        <Box sx={{ width: `${row.pct}%`, height: "100%", bgcolor: rw.cyan }} />
                      </Box>
                    </Stack>
                  </Stack>
                ))}
              </Stack>
            </Box>

            {/* Generated Title Output */}
            <Box
              sx={{
                p: 1.5,
                mb: 1.5,
                bgcolor: "#060A14",
                border: "1px solid rgba(255, 255, 255, 0.12)",
              }}
            >
              <Stack
                direction="row"
                sx={{ alignItems: "center", justifyContent: "space-between", mb: 0.75 }}
              >
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.625rem",
                    letterSpacing: "0.08em",
                    color: rw.onDarkMuted,
                  }}
                >
                  TITLE · MERCARI LIMIT
                </Typography>
                <Box
                  sx={{
                    px: 0.875,
                    py: 0.25,
                    bgcolor: rw.cyan,
                    color: rw.ink,
                    fontFamily: fontStacks.mono,
                    fontSize: "0.625rem",
                    fontWeight: 700,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  39 / 40 CHARS
                </Box>
              </Stack>
              <Typography sx={{ fontSize: "0.9375rem", fontWeight: 500, color: "#FFFFFF" }}>
                【美品】SONY α7C II ボディ シルバー 付属品完備 防湿庫保管
              </Typography>
            </Box>

            {/* Generated Description Output */}
            <Box
              sx={{
                p: 1.5,
                mb: 1.5,
                bgcolor: "#060A14",
                border: "1px solid rgba(255, 255, 255, 0.12)",
              }}
            >
              <Stack
                direction="row"
                sx={{ alignItems: "center", justifyContent: "space-between", mb: 0.75 }}
              >
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.625rem",
                    letterSpacing: "0.08em",
                    color: rw.onDarkMuted,
                  }}
                >
                  DESCRIPTION · AUTO-STRUCTURED
                </Typography>
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.625rem",
                    color: rw.cyan,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  312 / 1000
                </Typography>
              </Stack>
              <Stack spacing={0.375} sx={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.78)", lineHeight: 1.5 }}>
                <Box>・動作確認済み。防湿庫保管で外観に目立つ傷のない美品です</Box>
                <Box>・付属品：元箱、純正バッテリー NP-FZ100、ボディキャップ、説明書</Box>
                <Box>・24時間以内にらくらくメルカリ便にて丁寧に梱包し発送します</Box>
              </Stack>
            </Box>

            {/* Bottom keywords + SaaS toolbar */}
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1.5}
              sx={{
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
                pt: 0.5,
              }}
            >
              <Stack direction="row" spacing={0.75} sx={{ flexWrap: "wrap", gap: 0.5 }}>
                {["#SONY", "#α7CII", "#ミラーレス", "#美品"].map((tag) => (
                  <Box
                    key={tag}
                    sx={{
                      px: 0.75,
                      py: 0.25,
                      border: "1px solid rgba(31, 209, 249, 0.28)",
                      bgcolor: "rgba(31, 209, 249, 0.06)",
                      fontFamily: fontStacks.mono,
                      fontSize: "0.625rem",
                      color: rw.cyan,
                    }}
                  >
                    {tag}
                  </Box>
                ))}
              </Stack>

              <Stack direction="row" spacing={0.75} sx={{ flexShrink: 0 }}>
                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{
                    alignItems: "center",
                    px: 1,
                    py: 0.5,
                    border: "1px solid rgba(255,255,255,0.16)",
                    fontFamily: fontStacks.mono,
                    fontSize: "0.625rem",
                    color: "#FFFFFF",
                  }}
                >
                  <RefreshRoundedIcon sx={{ fontSize: 12 }} />
                  <span>REGEN</span>
                </Stack>
                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{
                    alignItems: "center",
                    px: 1,
                    py: 0.5,
                    bgcolor: rw.cyan,
                    color: rw.ink,
                    fontFamily: fontStacks.mono,
                    fontSize: "0.625rem",
                    fontWeight: 700,
                  }}
                >
                  <ContentCopyRoundedIcon sx={{ fontSize: 12 }} />
                  <span>COPY ALL</span>
                </Stack>
              </Stack>
            </Stack>
          </Box>
        </Box>

        {/* Bottom platform & spec bar */}
        <Box
          sx={{
            borderTop: `1px solid ${rw.hairlineDark}`,
            pt: 2.5,
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "auto 1fr" },
            gap: { xs: 1.5, lg: 4 },
            alignItems: "center",
          }}
        >
          <Typography
            sx={{
              fontFamily: fontStacks.mono,
              fontSize: "0.6875rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: rw.onDarkMuted,
              whiteSpace: "nowrap",
            }}
          >
            {messages.rollway.heroStripLabel}
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "repeat(2, minmax(0, 1fr))",
                sm: "repeat(3, minmax(0, 1fr))",
                lg: "repeat(6, minmax(0, auto))",
              },
              gap: { xs: 1, lg: 2 },
              justifyContent: { lg: "space-between" },
            }}
          >
            {stripItems.map((item) => (
              <Stack
                key={item}
                direction="row"
                spacing={0.75}
                sx={{ alignItems: "center", minWidth: 0 }}
              >
                <Box sx={{ width: 5, height: 5, bgcolor: rw.cyan, flexShrink: 0 }} />
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.75rem",
                    letterSpacing: "0.03em",
                    color: "rgba(255, 255, 255, 0.8)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item}
                </Typography>
              </Stack>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
