"use client";

import { Box, type SxProps, type Theme } from "@mui/material";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { rw } from "@/styles/theme";

export const VIEWPORT_ONCE = { once: true, amount: 0.2 } as const;
export const VIEWPORT_GRID = { once: true, amount: "some" } as const;

const STAGGER_ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.985 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: rw.ease },
  },
};

const STAGGER_ITEM_REDUCED: Variants = {
  hidden: { opacity: 1, y: 0, scale: 1 },
  visible: { opacity: 1, y: 0, scale: 1 },
};

/**
 * Scroll-triggered entrance wrapper using Framer Motion whileInView.
 * Respects prefers-reduced-motion.
 */
export function ScrollReveal({
  children,
  delay = 0,
  y = 22,
  sx,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  sx?: SxProps<Theme>;
}) {
  const reduced = useReducedMotion() ?? false;

  return (
    <Box
      component={motion.div}
      initial={reduced ? false : { opacity: 0, y }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.55, delay, ease: rw.ease }}
      sx={sx}
    >
      {children}
    </Box>
  );
}

/**
 * Grid/flex container that staggers its StaggerItem children when entering view.
 */
export function StaggerContainer({
  children,
  stagger = 0.09,
  delayChildren = 0.04,
  sx,
}: {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
  sx?: SxProps<Theme>;
}) {
  const reduced = useReducedMotion() ?? false;

  const containerVariants: Variants = reduced
    ? { hidden: {}, visible: {} }
    : {
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      };

  return (
    <Box
      component={motion.div}
      variants={containerVariants}
      initial={reduced ? false : "hidden"}
      whileInView="visible"
      viewport={VIEWPORT_GRID}
      sx={sx}
    >
      {children}
    </Box>
  );
}

/**
 * Individual staggered item with optional subtle hover micro-interaction.
 */
export function StaggerItem({
  children,
  hoverLift = false,
  sx,
}: {
  children: ReactNode;
  hoverLift?: boolean;
  sx?: SxProps<Theme>;
}) {
  const reduced = useReducedMotion() ?? false;

  return (
    <Box
      component={motion.div}
      variants={reduced ? STAGGER_ITEM_REDUCED : STAGGER_ITEM_VARIANTS}
      whileHover={
        !reduced && hoverLift
          ? { y: -3, scale: 1.008, transition: { duration: 0.2, ease: rw.ease } }
          : undefined
      }
      sx={sx}
    >
      {children}
    </Box>
  );
}

/**
 * Progressive numeric count-up when entering the viewport.
 * Preserves non-numeric prefix/suffix and thousands separators (e.g. "60秒", "¥98,800", "38/40", "820ms").
 */
export function CountUpValue({
  value,
  duration = 1.15,
}: {
  value: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, VIEWPORT_ONCE);
  const reduced = useReducedMotion() ?? false;

  // Match the first integer or comma-formatted number in the string
  const match = value.match(/^([^0-9]*)([0-9][0-9,]*)(.*)$/);
  const hasNumber = Boolean(match);
  const prefix = match?.[1] ?? "";
  const rawNum = match?.[2] ?? "";
  const suffix = match?.[3] ?? "";
  const useCommas = rawNum.includes(",");
  const target = hasNumber ? Number.parseInt(rawNum.replaceAll(",", ""), 10) : 0;

  const [animatedValue, setAnimatedValue] = useState<string | null>(null);

  useEffect(() => {
    if (!hasNumber || reduced || Number.isNaN(target) || target === 0 || !inView) {
      return;
    }

    const controls = animate(0, target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const rounded = Math.round(latest);
        const formatted = useCommas ? rounded.toLocaleString("en-US") : String(rounded);
        setAnimatedValue(`${prefix}${formatted}${suffix}`);
      },
      onComplete: () => {
        setAnimatedValue(value);
      },
    });

    return () => controls.stop();
  }, [duration, hasNumber, inView, prefix, reduced, suffix, target, useCommas, value]);

  const display =
    !hasNumber || reduced || Number.isNaN(target) || target === 0
      ? value
      : (animatedValue ?? value);

  return (
    <span ref={ref} style={{ fontVariantNumeric: "tabular-nums" }}>
      {display}
    </span>
  );
}
