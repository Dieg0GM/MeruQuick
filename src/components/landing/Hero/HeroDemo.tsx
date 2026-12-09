"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { Box, Chip, Stack, Typography } from "@mui/material";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { PointerEvent } from "react";

import { landingColors } from "../landingStyles";
import { HeroDemoStepView } from "./HeroDemoStep";
import { useHeroDemoSequence } from "./useHeroDemoSequence";

export function HeroDemo() {
  const sequence = useHeroDemoSequence();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 110, damping: 22, mass: 0.7 });
  const smoothY = useSpring(pointerY, { stiffness: 110, damping: 22, mass: 0.7 });
  const rotateY = useTransform(smoothX, [-1, 1], [-2.2, 2.2]);
  const rotateX = useTransform(smoothY, [-1, 1], [2, -2]);
  const shiftX = useTransform(smoothX, [-1, 1], [-4, 4]);
  const shiftY = useTransform(smoothY, [-1, 1], [-3, 3]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!sequence.isDesktopMotion || sequence.prefersReducedMotion) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const resetPointer = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      style={{
        width: "100%",
        maxWidth: 720,
        marginInline: "auto",
        minWidth: 0,
        rotateX,
        rotateY,
        x: shiftX,
        y: shiftY,
        transformPerspective: 1200,
        transformStyle: "preserve-3d",
      }}
    >
      <Box
        aria-label="MeruQuickの商品画像分析から出品準備完了までのデモ"
        sx={{ position: "relative", width: "100%", minWidth: 0 }}
      >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: "-9% -10%",
          borderRadius: "44%",
          background:
            "linear-gradient(135deg, rgba(160,120,255,0.28), rgba(76,215,246,0.12))",
          filter: "blur(62px)",
          opacity: 0.75,
          pointerEvents: "none",
        }}
      />
      <motion.div
        aria-hidden
        style={{
          position: "absolute",
          width: 220,
          height: 220,
          right: "5%",
          top: "12%",
          x: shiftX,
          y: shiftY,
          borderRadius: "50%",
          background: "rgba(76,215,246,0.1)",
          filter: "blur(46px)",
          opacity: sequence.isDesktopMotion && !sequence.prefersReducedMotion ? 1 : 0,
          pointerEvents: "none",
        }}
      />
      <Stack
        sx={{
          position: "relative",
          minHeight: { xs: 620, sm: 660, lg: 690 },
          overflow: "hidden",
          borderRadius: { xs: 4, sm: 5 },
          bgcolor: "rgba(13, 21, 40, 0.96)",
          border: `1px solid ${landingColors.borderStrong}`,
          boxShadow:
            "0 42px 110px -38px rgba(0,0,0,0.9), inset 0 1px rgba(255,255,255,0.07)",
        }}
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{
            minHeight: 58,
            px: { xs: 2, sm: 2.75 },
            alignItems: "center",
            borderBottom: `1px solid ${landingColors.border}`,
            bgcolor: "rgba(255,255,255,0.018)",
          }}
        >
          {[landingColors.amber, landingColors.primaryStrong, landingColors.cyan].map(
            (color) => (
              <Box
                key={color}
                aria-hidden
                sx={{ width: 9, height: 9, borderRadius: "50%", bgcolor: color }}
              />
            ),
          )}
          <Typography
            sx={{
              pl: 0.5,
              color: landingColors.textMuted,
              fontSize: { xs: "0.78rem", sm: "0.875rem" },
              fontWeight: 650,
              letterSpacing: "0.04em",
            }}
          >
            MERUQUICK STUDIO
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <motion.div
            animate={sequence.isDesktopMotion && !sequence.prefersReducedMotion ? { opacity: [0.82, 1, 0.82], scale: [1, 1.018, 1] } : { opacity: 1, scale: 1 }}
            transition={sequence.isDesktopMotion && !sequence.prefersReducedMotion ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" } : { duration: 0 }}
          >
            <Chip
              icon={<AutoAwesomeRoundedIcon />}
              label="AI ASSIST"
              size="small"
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                color: landingColors.primary,
                bgcolor: "rgba(208,188,255,0.08)",
                border: `1px solid ${landingColors.borderStrong}`,
                "& .MuiChip-icon": { color: landingColors.primary },
              }}
            />
          </motion.div>
        </Stack>

        <motion.div
          animate={{
            opacity: sequence.stage.id === "reset" ? (sequence.isDesktopMotion ? 0.74 : 0.28) : 1,
            scale: sequence.stage.id === "reset" && sequence.isDesktopMotion ? 0.996 : 1,
          }}
          transition={{ duration: sequence.prefersReducedMotion ? 0 : sequence.isDesktopMotion ? 0.6 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          style={{ flex: 1, display: "flex", minHeight: 0 }}
        >
          <HeroDemoStepView {...sequence} />
        </motion.div>
      </Stack>
      </Box>
    </motion.div>
  );
}
