"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ImageSearchRoundedIcon from "@mui/icons-material/ImageSearchRounded";
import { Box, Chip, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";

import {
  HERO_DEMO_PHOTO_ALT,
  HERO_DEMO_PHOTO_SRC,
  HERO_DEMO_PRODUCT,
  HERO_DEMO_DESKTOP_PROGRESS_DURATION,
  HERO_DEMO_MOBILE_PROGRESS_DURATION,
  type HeroDemoLegacyStep,
  type HeroDemoStageId,
} from "@/lib/landing/heroDemoScript";

import { landingColors } from "../landingStyles";

interface HeroDemoStepProps {
  stage?: { id: HeroDemoStageId; label: string };
  stageIndex?: number;
  prefersReducedMotion?: boolean;
  isDesktopMotion?: boolean;
  cycle?: number;
  mounted?: boolean;
  step?: HeroDemoLegacyStep;
}

export function HeroDemoStepView({
  stage,
  stageIndex,
  prefersReducedMotion = false,
  isDesktopMotion = false,
  cycle = 0,
  mounted = true,
  step,
}: HeroDemoStepProps) {
  const legacyIndexes: Record<HeroDemoLegacyStep["kind"], number> = {
    photo: 0,
    analyzing: 1,
    brand: 3,
    model: 3,
    condition: 7,
    title: 4,
    description: 5,
    ready: 10,
  };
  const resolvedIndex = stageIndex ?? (step ? legacyIndexes[step.kind] : 0);
  const resolvedStage = stage ?? {
    id: step?.kind === "ready" ? "ready" : "photo-enter",
    label: step?.label ?? "写真を読み込み中",
  };
  const detected = resolvedIndex >= 3;
  const titleReady = resolvedIndex >= 4;
  const descriptionReady = resolvedIndex >= 5;
  const categoryReady = resolvedIndex >= 6;
  const conditionReady = resolvedIndex >= 7;
  const priceReady = resolvedIndex >= 8;
  const optimizing = resolvedStage.id === "optimizing";
  const ready = resolvedIndex >= 10;
  const transitionDuration = prefersReducedMotion ? 0 : 0.45;
  const analysisActive = resolvedIndex >= 1 && resolvedIndex <= 4;
  const scanActive =
    !prefersReducedMotion &&
    (resolvedStage.id === "scanning" ||
      (resolvedIndex >= 2 && resolvedIndex <= 4));
  const progressScale = prefersReducedMotion
    ? 1
    : resolvedStage.id === "reset"
      ? 0.025
      : 1;
  const progressOpacity = resolvedStage.id === "reset" ? 0 : 1;

  return (
    <Box
      sx={{
        width: "100%",
        minWidth: 0,
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "minmax(0, 0.88fr) minmax(0, 1.12fr)" },
        gap: { xs: 2, sm: 2.5, lg: 3 },
        p: { xs: 2, sm: 2.5, lg: 3 },
        alignContent: "stretch",
      }}
    >
      <Stack spacing={1.5} sx={{ minWidth: 0 }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", minHeight: 30 }}>
          <motion.div
            aria-hidden
            animate={analysisActive ? { scale: [1, 1.32, 1], opacity: [0.72, 1, 0.72] } : { scale: 1, opacity: 1 }}
            transition={analysisActive ? { duration: 1.35, repeat: Infinity, ease: "easeInOut" } : { duration: transitionDuration }}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: ready ? landingColors.cyan : landingColors.primary,
              boxShadow: `0 0 14px ${ready ? landingColors.cyan : landingColors.primaryStrong}`,
              flexShrink: 0,
            }}
          />
          <Typography
            role="status"
            aria-live="polite"
            sx={{
              color: ready ? landingColors.cyan : landingColors.textMuted,
              fontSize: { xs: "0.78rem", sm: "0.84rem" },
              fontWeight: 700,
              letterSpacing: "0.06em",
            }}
          >
            {ready ? "READY TO PUBLISH" : resolvedStage.label}
          </Typography>
        </Stack>

        <Box
          sx={{
            position: "relative",
            minHeight: { xs: 205, sm: 330, lg: 360 },
            overflow: "hidden",
            borderRadius: 3.5,
            bgcolor: landingColors.surfaceHigh,
            border: `1px solid ${landingColors.border}`,
          }}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: transitionDuration, ease: "easeOut" }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Image
              src={HERO_DEMO_PHOTO_SRC}
              alt={HERO_DEMO_PHOTO_ALT}
              fill
              priority
              sizes="(max-width: 600px) 90vw, (max-width: 1200px) 38vw, 330px"
              style={{ objectFit: "cover" }}
            />
          </motion.div>

          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(180deg, transparent 55%, rgba(6,14,32,0.68))",
            }}
          />

          {scanActive ? (
            <Box
              aria-hidden
              sx={{
                position: "absolute",
                left: 0,
                right: 0,
                height: 2,
                bgcolor: landingColors.cyan,
                boxShadow: `0 0 18px 3px ${landingColors.cyan}`,
                top: { xs: "8%", lg: 0 },
                willChange: "transform",
                animation: { xs: "heroScanMobile 1.55s ease-in-out infinite alternate", lg: "heroScanDesktop 1.45s cubic-bezier(0.45, 0, 0.55, 1) infinite alternate" },
                "@keyframes heroScanMobile": {
                  from: { top: "8%" },
                  to: { top: "90%" },
                },
                "@keyframes heroScanDesktop": {
                  from: { transform: "translate3d(0, 28px, 0)" },
                  to: { transform: "translate3d(0, 324px, 0)" },
                },
              }}
            />
          ) : null}

          <motion.div
            animate={{ opacity: detected ? 1 : 0, y: detected ? 0 : 8 }}
            transition={{ duration: transitionDuration }}
            style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          >
            <DetectionMarker top="17%" left="12%" label="CAMERA" />
            <DetectionMarker top="55%" left="54%" label="MODEL" />
          </motion.div>

          <Chip
            icon={<ImageSearchRoundedIcon />}
            label={resolvedIndex >= 1 && !ready ? "AI ANALYSIS" : "PRODUCT FOUND"}
            size="small"
            sx={{
              position: "absolute",
              top: 12,
              right: 12,
              color: ready ? landingColors.cyan : landingColors.primary,
              bgcolor: "rgba(11,19,38,0.8)",
              backdropFilter: "blur(10px)",
              border: `1px solid ${ready ? "rgba(76,215,246,0.36)" : landingColors.borderStrong}`,
              "& .MuiChip-icon": { color: "inherit" },
            }}
          />

          <Stack
            direction="row"
            spacing={0.75}
            sx={{ position: "absolute", left: 12, right: 12, bottom: 12, flexWrap: "wrap" }}
          >
            <Typography sx={{ color: landingColors.text, fontSize: "0.75rem", fontWeight: 700, alignSelf: "center" }}>iPhone</Typography>
            {HERO_DEMO_PRODUCT.detections.map((detection, index) => (
              <Chip
                key={detection}
                label={detection}
                size="small"
                sx={{
                  opacity: detected ? 1 : 0,
                  transform: detected ? "translateY(0)" : "translateY(6px)",
                  transition: `opacity ${transitionDuration}s ease ${index * 90}ms, transform ${transitionDuration}s ease ${index * 90}ms`,
                  color: landingColors.text,
                  bgcolor: "rgba(11,19,38,0.82)",
                  border: `1px solid ${landingColors.border}`,
                  backdropFilter: "blur(8px)",
                }}
              />
            ))}
          </Stack>
        </Box>
      </Stack>

      <Stack spacing={1.25} sx={{ minWidth: 0, justifyContent: "space-between" }}>
        <DemoField
          label="TITLE"
          value={HERO_DEMO_PRODUCT.title}
          visible={titleReady}
          minHeight={78}
          typing={!prefersReducedMotion && resolvedStage.id === "title"}
          enhancedMotion
        />
        <DemoField
          label="DESCRIPTION"
          value={HERO_DEMO_PRODUCT.description}
          visible={descriptionReady}
          minHeight={112}
          typing={!prefersReducedMotion && resolvedStage.id === "description"}
          enhancedMotion
          multiline
        />
        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 1.25 }}>
          <DemoField label="CATEGORY" value={HERO_DEMO_PRODUCT.category} visible={categoryReady} minHeight={78} enhancedMotion />
          <DemoField label="CONDITION" value={HERO_DEMO_PRODUCT.condition} visible={conditionReady} minHeight={78} enhancedMotion revealDelay={100} />
        </Box>
        <DemoField label="SUGGESTED PRICE" value={HERO_DEMO_PRODUCT.price} visible={priceReady} minHeight={78} accent enhancedMotion />

        <Stack
          spacing={0.8}
          sx={{
            minHeight: 62,
            p: 1.4,
            borderRadius: 2.5,
            bgcolor: ready ? "rgba(76,215,246,0.09)" : "rgba(208,188,255,0.055)",
            border: `1px solid ${ready ? "rgba(76,215,246,0.28)" : landingColors.border}`,
            transition: `background-color ${transitionDuration}s ease, border-color ${transitionDuration}s ease`,
            position: "relative",
            overflow: "hidden",
            ...(optimizing && !prefersReducedMotion && {
              "&::after": {
                content: '""',
                position: "absolute",
                inset: 0,
                width: "42%",
                background: "linear-gradient(90deg, transparent, rgba(208,188,255,0.12), transparent)",
                animation: "optimizationShimmer 1.1s linear infinite",
              },
              "@keyframes optimizationShimmer": {
                from: { transform: "translate3d(-120%,0,0)" },
                to: { transform: "translate3d(340%,0,0)" },
              },
            }),
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            {ready ? (
              <motion.div initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.72 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}>
                <CheckCircleRoundedIcon sx={{ display: "block", color: landingColors.cyan, fontSize: 20 }} />
              </motion.div>
            ) : (
              <AutoAwesomeRoundedIcon sx={{ color: landingColors.primary, fontSize: 20 }} />
            )}
            <Typography sx={{ color: ready ? landingColors.cyan : landingColors.text, fontSize: "0.84rem", fontWeight: 750 }}>
              {ready ? "最適化済み・出品準備完了" : optimizing ? "売れやすい出品内容に最適化中…" : "AI listing workspace"}
            </Typography>
          </Stack>
          <Box sx={{ height: 4, overflow: "hidden", borderRadius: 99, bgcolor: "rgba(203,195,215,0.12)" }}>
            <motion.div
              initial={false}
              animate={{ scaleX: progressScale, opacity: progressOpacity }}
              transition={{
                scaleX: {
                  duration: !mounted || prefersReducedMotion
                    ? 0
                    : isDesktopMotion
                      ? resolvedStage.id === "reset"
                        ? 0.08
                        : HERO_DEMO_DESKTOP_PROGRESS_DURATION / 1000
                      : HERO_DEMO_MOBILE_PROGRESS_DURATION / 1000,
                  ease: "linear",
                },
                opacity: { duration: !mounted || prefersReducedMotion ? 0 : 0.38, ease: "easeOut" },
              }}
              style={{
                width: "100%",
                height: "100%",
                transformOrigin: "left",
                backgroundColor: ready ? landingColors.cyan : landingColors.primaryStrong,
              }}
              data-cycle={cycle}
            />
          </Box>
        </Stack>
      </Stack>
    </Box>
  );
}

function DetectionMarker({ top, left, label }: { top: string; left: string; label: string }) {
  return (
    <Box sx={{ position: "absolute", top, left, width: 54, height: 44, border: `1px solid ${landingColors.cyan}`, borderRadius: 1.5, boxShadow: "0 0 16px rgba(76,215,246,0.25)" }}>
      <Typography sx={{ position: "absolute", top: -16, left: 0, color: landingColors.cyan, fontSize: 9, fontWeight: 800, letterSpacing: "0.08em" }}>{label}</Typography>
    </Box>
  );
}

function DemoField({
  label,
  value,
  visible,
  minHeight,
  accent = false,
  multiline = false,
  typing = false,
  enhancedMotion = false,
  revealDelay = 0,
}: {
  label: string;
  value: string;
  visible: boolean;
  minHeight: number;
  accent?: boolean;
  multiline?: boolean;
  typing?: boolean;
  enhancedMotion?: boolean;
  revealDelay?: number;
}) {
  return (
    <Stack spacing={0.55} sx={{ minHeight, minWidth: 0, p: 1.35, borderRadius: 2.5, bgcolor: "rgba(34,42,61,0.72)", border: `1px solid ${landingColors.border}`, overflow: "hidden", transform: visible && accent && enhancedMotion ? "translate3d(0,-2px,0)" : "translate3d(0,0,0)", transition: `transform 420ms cubic-bezier(0.22, 1, 0.36, 1) ${revealDelay}ms` }}>
      <Typography sx={{ color: landingColors.primary, fontSize: "0.65rem", fontWeight: 800, letterSpacing: "0.1em" }}>{label}</Typography>
      <Box sx={{ position: "relative", minHeight: multiline ? 54 : 24, overflow: "hidden" }}>
        <Typography
          sx={{
            color: accent ? landingColors.cyan : landingColors.text,
            fontSize: accent ? { xs: "1.12rem", sm: "1.3rem" } : { xs: "0.8rem", sm: "0.88rem" },
            lineHeight: multiline ? 1.55 : 1.45,
            fontWeight: accent ? 780 : 620,
            opacity: visible ? 1 : 0,
            clipPath: visible ? "inset(0 0 0 0)" : "inset(0 100% 0 0)",
            transform: visible ? "translate3d(0,0,0)" : "translate3d(0,5px,0)",
            transition: enhancedMotion
              ? `opacity 360ms ease ${revealDelay}ms, transform 440ms cubic-bezier(0.22, 1, 0.36, 1) ${revealDelay}ms, clip-path 520ms ease ${revealDelay}ms`
              : "none",
            animation: typing
              ? `demoTyping ${enhancedMotion ? (multiline ? 0.86 : 0.62) : 1}s steps(${enhancedMotion ? (multiline ? 5 : 4) : 7}, end) both`
              : "none",
            "@keyframes demoTyping": {
              from: { clipPath: "inset(0 100% 0 0)" },
              to: { clipPath: "inset(0 0 0 0)" },
            },
            display: multiline ? "-webkit-box" : "block",
            WebkitLineClamp: multiline ? { xs: 2, sm: 3 } : "unset",
            WebkitBoxOrient: multiline ? "vertical" : "unset",
            overflow: "hidden",
          }}
        >
          {value}
        </Typography>
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            inset: "4px 0 auto",
            width: multiline ? "92%" : "68%",
            height: multiline ? 36 : 12,
            borderRadius: 1,
            opacity: visible ? 0 : 1,
            transform: visible ? "translate3d(8px,0,0)" : "translate3d(0,0,0)",
            transition: enhancedMotion
              ? `opacity 320ms ease ${revealDelay}ms, transform 420ms ease ${revealDelay}ms`
              : "none",
            background: "linear-gradient(90deg, rgba(203,195,215,0.06), rgba(203,195,215,0.13), rgba(203,195,215,0.06))",
          }}
        />
      </Box>
    </Stack>
  );
}
