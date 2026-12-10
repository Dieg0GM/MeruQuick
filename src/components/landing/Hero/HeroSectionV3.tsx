"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import NextLink from "next/link";
import { useEffect, useRef, useState } from "react";

import { AsciiField } from "@/components/landing/parts/AsciiField";
import { ScrambleText } from "@/components/landing/parts/ScrambleText";
import { ToggleCta } from "@/components/landing/parts/ToggleCta";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

const CYCLE_MS = 2800;

interface StudioSample {
  id: string;
  file: string;
  size: string;
  src: string;
  alt: string;
  badge: string;
  charCount: string;
  descCount: string;
  title: string;
  bullets: readonly string[];
  tags: readonly string[];
  attributes: readonly { key: string; value: string; pct: number }[];
}

const STUDIO_SAMPLES: readonly StudioSample[] = [
  {
    id: "camera",
    file: "01_a7c2_front.webp",
    size: "118 KB",
    src: "/showcase/camera-sony.webp",
    alt: "Sony α7C II Mirrorless Camera",
    badge: "α7C II · 98%",
    charCount: "39 / 40 CHARS",
    descCount: "312 / 1000",
    title: "【美品】SONY α7C II ボディ シルバー 付属品完備 防湿庫保管",
    bullets: [
      "・動作確認済み。防湿庫保管で外観に目立つ傷のない美品です",
      "・付属品：元箱、純正バッテリー NP-FZ100、ボディキャップ、説明書",
      "・24時間以内にらくらくメルカリ便にて丁寧に梱包し発送します",
    ],
    tags: ["#SONY", "#α7CII", "#ミラーレス", "#美品"],
    attributes: [
      { key: "BRAND", value: "SONY", pct: 99 },
      { key: "MODEL", value: "ILCE-7CM2 (α7C II)", pct: 98 },
      { key: "CONDITION", value: "目立った傷や汚れなし", pct: 94 },
      { key: "EST. PRICE", value: "¥218,000", pct: 92 },
    ],
  },
  {
    id: "iphone",
    file: "02_iphone15_pro.webp",
    size: "142 KB",
    src: "/showcase/iphone-pro.webp",
    alt: "Apple iPhone 15 Pro Titanium",
    badge: "15 PRO · 99%",
    charCount: "38 / 40 CHARS",
    descCount: "288 / 1000",
    title: "【SIMフリー】iPhone 15 Pro 128GB ナチュラルチタニウム 美品",
    bullets: [
      "・Apple Store一括購入・残債なし・SIMロック解除済みです",
      "・購入時より保護フィルムとケース装着、画面・背面に目立つ傷なし",
      "・元箱・純正USB-Cケーブル付属、初期化して匿名配送で発送します",
    ],
    tags: ["#Apple", "#iPhone15Pro", "#SIMフリー", "#美品"],
    attributes: [
      { key: "BRAND", value: "Apple", pct: 99 },
      { key: "MODEL", value: "iPhone 15 Pro 128GB", pct: 98 },
      { key: "CONDITION", value: "目立った傷や汚れなし", pct: 95 },
      { key: "EST. PRICE", value: "¥98,800", pct: 93 },
    ],
  },
  {
    id: "watch",
    file: "03_chrono_dial.webp",
    size: "96 KB",
    src: "/showcase/watch-chrono.webp",
    alt: "Chronograph Wristwatch Studio Shot",
    badge: "CHRONO · 97%",
    charCount: "37 / 40 CHARS",
    descCount: "274 / 1000",
    title: "【稼働品】クロノグラフ 腕時計 ステンレス シルバー 化粧箱・余りコマ付",
    bullets: [
      "・現在正常に稼働中。風防ガラスに傷はなく視認性も良好です",
      "・ベルトに使用に伴う微細なスレあり（写真にてご確認ください）",
      "・純正ボックス・保証書・余りコマ3個を同梱し丁寧に梱包します",
    ],
    tags: ["#腕時計", "#クロノグラフ", "#稼働品", "#箱付き"],
    attributes: [
      { key: "CATEGORY", value: "Chronograph Watch", pct: 97 },
      { key: "MATERIAL", value: "Stainless Steel", pct: 96 },
      { key: "CONDITION", value: "目立った傷や汚れなし", pct: 92 },
      { key: "EST. PRICE", value: "¥42,500", pct: 90 },
    ],
  },
  {
    id: "sneakers",
    file: "04_sneakers_box.webp",
    size: "84 KB",
    src: "/showcase/sneakers-retro.webp",
    alt: "Retro White Sneakers with Box",
    badge: "27.5cm · 96%",
    charCount: "36 / 40 CHARS",
    descCount: "265 / 1000",
    title: "【箱付】レトロ レザースニーカー ホワイト 27.5cm 着用2回 美品",
    bullets: [
      "・晴天時に2回のみ着用。ソールの減りもほとんどなく綺麗な状態です",
      "・アッパーの履きジワは最小限、簡易クリーニング済みで清潔です",
      "・元箱に入れて防水対策のうえ24時間以内に匿名発送いたします",
    ],
    tags: ["#スニーカー", "#ホワイト", "#27_5cm", "#箱付き"],
    attributes: [
      { key: "CATEGORY", value: "Leather Sneakers", pct: 96 },
      { key: "COLOR", value: "White / Cream", pct: 97 },
      { key: "CONDITION", value: "未使用に近い", pct: 93 },
      { key: "EST. PRICE", value: "¥14,800", pct: 91 },
    ],
  },
];

/**
 * Hero v3 — Centered Rollway impact composition with a full-width panoramic
 * 3-panel MeruQuick AI Studio showcase and subtle scroll parallax.
 */
export function HeroSectionV3() {
  const { messages } = useLocale();
  const reduced = useReducedMotion() ?? false;
  const heroRef = useRef<HTMLDivElement | null>(null);
  const [cycleIndex, setCycleIndex] = useState(0);
  const [activeSampleIndex, setActiveSampleIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const studioY = useTransform(scrollYProgress, [0, 1], [0, -32]);
  const studioScale = useTransform(scrollYProgress, [0, 1], [1, 0.985]);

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

  const activeCycle = cycles[reduced ? 0 : cycleIndex] ?? cycles[0]!;
  const activeSample = STUDIO_SAMPLES[activeSampleIndex] ?? STUDIO_SAMPLES[0]!;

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
      ref={heroRef}
      component="section"
      aria-labelledby="landing-hero-title"
      sx={{
        position: "relative",
        width: "100%",
        bgcolor: rw.ink,
        color: rw.onDark,
        pt: "76px",
        overflow: "hidden",
      }}
    >
      <AsciiField />

      {/* Centered dark vignette behind headline + radial cyan glow behind panoramic studio */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(62% 48% at 50% 24%, rgba(6, 10, 20, 0.78) 0%, rgba(6, 10, 20, 0.2) 72%, rgba(6, 10, 20, 0) 100%)",
          pointerEvents: "none",
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(58% 42% at 50% 72%, rgba(31, 209, 249, 0.16) 0%, rgba(31, 209, 249, 0.04) 45%, rgba(6, 10, 20, 0) 75%)",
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
          px: { xs: 2.5, sm: 5, md: 6 },
          pt: { xs: 4.5, md: 7 },
          pb: { xs: 4, md: 5 },
          display: "flex",
          flexDirection: "column",
          gap: { xs: 4.5, md: 5.5 },
        }}
      >
        {/* 1. Centered Rollway Impact Header Block */}
        <Stack
          spacing={{ xs: 2.5, md: 3 }}
          sx={{
            alignItems: "center",
            textAlign: "center",
            maxWidth: 920,
            mx: "auto",
          }}
        >
          {/* Technical top badge */}
          <Stack
            component={motion.div}
            initial={reduced ? false : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: rw.ease }}
            direction="row"
            spacing={1}
            sx={{
              alignItems: "center",
              px: 1.5,
              py: 0.625,
              bgcolor: "rgba(31, 209, 249, 0.08)",
              border: "1px solid rgba(31, 209, 249, 0.34)",
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                bgcolor: rw.cyan,
                boxShadow: `0 0 10px ${rw.cyan}`,
                flexShrink: 0,
              }}
            />
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                fontWeight: 500,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: rw.cyan,
                whiteSpace: "nowrap",
              }}
            >
              {activeCycle.eyebrow}
              <Box component="span" sx={{ display: { xs: "none", sm: "inline" } }}>
                {" "}· MERCARI / YAHOO! / RAKUMA
              </Box>
            </Typography>
          </Stack>

          {/* Monumental centered 3-line display H1 with inline cyan cycling highlight */}
          <Typography
            id="landing-hero-title"
            component="h1"
            sx={{
              fontFamily: fontStacks.sans,
              fontSize: "clamp(32px, 4.7vw, 64px)",
              fontWeight: 400,
              lineHeight: 1.08,
              letterSpacing: "-0.036em",
              color: "#FFFFFF",
              maxWidth: "100%",
            }}
          >
            <Box component="span" sx={{ display: "block" }}>
              {messages.rollway.heroLine1}
            </Box>

            <Box
              component="span"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                my: { xs: 1, md: 1.25 },
                px: { xs: 1.5, sm: 2.25 },
                py: { xs: 0.45, md: 0.6 },
                border: `1px solid ${rw.cyan}`,
                borderLeftWidth: 4,
                bgcolor: "rgba(31, 209, 249, 0.09)",
                boxShadow: "0 0 36px rgba(31, 209, 249, 0.18)",
                overflow: "hidden",
                maxWidth: "100%",
                minHeight: { xs: 48, md: 74 },
              }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={activeCycle.eyebrow}
                  style={{
                    display: "inline-block",
                    color: rw.cyan,
                    whiteSpace: "nowrap",
                  }}
                  initial={reduced ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.18, ease: rw.ease }}
                >
                  {activeCycle.text}
                </motion.span>
              </AnimatePresence>
            </Box>

            <Box
              component="span"
              sx={{
                display: "block",
                color: "rgba(255, 255, 255, 0.56)",
              }}
            >
              {messages.rollway.heroLine3}
            </Box>
          </Typography>

          {/* Centered subtitle */}
          <Typography
            sx={{
              fontSize: { xs: "0.9375rem", md: "1.0625rem" },
              lineHeight: 1.6,
              color: rw.onDarkSecondary,
              whiteSpace: "pre-line",
              maxWidth: 580,
            }}
          >
            {messages.landing.heroSubtitle}
          </Typography>

          {/* Centered CTAs */}
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={{ xs: 2, sm: 3 }}
            sx={{
              alignItems: "center",
              justifyContent: "center",
              width: { xs: "100%", sm: "auto" },
              pt: 0.5,
            }}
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
                "&:hover": { color: `${rw.cyan} !important` },
              }}
            >
              <ScrambleText text={messages.rollway.heroCtaSecondary} />
            </Box>
          </Stack>
        </Stack>

        {/* 2. Panoramic Full-Width MeruQuick AI Studio Mockup with Scale/Perspective Entry + Scroll Parallax */}
        <Box sx={{ perspective: "1200px", width: "100%" }}>
          <motion.div
            initial={
              reduced
                ? false
                : { opacity: 0, y: 34, scale: 0.96, rotateX: 4 }
            }
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            transition={{ duration: 0.75, delay: 0.12, ease: rw.ease }}
            style={
              reduced
                ? undefined
                : {
                    y: studioY,
                    scale: studioScale,
                    transformOrigin: "50% 0%",
                  }
            }
          >
            <Box
              sx={{
                position: "relative",
                bgcolor: "#0A101D",
                border: "1px solid rgba(31, 209, 249, 0.36)",
                boxShadow:
                  "0 30px 90px rgba(0, 0, 0, 0.76), 0 0 80px -18px rgba(31, 209, 249, 0.28)",
                p: { xs: 2, sm: 2.5, md: 3 },
                color: "#FFFFFF",
                transition: `border-color 220ms ${rw.easeCss}, box-shadow 220ms ${rw.easeCss}`,
                "&:hover": {
                  borderColor: rw.cyan,
                  boxShadow:
                    "0 34px 96px rgba(0, 0, 0, 0.8), 0 0 92px -12px rgba(31, 209, 249, 0.34)",
                },
              }}
            >
              {/* Panoramic Studio Top Bar */}
              <Stack
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  pb: 1.5,
                  mb: 2,
                  borderBottom: "1px solid rgba(255, 255, 255, 0.10)",
                  gap: 1.5,
                }}
              >
                <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", minWidth: 0 }}>
                  <Box sx={{ width: 6, height: 6, bgcolor: rw.cyan, flexShrink: 0 }} />
                  <Box sx={{ width: 6, height: 6, bgcolor: "rgba(255,255,255,0.28)", flexShrink: 0 }} />
                  <Box sx={{ width: 6, height: 6, bgcolor: "rgba(255,255,255,0.12)", flexShrink: 0 }} />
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
                      {" "}· MERCARI / YAHOO! / RAKUMA
                    </Box>
                  </Typography>
                </Stack>

                <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexShrink: 0 }}>
                  <Typography
                    sx={{
                      display: { xs: "none", md: "block" },
                      fontFamily: fontStacks.mono,
                      fontSize: "0.625rem",
                      letterSpacing: "0.08em",
                      color: rw.onDarkMuted,
                      whiteSpace: "nowrap",
                    }}
                  >
                    4 PHOTOS · WEBP 1600PX
                  </Typography>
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
              </Stack>

              {/* 3-Panel Panoramic Studio Workspace */}
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    md: "200px 1fr",
                    lg: "208px 1.02fr 1.18fr",
                  },
                  gap: { xs: 2, md: 2.5 },
                  alignItems: "stretch",
                }}
              >
                {/* Left Sidebar: Uploaded Photo Thumbnails */}
                <Stack
                  spacing={1}
                  sx={{
                    minWidth: 0,
                    overflow: "hidden",
                    p: 1.25,
                    bgcolor: "#060A14",
                    border: "1px solid rgba(255, 255, 255, 0.09)",
                  }}
                >
                  <Stack
                    direction="row"
                    sx={{
                      alignItems: "center",
                      justifyContent: "space-between",
                      pb: 0.75,
                      borderBottom: "1px solid rgba(255,255,255,0.08)",
                    }}
                  >
                    <Typography
                      sx={{
                        fontFamily: fontStacks.mono,
                        fontSize: "0.5625rem",
                        letterSpacing: "0.1em",
                        color: rw.onDarkMuted,
                      }}
                    >
                      UPLOAD QUEUE
                    </Typography>
                    <Typography
                      sx={{
                        fontFamily: fontStacks.mono,
                        fontSize: "0.5625rem",
                        color: rw.cyan,
                      }}
                    >
                      4 / 8
                    </Typography>
                  </Stack>

                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", md: "1fr" },
                      gap: 0.875,
                    }}
                  >
                    {STUDIO_SAMPLES.map((item, idx) => {
                      const selected = idx === activeSampleIndex;
                      return (
                        <ButtonBase
                          key={item.id}
                          onClick={() => setActiveSampleIndex(idx)}
                          aria-pressed={selected}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            p: 0.75,
                            width: "100%",
                            minWidth: 0,
                            overflow: "hidden",
                            textAlign: "left",
                            bgcolor: selected
                              ? "rgba(31, 209, 249, 0.10)"
                              : "rgba(255, 255, 255, 0.02)",
                            border: `1px solid ${
                              selected ? rw.cyan : "rgba(255, 255, 255, 0.08)"
                            }`,
                            transition: `border-color 160ms ${rw.easeCss}, background-color 160ms ${rw.easeCss}`,
                            "&:hover": {
                              borderColor: "rgba(31, 209, 249, 0.65)",
                              bgcolor: "rgba(31, 209, 249, 0.06)",
                            },
                          }}
                        >
                          <Box
                            sx={{
                              position: "relative",
                              width: 44,
                              height: 36,
                              flexShrink: 0,
                              overflow: "hidden",
                              border: "1px solid rgba(255,255,255,0.12)",
                            }}
                          >
                            <Image
                              src={item.src}
                              alt={item.alt}
                              fill
                              loading="eager"
                              unoptimized
                              sizes="44px"
                              style={{ objectFit: "cover" }}
                            />
                          </Box>
                          <Stack sx={{ minWidth: 0, flexGrow: 1 }}>
                            <Typography
                              sx={{
                                fontFamily: fontStacks.mono,
                                fontSize: "0.5625rem",
                                color: selected ? "#FFFFFF" : rw.onDarkSecondary,
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {item.file}
                            </Typography>
                            <Stack
                              direction="row"
                              spacing={0.5}
                              sx={{ alignItems: "center", mt: 0.25 }}
                            >
                              <CheckCircleRoundedIcon
                                sx={{ fontSize: 10, color: selected ? rw.cyan : rw.mint }}
                              />
                              <Typography
                                sx={{
                                  fontFamily: fontStacks.mono,
                                  fontSize: "0.5rem",
                                  color: rw.onDarkMuted,
                                }}
                              >
                                {item.size}
                              </Typography>
                            </Stack>
                          </Stack>
                        </ButtonBase>
                      );
                    })}
                  </Box>
                </Stack>

                {/* Center Panel: AI Vision Scan Stage + Confidence Matrix */}
                <Stack spacing={1.5} sx={{ justifyContent: "space-between" }}>
                  <Box
                    sx={{
                      position: "relative",
                      height: { xs: 200, sm: 230 },
                      border: "1px solid rgba(31, 209, 249, 0.42)",
                      overflow: "hidden",
                      bgcolor: "#050914",
                    }}
                  >
                    <Image
                      src={activeSample.src}
                      alt={activeSample.alt}
                      fill
                      priority
                      loading="eager"
                      unoptimized
                      sizes="(max-width: 900px) 100vw, 440px"
                      style={{ objectFit: "cover" }}
                    />
                    {!reduced ? (
                      <Box
                        aria-hidden
                        sx={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          height: "2px",
                          bgcolor: rw.cyan,
                          boxShadow: `0 0 16px 2px ${rw.cyan}`,
                          animation: "mq-scan 2.8s ease-in-out infinite",
                        }}
                      />
                    ) : null}
                    {/* Viewfinder brackets */}
                    <Box
                      aria-hidden
                      sx={{
                        position: "absolute",
                        top: 8,
                        left: 8,
                        width: 12,
                        height: 12,
                        borderTop: `2px solid ${rw.cyan}`,
                        borderLeft: `2px solid ${rw.cyan}`,
                      }}
                    />
                    <Box
                      aria-hidden
                      sx={{
                        position: "absolute",
                        top: 8,
                        right: 8,
                        width: 12,
                        height: 12,
                        borderTop: `2px solid ${rw.cyan}`,
                        borderRight: `2px solid ${rw.cyan}`,
                      }}
                    />
                    <Box
                      aria-hidden
                      sx={{
                        position: "absolute",
                        bottom: 8,
                        left: 8,
                        width: 12,
                        height: 12,
                        borderBottom: `2px solid ${rw.cyan}`,
                        borderLeft: `2px solid ${rw.cyan}`,
                      }}
                    />
                    <Box
                      aria-hidden
                      sx={{
                        position: "absolute",
                        bottom: 8,
                        right: 8,
                        width: 12,
                        height: 12,
                        borderBottom: `2px solid ${rw.cyan}`,
                        borderRight: `2px solid ${rw.cyan}`,
                      }}
                    />
                    <Box
                      sx={{
                        position: "absolute",
                        left: 10,
                        bottom: 10,
                        px: 1,
                        py: 0.375,
                        bgcolor: "rgba(6, 10, 20, 0.90)",
                        border: "1px solid rgba(31, 209, 249, 0.45)",
                        fontFamily: fontStacks.mono,
                        fontSize: "0.625rem",
                        color: rw.cyan,
                      }}
                    >
                      VISION LOCK · {activeSample.badge}
                    </Box>
                  </Box>

                  {/* 4 Detected Attribute Rows */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                      gap: 0.75,
                    }}
                  >
                    {activeSample.attributes.map((row) => (
                      <Stack
                        key={row.key}
                        spacing={0.5}
                        sx={{
                          px: 1.25,
                          py: 0.75,
                          bgcolor: "#060A14",
                          border: "1px solid rgba(255, 255, 255, 0.09)",
                        }}
                      >
                        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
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
                          <Typography
                            sx={{
                              fontFamily: fontStacks.mono,
                              fontSize: "0.5625rem",
                              color: rw.cyan,
                            }}
                          >
                            {row.pct}%
                          </Typography>
                        </Stack>
                        <Typography
                          sx={{
                            fontSize: "0.75rem",
                            fontWeight: 500,
                            color: row.key === "EST. PRICE" ? rw.cyan : "#FFFFFF",
                            whiteSpace: "nowrap",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                          }}
                        >
                          {row.value}
                        </Typography>
                        <Box sx={{ width: "100%", height: 3, bgcolor: "rgba(255,255,255,0.10)" }}>
                          <Box sx={{ width: `${row.pct}%`, height: "100%", bgcolor: rw.cyan }} />
                        </Box>
                      </Stack>
                    ))}
                  </Box>
                </Stack>

                {/* Right Panel: Title 39/40 + Description Bullets + Tags + Copy Toolbar */}
                <Stack
                  spacing={1.5}
                  sx={{
                    gridColumn: { xs: "auto", md: "span 2", lg: "auto" },
                    justifyContent: "space-between",
                  }}
                >
                  {/* Generated Title Output */}
                  <Box
                    sx={{
                      p: 1.5,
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
                        {activeSample.charCount}
                      </Box>
                    </Stack>
                    <Typography sx={{ fontSize: "0.9375rem", fontWeight: 500, color: "#FFFFFF" }}>
                      {activeSample.title}
                    </Typography>
                  </Box>

                  {/* Generated Description Output */}
                  <Box
                    sx={{
                      p: 1.5,
                      bgcolor: "#060A14",
                      border: "1px solid rgba(255, 255, 255, 0.12)",
                      flexGrow: 1,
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
                        {activeSample.descCount}
                      </Typography>
                    </Stack>
                    <Stack
                      spacing={0.5}
                      sx={{
                        fontSize: "0.8125rem",
                        color: "rgba(255,255,255,0.80)",
                        lineHeight: 1.55,
                      }}
                    >
                      {activeSample.bullets.map((line) => (
                        <Box key={line}>{line}</Box>
                      ))}
                    </Stack>
                  </Box>

                  {/* Tags + Action Buttons */}
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.25}
                    sx={{
                      alignItems: { xs: "flex-start", sm: "center" },
                      justifyContent: "space-between",
                    }}
                  >
                    <Stack direction="row" spacing={0.75} sx={{ flexWrap: "wrap", gap: 0.5 }}>
                      {activeSample.tags.map((tag) => (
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
                      <Box
                        component={NextLink}
                        href="/generator"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.5,
                          px: 1.125,
                          py: 0.625,
                          border: "1px solid rgba(255,255,255,0.18)",
                          fontFamily: fontStacks.mono,
                          fontSize: "0.625rem",
                          color: "#FFFFFF !important",
                          textDecoration: "none",
                          "&:hover": { borderColor: rw.cyan, color: `${rw.cyan} !important` },
                        }}
                      >
                        <RefreshRoundedIcon sx={{ fontSize: 12 }} />
                        <span>REGEN</span>
                      </Box>
                      <Box
                        component={NextLink}
                        href="/generator"
                        sx={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: 0.5,
                          px: 1.25,
                          py: 0.625,
                          bgcolor: rw.cyan,
                          color: `${rw.ink} !important`,
                          fontFamily: fontStacks.mono,
                          fontSize: "0.625rem",
                          fontWeight: 700,
                          textDecoration: "none",
                          "&:hover": { bgcolor: rw.cyanHover },
                        }}
                      >
                        <ContentCopyRoundedIcon sx={{ fontSize: 12 }} />
                        <span>COPY ALL</span>
                      </Box>
                    </Stack>
                  </Stack>
                </Stack>
              </Box>
            </Box>
          </motion.div>
        </Box>

        {/* 3. Bottom platform & spec bar */}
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
