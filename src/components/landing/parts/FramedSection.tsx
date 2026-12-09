"use client";

import { Box, type SxProps, type Theme } from "@mui/material";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";

import { rw } from "@/styles/theme";

interface FramedSectionProps {
  children: ReactNode;
  id?: string;
  theme?: "light" | "dark";
  borderTop?: boolean;
  borderBottom?: boolean;
  showProgress?: boolean;
  noPadding?: boolean;
  py?: number | string | Partial<Record<"xs" | "sm" | "md" | "lg" | "xl", number | string>>;
  innerSx?: SxProps<Theme>;
}

/**
 * Rollway technical blueprint frame: 1240px center column bounded by
 * 1px hairline rails, 7x7px corner crosshair nodes, and a 2px cyan
 * scroll-progress bar along the top edge.
 */
export function FramedSection({
  children,
  id,
  theme = "light",
  borderTop = true,
  borderBottom = false,
  showProgress = true,
  noPadding = false,
  py,
  innerSx,
}: FramedSectionProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const reduced = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const scaleX = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);

  const isDark = theme === "dark";
  const outerBg = isDark ? rw.ink : rw.canvas;
  const innerBg = isDark ? rw.ink : rw.paper;
  const hairline = isDark ? rw.hairlineDark : rw.hairline;
  const nodeBorder = isDark ? "rgba(255, 255, 255, 0.28)" : rw.hairlineStrong;

  return (
    <Box
      ref={containerRef}
      component="section"
      id={id}
      sx={{
        position: "relative",
        width: "100%",
        bgcolor: outerBg,
        color: isDark ? rw.onDark : rw.text,
        borderTop: borderTop ? `1px solid ${hairline}` : "none",
        borderBottom: borderBottom ? `1px solid ${hairline}` : "none",
      }}
    >
      <Box
        sx={[
          {
            position: "relative",
            width: "100%",
            maxWidth: rw.frameMax,
            mx: "auto",
            bgcolor: innerBg,
            borderInline: { xs: "none", md: `1px solid ${hairline}` },
            px: noPadding ? 0 : { xs: 2.5, sm: 6 },
            py: noPadding ? 0 : (py ?? { xs: 8, sm: 10, md: 12 }),
          },
          ...(Array.isArray(innerSx) ? innerSx : innerSx ? [innerSx] : []),
        ]}
      >
        {/* 7x7px corner crosshair nodes */}
        <Box
          aria-hidden
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            left: -4,
            top: -4,
            width: 7,
            height: 7,
            bgcolor: innerBg,
            border: `1px solid ${nodeBorder}`,
            zIndex: 2,
          }}
        />
        <Box
          aria-hidden
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            right: -4,
            top: -4,
            width: 7,
            height: 7,
            bgcolor: innerBg,
            border: `1px solid ${nodeBorder}`,
            zIndex: 2,
          }}
        />

        {/* 2px top-edge cyan scroll-progress line */}
        {showProgress ? (
          <Box
            aria-hidden
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: "2px",
              overflow: "hidden",
              pointerEvents: "none",
              zIndex: 1,
            }}
          >
            <motion.div
              style={{
                width: "100%",
                height: "100%",
                backgroundColor: rw.cyan,
                transformOrigin: "0% 50%",
                scaleX: reduced ? 1 : scaleX,
              }}
            />
          </Box>
        ) : null}

        {children}
      </Box>
    </Box>
  );
}
