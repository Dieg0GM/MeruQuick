"use client";

import { Box, Stack } from "@mui/material";
import { AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { designTokens } from "@/styles/theme";
import { HERO_DEMO_SEQUENCE } from "@/lib/landing/heroDemoScript";

import { HeroDemoStepView } from "./HeroDemoStep";

/**
 * Cycling demo panel for the dark hero. Renders the 8 hard-coded
 * steps in `HERO_DEMO_SEQUENCE` and loops back to step 1 after
 * step 8. Each step is a small, self-contained card; the
 * transition is a quick fade + slight vertical slide.
 *
 * The component is decorative (`aria-hidden`). The parent renders
 * an equivalent text-only summary for assistive tech.
 *
 * Behavior:
 *  - When `prefers-reduced-motion: reduce` is set, the panel
 *    freezes on the first step and the cycle is disabled.
 *  - The cycle is a single setTimeout chain so a long task in
 *    another component does not desync the steps.
 */
export function HeroDemo() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    // The reduce flag can flip after mount; resetting the index
    // and (re)scheduling the cycle is a one-shot effect, not a
    // cascading render. Same pattern used in LocaleProvider.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (reduce) {
      setIndex(0);
      return () => undefined;
    }
    const total = HERO_DEMO_SEQUENCE.length;
    const handle = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % total);
    }, designTokens.motion.durationCycle);
    return () => {
      window.clearTimeout(handle);
    };
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [index, reduce]);

  const current = HERO_DEMO_SEQUENCE[index] ?? HERO_DEMO_SEQUENCE[0];

  return (
    <Stack
      spacing={1.5}
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: "100%",
        p: { xs: 2, sm: 2.5 },
        borderRadius: `${designTokens.radiusPanel}px`,
        bgcolor: "background.paper",
        boxShadow: "0 8px 24px -12px rgba(15, 18, 36, 0.12)",
        border: 1,
        borderColor: "divider",
        minHeight: { xs: 240, sm: 280 },
        overflow: "hidden",
      }}
    >
      <DemoHeader />
      <Box
        sx={{
          position: "relative",
          width: "100%",
          minWidth: 0,
          minHeight: { xs: 168, sm: 200 },
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <StepView key={current?.id} step={current} />
        </AnimatePresence>
      </Box>
      <DemoStepper index={index} />
    </Stack>
  );
}

// Local wrapper to keep the typing tight (the step type comes
// from the readonly tuple; HeroDemoStepView expects a non-null
// HeroDemoStep).
function StepView({
  step,
}: {
  step: (typeof HERO_DEMO_SEQUENCE)[number] | undefined;
}) {
  if (!step) return null;
  return <HeroDemoStepView step={step} />;
}

function DemoHeader() {
  return (
    <Stack
      direction="row"
      spacing={0.75}
      sx={{ alignItems: "center" }}
    >
      <Box
        aria-hidden
        sx={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          bgcolor: "error.500",
          boxShadow: "0 0 0 2px rgba(239,68,68,0.18)",
        }}
      />
      <Box
        aria-hidden
        sx={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          bgcolor: "warning.500",
          boxShadow: "0 0 0 2px rgba(245,158,11,0.18)",
        }}
      />
      <Box
        aria-hidden
        sx={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          bgcolor: "success.500",
          boxShadow: "0 0 0 2px rgba(16,185,129,0.18)",
        }}
      />
      <Box sx={{ flexGrow: 1 }} />
      <Box
        aria-hidden
        sx={{
          fontSize: 11,
          color: "text.secondary",
          letterSpacing: "0.04em",
          fontWeight: 600,
        }}
      >
        MeruQuick
      </Box>
    </Stack>
  );
}

function DemoStepper({ index }: { index: number }) {
  const total = HERO_DEMO_SEQUENCE.length;
  return (
    <Stack
      direction="row"
      spacing={0.5}
      sx={{ alignItems: "center" }}
    >
      {Array.from({ length: total }).map((_, i) => {
        const active = i === index;
        return (
          <Box
            key={i}
            aria-hidden
            sx={{
              flex: 1,
              height: 3,
              borderRadius: 999,
              bgcolor: active ? "primary.main" : "grey.200",
              transition: `background-color ${designTokens.motion.durationBase}ms ${designTokens.motion.easingStandard}`,
            }}
          />
        );
      })}
    </Stack>
  );
}
