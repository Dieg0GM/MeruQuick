"use client";

import { useMediaQuery, useTheme } from "@mui/material";
import { useEffect, useState } from "react";

import {
  HERO_DEMO_READY_INDEX,
  HERO_DEMO_STAGES,
} from "@/lib/landing/heroDemoScript";

export function useHeroDemoSequence() {
  const theme = useTheme();
  const desktopMediaMatches = useMediaQuery(theme.breakpoints.up("lg"), {
    defaultMatches: false,
  });
  const [mounted, setMounted] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [stageIndex, setStageIndex] = useState(0);
  const [cycle, setCycle] = useState(0);

  const isDesktopMotion = mounted && desktopMediaMatches;

  useEffect(() => {
    const reducedMotionQuery = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    );
    const updateReducedMotion = () => {
      setPrefersReducedMotion(reducedMotionQuery?.matches === true);
    };

    /* eslint-disable react-hooks/set-state-in-effect -- hydration must start from a deterministic unmounted snapshot */
    setMounted(true);
    updateReducedMotion();
    /* eslint-enable react-hooks/set-state-in-effect */

    reducedMotionQuery?.addEventListener?.("change", updateReducedMotion);
    return () => {
      reducedMotionQuery?.removeEventListener?.("change", updateReducedMotion);
    };
  }, []);

  useEffect(() => {
    if (!mounted || prefersReducedMotion) return;

    const stage = HERO_DEMO_STAGES[stageIndex] ?? HERO_DEMO_STAGES[0];
    const duration = isDesktopMotion ? stage.desktopDuration : stage.duration;
    const timer = window.setTimeout(() => {
      const next = (stageIndex + 1) % HERO_DEMO_STAGES.length;
      setStageIndex(next);
      if (next === 0) setCycle((currentCycle) => currentCycle + 1);
    }, duration);

    return () => {
      window.clearTimeout(timer);
    };
  }, [isDesktopMotion, mounted, prefersReducedMotion, stageIndex]);

  const resolvedIndex = prefersReducedMotion ? HERO_DEMO_READY_INDEX : stageIndex;

  return {
    stage: HERO_DEMO_STAGES[resolvedIndex] ?? HERO_DEMO_STAGES[0],
    stageIndex: resolvedIndex,
    prefersReducedMotion: Boolean(prefersReducedMotion),
    isDesktopMotion,
    cycle,
    mounted,
  };
}
