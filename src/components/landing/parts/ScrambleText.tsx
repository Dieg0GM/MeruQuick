"use client";

import { Box, type SxProps, type Theme } from "@mui/material";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { fontStacks } from "@/styles/theme";

const GLYPHS = "アイウエオカキクケコ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

interface ScrambleTextProps {
  text: string;
  sx?: SxProps<Theme>;
}

/**
 * Monospace hover text scramble (Rollway secondary CTA motif).
 * Respects `prefers-reduced-motion: reduce`.
 */
export function ScrambleText({ text, sx }: ScrambleTextProps) {
  const reduced = useReducedMotion() ?? false;
  const [display, setDisplay] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const trigger = () => {
    if (reduced) return;
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    let step = 0;
    const total = Math.max(text.length, 8);
    timerRef.current = window.setInterval(() => {
      step += 1;
      const progress = step / total;
      const resolvedCount = Math.floor(progress * text.length);
      const next = text
        .split("")
        .map((char, idx) => {
          if (char === " " || char === "·") return char;
          if (idx < resolvedCount) return char;
          return GLYPHS[(idx + step * 3) % GLYPHS.length] ?? char;
        })
        .join("");
      setDisplay(next);
      if (step >= total) {
        if (timerRef.current !== null) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplay(null);
      }
    }, 28);
  };

  return (
    <Box
      component="span"
      onMouseEnter={trigger}
      onFocus={trigger}
      sx={[
        {
          fontFamily: fontStacks.mono,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {display ?? text}
    </Box>
  );
}
