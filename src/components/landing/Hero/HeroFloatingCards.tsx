"use client";

import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import { Box, Stack, Typography, useMediaQuery, useTheme, type SxProps, type Theme } from "@mui/material";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { useEffect, type ReactNode } from "react";

import { useLocale } from "@/lib/i18n";

import { landingColors } from "../landingStyles";

interface FloatCardSpec {
  id: string;
  icon: ReactNode;
  value: string;
  label: string;
  accent: string;
  depth: number;
  boxSx: SxProps<Theme>;
}

/**
 * Depth layer of small floating info cards around the HeroDemo. Each card
 * drifts with the cursor (parallax at a per-card depth), bobs idly, and
 * fades/slides subtly on scroll. Purely decorative — `pointer-events: none`
 * so the HeroDemo keeps its own tilt interaction.
 */
export function HeroFloatingCards() {
  const theme = useTheme();
  const desktop = useMediaQuery(theme.breakpoints.up("lg"));
  const reduced = useReducedMotion() ?? false;
  const { messages } = useLocale();

  const specs: FloatCardSpec[] = [
    {
      id: "speed",
      icon: <BoltRoundedIcon />,
      value: messages.landing.heroBenefitsSpeed,
      label: messages.landing.heroBenefitsSpeedLabel,
      accent: landingColors.cyan,
      depth: 1,
      boxSx: { top: { xs: 10, lg: "-4%" }, left: { xs: 10, lg: "-6%" } },
    },
    {
      id: "seo",
      icon: <TrendingUpRoundedIcon />,
      value: messages.landing.heroBenefitsSeo,
      label: messages.landing.heroBenefitsSeoLabel,
      accent: landingColors.primary,
      depth: 1.6,
      boxSx: { display: { xs: "none", lg: "block" }, top: "7%", right: "-7%" },
    },
    {
      id: "langs",
      icon: <TranslateRoundedIcon />,
      value: messages.landing.heroBenefitsLangs,
      label: messages.landing.heroBenefitsLangsLabel,
      accent: landingColors.primaryStrong,
      depth: 2.2,
      boxSx: { display: { xs: "none", lg: "block" }, bottom: "-5%", right: "4%" },
    },
  ];

  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springX = useSpring(cursorX, { stiffness: 60, damping: 18, mass: 0.6 });
  const springY = useSpring(cursorY, { stiffness: 60, damping: 18, mass: 0.6 });

  useEffect(() => {
    if (!desktop || reduced) return;
    const onMove = (event: PointerEvent) => {
      cursorX.set((event.clientX / window.innerWidth - 0.5) * 2);
      cursorY.set((event.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [desktop, reduced, cursorX, cursorY]);

  const { scrollY } = useScroll();
  const layerY = useTransform(scrollY, [0, 500], [0, -36]);
  const layerOpacity = useTransform(scrollY, [0, 420], [1, 0.55]);

  return (
    <motion.div
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 2,
        pointerEvents: "none",
        ...(reduced ? {} : { y: layerY, opacity: layerOpacity }),
      }}
    >
      {specs.map((spec, index) => (
        <FloatingCard
          key={spec.id}
          spec={spec}
          index={index}
          springX={springX}
          springY={springY}
          reduced={reduced}
          desktop={desktop}
        />
      ))}
    </motion.div>
  );
}

function FloatingCard({
  spec,
  index,
  springX,
  springY,
  reduced,
  desktop,
}: {
  spec: FloatCardSpec;
  index: number;
  springX: MotionValue<number>;
  springY: MotionValue<number>;
  reduced: boolean;
  desktop: boolean;
}) {
  const x = useTransform(springX, [-1, 1], [-spec.depth * 9, spec.depth * 9]);
  const y = useTransform(springY, [-1, 1], [-spec.depth * 6, spec.depth * 6]);

  return (
    <Box sx={{ position: "absolute", ...spec.boxSx }}>
      <motion.div
        initial={reduced ? false : { opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay: 0.85 + index * 0.14 }}
        style={reduced ? undefined : { x, y }}
      >
        <motion.div
          animate={reduced || !desktop ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4.5 + index, repeat: Infinity, ease: "easeInOut" }}
        >
          <Stack
            direction="row"
            spacing={1.25}
            sx={{
              alignItems: "center",
              px: 1.5,
              py: 1,
              borderRadius: 2.5,
              bgcolor: "rgba(23,31,51,0.82)",
              border: `1px solid ${landingColors.borderStrong}`,
              backdropFilter: "blur(10px)",
              boxShadow:
                "0 16px 40px -18px rgba(0,0,0,0.7), inset 0 1px rgba(255,255,255,0.05)",
              whiteSpace: "nowrap",
            }}
          >
            <Box
              sx={{
                width: 30,
                height: 30,
                borderRadius: 2,
                display: "grid",
                placeItems: "center",
                color: spec.accent,
                bgcolor: `${spec.accent}14`,
                border: `1px solid ${spec.accent}30`,
                "& svg": { fontSize: 17 },
              }}
            >
              {spec.icon}
            </Box>
            <Stack spacing={0}>
              <Typography sx={{ color: landingColors.text, fontSize: "0.82rem", fontWeight: 700, lineHeight: 1.2 }}>
                {spec.value}
              </Typography>
              <Typography sx={{ color: landingColors.textMuted, fontSize: "0.7rem", lineHeight: 1.3 }}>
                {spec.label}
              </Typography>
            </Stack>
          </Stack>
        </motion.div>
      </motion.div>
    </Box>
  );
}
