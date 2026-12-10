"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import { Box, ButtonBase, Stack, Typography } from "@mui/material";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";

import { LiveStatusDot } from "@/components/landing/parts/MotionPrimitives";
import { fontStacks, rw } from "@/styles/theme";

const VISION_ITEMS = [
  {
    id: "camera",
    src: "/showcase/camera-sony.webp",
    alt: "Sony α7C II Camera",
    tags: [
      { label: "SONY α7C II", top: "14%", left: "8%", accent: true },
      { label: "美品", top: "48%", right: "8%", accent: false },
      { label: "傷なし", bottom: "16%", left: "10%", accent: false },
    ],
  },
  {
    id: "sneakers",
    src: "/showcase/sneakers-retro.webp",
    alt: "Retro White Sneakers",
    tags: [
      { label: "27.5cm", top: "14%", left: "8%", accent: true },
      { label: "着用2回", top: "48%", right: "8%", accent: false },
      { label: "箱付き", bottom: "16%", left: "10%", accent: false },
    ],
  },
  {
    id: "watch",
    src: "/showcase/watch-chrono.webp",
    alt: "Chronograph Watch",
    tags: [
      { label: "CHRONOGRAPH", top: "14%", left: "8%", accent: true },
      { label: "稼働品", top: "48%", right: "8%", accent: false },
      { label: "傷なし", bottom: "16%", left: "10%", accent: false },
    ],
  },
] as const;

const LIVE_TITLE = "【美品】SONY α7C II ボディ シルバー 付属品完備 防湿庫保管 保証書付";

const REGEN_PRESETS = [
  {
    id: "pro",
    tone: "PRO · 信頼重視",
    latency: "0.4s",
    snippet: "防湿庫保管・付属品完備の極上コンディション。24時間以内に発送します。",
    tags: ["#ソニー", "#ミラーレス", "#美品"],
  },
  {
    id: "fast",
    tone: "FAST · 即決訴求",
    latency: "0.3s",
    snippet: "即購入OK・匿名配送で当日発送！元箱と純正バッテリー付きでお得です。",
    tags: ["#SONY", "#α7CII", "#即日発送"],
  },
  {
    id: "care",
    tone: "CARE · 丁寧安心",
    latency: "0.4s",
    snippet: "動作確認済み。緩衝材で丁寧に梱包してお届けします。ご質問お気軽に。",
    tags: ["#カメラ初心者", "#動作確認済", "#安心取引"],
  },
] as const;

/**
 * Card 1 — Real product photo with continuous cyan laser scanner
 * and floating live AI detection tags (`SONY α7C II`, `美品`, `傷なし`).
 */
export function VisionScanSimulation() {
  const reduced = useReducedMotion() ?? false;
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % VISION_ITEMS.length);
    }, 3600);
    return () => window.clearInterval(id);
  }, [reduced]);

  const item = VISION_ITEMS[index] ?? VISION_ITEMS[0]!;

  return (
    <Box
      onClick={() => setIndex((prev) => (prev + 1) % VISION_ITEMS.length)}
      role="button"
      tabIndex={0}
      aria-label="Cycle AI Vision scan product demo"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIndex((prev) => (prev + 1) % VISION_ITEMS.length);
        }
      }}
      sx={{
        position: "relative",
        width: "100%",
        height: 214,
        bgcolor: rw.ink,
        border: "1px solid rgba(31, 209, 249, 0.36)",
        overflow: "hidden",
        cursor: "pointer",
        userSelect: "none",
        "&:hover": { borderColor: rw.cyan },
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={item.id}
          style={{ position: "absolute", inset: 0 }}
          initial={reduced ? false : { opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={reduced ? undefined : { opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.3, ease: rw.ease }}
        >
          <Image
            src={item.src}
            alt={item.alt}
            fill
            loading="eager"
            unoptimized
            sizes="(max-width: 900px) 100vw, 380px"
            style={{ objectFit: "cover" }}
          />
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(6, 10, 20, 0.38) 0%, rgba(6, 10, 20, 0.14) 48%, rgba(6, 10, 20, 0.72) 100%)",
            }}
          />
        </motion.div>
      </AnimatePresence>

      {/* Continuous cyan laser scanner beam */}
      {!reduced ? (
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            left: 0,
            right: 0,
            height: "2px",
            bgcolor: rw.cyan,
            boxShadow: `0 0 16px 3px ${rw.cyan}, 0 0 32px 6px rgba(31, 209, 249, 0.45)`,
            animation: "mq-scan 2.4s ease-in-out infinite",
            pointerEvents: "none",
            zIndex: 2,
          }}
        />
      ) : null}

      {/* Viewfinder corner brackets */}
      {[
        { top: 8, left: 8, borderTop: `2px solid ${rw.cyan}`, borderLeft: `2px solid ${rw.cyan}` },
        { top: 8, right: 8, borderTop: `2px solid ${rw.cyan}`, borderRight: `2px solid ${rw.cyan}` },
        { bottom: 8, left: 8, borderBottom: `2px solid ${rw.cyan}`, borderLeft: `2px solid ${rw.cyan}` },
        { bottom: 8, right: 8, borderBottom: `2px solid ${rw.cyan}`, borderRight: `2px solid ${rw.cyan}` },
      ].map((pos, idx) => (
        <Box
          key={idx}
          aria-hidden
          sx={{ position: "absolute", width: 10, height: 10, zIndex: 2, ...pos }}
        />
      ))}

      {/* Live floating AI detection tags */}
      <AnimatePresence mode="wait" initial={false}>
        <Box key={`tags-${item.id}`} sx={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none" }}>
          {item.tags.map((tag, idx) => (
            <Box
              key={tag.label}
              component={motion.div}
              initial={reduced ? false : { opacity: 0, y: 8, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.28, delay: reduced ? 0 : 0.14 + idx * 0.16, ease: rw.ease }}
              sx={{
                position: "absolute",
                top: "top" in tag ? tag.top : undefined,
                bottom: "bottom" in tag ? tag.bottom : undefined,
                left: "left" in tag ? tag.left : undefined,
                right: "right" in tag ? tag.right : undefined,
                display: "inline-flex",
                alignItems: "center",
                gap: 0.625,
                px: 1,
                py: 0.375,
                bgcolor: tag.accent ? "rgba(6, 10, 20, 0.92)" : "rgba(6, 10, 20, 0.84)",
                border: `1px solid ${tag.accent ? rw.cyan : "rgba(31, 209, 249, 0.45)"}`,
                boxShadow: tag.accent ? "0 0 18px -4px rgba(31, 209, 249, 0.55)" : "none",
              }}
            >
              <LiveStatusDot color={tag.accent ? rw.cyan : rw.mint} size={5} />
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.625rem",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: tag.accent ? rw.cyan : "#FFFFFF",
                  whiteSpace: "nowrap",
                }}
              >
                {tag.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </AnimatePresence>

      {/* Bottom right tap indicator */}
      <Box
        sx={{
          position: "absolute",
          right: 10,
          bottom: 10,
          zIndex: 3,
          px: 0.875,
          py: 0.25,
          bgcolor: "rgba(6, 10, 20, 0.88)",
          border: "1px solid rgba(255,255,255,0.16)",
          fontFamily: fontStacks.mono,
          fontSize: "0.5625rem",
          letterSpacing: "0.08em",
          color: "rgba(255,255,255,0.8)",
        }}
      >
        {`AI VISION · ${index + 1}/${VISION_ITEMS.length}`}
      </Box>
    </Box>
  );
}

/**
 * Card 2 — Real-time 40/40 Mercari title typing simulation +
 * dynamic profit breakdown (`売値 ¥24,800` → `-10% 手数料` → `純利益 ¥21,570`).
 */
export function ListingProfitSimulation() {
  const reduced = useReducedMotion() ?? false;
  const targetTitle = LIVE_TITLE.slice(0, 40);
  const [charCount, setCharCount] = useState(reduced ? 40 : 12);

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setCharCount((prev) => {
        if (prev >= 56) return 4; // brief pause at 40/40 then loop
        return prev + 2;
      });
    }, 110);
    return () => window.clearInterval(id);
  }, [reduced]);

  const visibleCount = Math.min(40, charCount);
  const visibleText = targetTitle.slice(0, visibleCount);
  const isComplete = visibleCount >= 40;

  return (
    <Box
      onClick={() => setCharCount(4)}
      role="button"
      tabIndex={0}
      aria-label="Replay Mercari title and profit breakdown demo"
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setCharCount(4);
        }
      }}
      sx={{
        position: "relative",
        width: "100%",
        height: 214,
        bgcolor: rw.ink,
        border: "1px solid rgba(31, 209, 249, 0.36)",
        p: 1.75,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        cursor: "pointer",
        userSelect: "none",
        "&:hover": { borderColor: rw.cyan },
      }}
    >
      {/* Top typing title bar */}
      <Stack spacing={0.875}>
        <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: 1 }}>
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <LiveStatusDot color={rw.cyan} size={5} />
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.5625rem",
                letterSpacing: "0.08em",
                color: rw.onDarkMuted,
              }}
            >
              MERCARI TITLE
            </Typography>
          </Stack>
          <Box
            sx={{
              px: 0.75,
              py: 0.2,
              bgcolor: isComplete ? rw.cyan : "rgba(31, 209, 249, 0.16)",
              color: isComplete ? rw.ink : rw.cyan,
              fontFamily: fontStacks.mono,
              fontSize: "0.5625rem",
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
              transition: `background-color 180ms ${rw.easeCss}, color 180ms ${rw.easeCss}`,
            }}
          >
            {`${visibleCount} / 40`}
          </Box>
        </Stack>

        <Box
          sx={{
            p: 1,
            minHeight: 54,
            bgcolor: "#0C1324",
            border: "1px solid rgba(255, 255, 255, 0.10)",
          }}
        >
          <Typography
            sx={{
              fontSize: "0.75rem",
              fontWeight: 500,
              lineHeight: 1.45,
              color: "#FFFFFF",
              wordBreak: "break-all",
            }}
          >
            {visibleText}
            {!reduced ? (
              <Box
                component="span"
                sx={{
                  display: "inline-block",
                  width: "2px",
                  height: "0.95em",
                  bgcolor: rw.cyan,
                  ml: 0.25,
                  verticalAlign: "text-bottom",
                  animation: "mq-blink 0.9s step-end infinite",
                }}
              />
            ) : null}
          </Typography>
        </Box>
      </Stack>

      {/* Dynamic Mercari Profit Breakdown */}
      <Stack spacing={0.625}>
        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            px: 1,
            py: 0.5,
            bgcolor: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.onDarkSecondary }}>
            売値 ¥24,800
          </Typography>
          <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: "#FFB869" }}>
            -10% 手数料 · 送料
          </Typography>
        </Stack>

        <Stack
          direction="row"
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            px: 1.25,
            py: 0.75,
            bgcolor: "rgba(31, 209, 249, 0.12)",
            border: "1px solid rgba(31, 209, 249, 0.45)",
          }}
        >
          <Typography
            sx={{
              fontFamily: fontStacks.mono,
              fontSize: "0.625rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: "#FFFFFF",
            }}
          >
            純利益 EST. PROFIT
          </Typography>
          <Typography
            sx={{
              fontFamily: fontStacks.mono,
              fontSize: "0.875rem",
              fontWeight: 700,
              color: rw.cyan,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            ¥21,570
          </Typography>
        </Stack>
      </Stack>
    </Box>
  );
}

/**
 * Card 3 — 1-Click Instant Regeneration in 0.4s with cyan flash,
 * animated tone/hashtag switching (`#ソニー #ミラーレス #美品`),
 * and interactive copy button.
 */
export function InstantRegenSimulation() {
  const reduced = useReducedMotion() ?? false;
  const [presetIndex, setPresetIndex] = useState(0);
  const [flashKey, setFlashKey] = useState(0);
  const [copied, setCopied] = useState(false);

  const triggerRegen = () => {
    setPresetIndex((prev) => (prev + 1) % REGEN_PRESETS.length);
    setFlashKey((prev) => prev + 1);
    setCopied(false);
  };

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => {
      setPresetIndex((prev) => (prev + 1) % REGEN_PRESETS.length);
      setFlashKey((prev) => prev + 1);
      setCopied(false);
    }, 3400);
    return () => window.clearInterval(id);
  }, [reduced]);

  const preset = REGEN_PRESETS[presetIndex] ?? REGEN_PRESETS[0]!;

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        height: 214,
        bgcolor: rw.ink,
        border: "1px solid rgba(31, 209, 249, 0.36)",
        p: 1.75,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        "&:hover": { borderColor: rw.cyan },
      }}
    >
      {/* Cyan flash overlay on every 0.4s regeneration */}
      {!reduced && flashKey > 0 ? (
        <motion.div
          key={`flash-${flashKey}`}
          aria-hidden
          initial={{ opacity: 0.42 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 40%, rgba(31, 209, 249, 0.48) 0%, rgba(31, 209, 249, 0) 72%)",
            pointerEvents: "none",
            zIndex: 4,
          }}
        />
      ) : null}

      {/* Header: active tone + 0.4s badge */}
      <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between", gap: 1 }}>
        <Stack direction="row" spacing={0.625} sx={{ alignItems: "center", minWidth: 0 }}>
          <AutoAwesomeRoundedIcon sx={{ fontSize: 13, color: rw.cyan }} />
          <Typography
            sx={{
              fontFamily: fontStacks.mono,
              fontSize: "0.625rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              color: rw.cyan,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {preset.tone}
          </Typography>
        </Stack>
        <Box
          sx={{
            px: 0.75,
            py: 0.2,
            bgcolor: "rgba(31, 209, 249, 0.14)",
            border: "1px solid rgba(31, 209, 249, 0.38)",
            fontFamily: fontStacks.mono,
            fontSize: "0.5625rem",
            color: rw.cyan,
            flexShrink: 0,
          }}
        >
          {preset.latency}
        </Box>
      </Stack>

      {/* Regenerating copy snippet & hashtags */}
      <AnimatePresence mode="wait" initial={false}>
        <Stack
          key={preset.id}
          component={motion.div}
          initial={reduced ? false : { opacity: 0, y: 7, filter: "blur(3px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={reduced ? undefined : { opacity: 0, y: -7, filter: "blur(3px)" }}
          transition={{ duration: 0.24, ease: rw.ease }}
          spacing={1}
          sx={{ my: 0.5 }}
        >
          <Typography
            sx={{
              fontSize: "0.75rem",
              lineHeight: 1.48,
              color: "rgba(255, 255, 255, 0.88)",
              display: "-webkit-box",
              WebkitLineClamp: 2,
              WebkitBoxOrient: "vertical",
              overflow: "hidden",
            }}
          >
            {preset.snippet}
          </Typography>
          <Stack direction="row" spacing={0.625} sx={{ flexWrap: "wrap", gap: 0.5 }}>
            {preset.tags.map((tag) => (
              <Box
                key={tag}
                sx={{
                  px: 0.75,
                  py: 0.25,
                  bgcolor: "rgba(31, 209, 249, 0.10)",
                  border: "1px solid rgba(31, 209, 249, 0.34)",
                  fontFamily: fontStacks.mono,
                  fontSize: "0.625rem",
                  color: rw.cyan,
                }}
              >
                {tag}
              </Box>
            ))}
          </Stack>
        </Stack>
      </AnimatePresence>

      {/* Interactive 1-Click Regen & Copy Action Bar */}
      <Stack direction="row" spacing={0.875} sx={{ alignItems: "center" }}>
        <ButtonBase
          onClick={triggerRegen}
          sx={{
            flex: 1,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0.5,
            py: 0.625,
            px: 1,
            bgcolor: "rgba(255, 255, 255, 0.05)",
            border: "1px solid rgba(255, 255, 255, 0.20)",
            color: "#FFFFFF",
            fontFamily: fontStacks.mono,
            fontSize: "0.625rem",
            fontWeight: 600,
            letterSpacing: "0.06em",
            transition: `border-color 160ms ${rw.easeCss}, color 160ms ${rw.easeCss}, transform 120ms ${rw.easeCss}`,
            "&:hover": { borderColor: rw.cyan, color: rw.cyan },
            "&:active": { transform: "scale(0.95)" },
          }}
        >
          <RefreshRoundedIcon sx={{ fontSize: 13 }} />
          <span>REGEN 0.4s</span>
        </ButtonBase>

        <ButtonBase
          onClick={() => setCopied(true)}
          sx={{
            flex: 1,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 0.5,
            py: 0.625,
            px: 1,
            bgcolor: copied ? rw.mint : rw.cyan,
            color: rw.ink,
            fontFamily: fontStacks.mono,
            fontSize: "0.625rem",
            fontWeight: 700,
            letterSpacing: "0.06em",
            transition: `background-color 180ms ${rw.easeCss}, transform 120ms ${rw.easeCss}`,
            "&:active": { transform: "scale(0.95)" },
          }}
        >
          {copied ? (
            <>
              <CheckRoundedIcon sx={{ fontSize: 13 }} />
              <span>COPIED ✓</span>
            </>
          ) : (
            <>
              <ContentCopyRoundedIcon sx={{ fontSize: 12 }} />
              <span>COPY</span>
            </>
          )}
        </ButtonBase>
      </Stack>
    </Box>
  );
}
