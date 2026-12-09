"use client";

import { Box } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";

import { fontStacks, rw } from "@/styles/theme";

type GraphicVariant =
  | "analyze"
  | "generate"
  | "regenerate"
  | "chart"
  | "wordmark"
  | "badge-cyan"
  | "badge-lavender"
  | "badge-mint";

interface DotMatrixGraphicProps {
  variant: GraphicVariant;
}

const DOT_STEP = 10;

export function DotMatrixGraphic({ variant }: DotMatrixGraphicProps) {
  const reduced = useReducedMotion() ?? false;

  if (variant === "analyze") {
    // Photo scan matrix: outer viewfinder frame + highlighted cyan object block
    const cols = 19;
    const rows = 10;
    return (
      <Box
        aria-hidden
        sx={{
          width: "100%",
          height: 128,
          bgcolor: rw.canvas,
          border: `1px solid ${rw.hairline}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <svg viewBox={`0 0 ${cols * DOT_STEP} ${rows * DOT_STEP}`} width="190" height="100">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const isCorner =
                (r <= 1 || r >= rows - 2) && (c <= 1 || c >= cols - 2);
              const isSubject = c >= 6 && c <= 12 && r >= 2 && r <= 7;
              const isScanLine = r === 4 && c >= 4 && c <= 14;
              const fill = isScanLine
                ? rw.cyan
                : isSubject
                  ? rw.ink
                  : isCorner
                    ? rw.cyanText
                    : rw.hairlineStrong;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={c * DOT_STEP + 2}
                  y={r * DOT_STEP + 2}
                  width={4}
                  height={4}
                  fill={fill}
                  opacity={isSubject || isScanLine || isCorner ? 1 : 0.45}
                />
              );
            }),
          )}
        </svg>
        <Box
          sx={{
            position: "absolute",
            bottom: 8,
            right: 10,
            fontFamily: fontStacks.mono,
            fontSize: "0.625rem",
            letterSpacing: "0.08em",
            color: rw.cyanText,
            bgcolor: rw.paper,
            px: 0.75,
            py: 0.25,
            border: `1px solid ${rw.hairline}`,
          }}
        >
          WEBP · 1600PX
        </Box>
      </Box>
    );
  }

  if (variant === "generate") {
    // Structured listing matrix: title bar (40), divider, description bars (1000)
    const cols = 19;
    const rows = 10;
    return (
      <Box
        aria-hidden
        sx={{
          width: "100%",
          height: 128,
          bgcolor: rw.canvas,
          border: `1px solid ${rw.hairline}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <svg viewBox={`0 0 ${cols * DOT_STEP} ${rows * DOT_STEP}`} width="190" height="100">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const isTitleRow = r === 1 && c >= 2 && c <= 13;
              const isBodyRow =
                (r === 4 && c >= 2 && c <= 16) ||
                (r === 5 && c >= 2 && c <= 15) ||
                (r === 6 && c >= 2 && c <= 11);
              const isTagRow =
                r === 8 &&
                ((c >= 2 && c <= 5) || (c >= 7 && c <= 10) || (c >= 12 && c <= 15));
              const fill = isTitleRow
                ? rw.ink
                : isTagRow
                  ? rw.cyan
                  : isBodyRow
                    ? rw.textSecondary
                    : rw.hairline;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={c * DOT_STEP + 2}
                  y={r * DOT_STEP + 2}
                  width={4}
                  height={4}
                  fill={fill}
                />
              );
            }),
          )}
        </svg>
        <Box
          sx={{
            position: "absolute",
            bottom: 8,
            right: 10,
            fontFamily: fontStacks.mono,
            fontSize: "0.625rem",
            letterSpacing: "0.08em",
            color: rw.text,
            bgcolor: rw.cyan,
            px: 0.75,
            py: 0.25,
          }}
        >
          40 / 1000 CHARS
        </Box>
      </Box>
    );
  }

  if (variant === "regenerate") {
    // Partial field swap matrix: locked bars + single active cyan row
    const cols = 19;
    const rows = 10;
    return (
      <Box
        aria-hidden
        sx={{
          width: "100%",
          height: 128,
          bgcolor: rw.canvas,
          border: `1px solid ${rw.hairline}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <svg viewBox={`0 0 ${cols * DOT_STEP} ${rows * DOT_STEP}`} width="190" height="100">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const isActiveBand = (r === 2 || r === 3) && c >= 2 && c <= 15;
              const isLocked = (r === 6 || r === 8) && c >= 2 && c <= 12;
              const fill = isActiveBand
                ? rw.cyan
                : isLocked
                  ? rw.ink
                  : rw.hairline;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={c * DOT_STEP + 2}
                  y={r * DOT_STEP + 2}
                  width={4}
                  height={4}
                  fill={fill}
                  opacity={isActiveBand || isLocked ? 1 : 0.7}
                />
              );
            }),
          )}
        </svg>
        <Box
          sx={{
            position: "absolute",
            bottom: 8,
            right: 10,
            fontFamily: fontStacks.mono,
            fontSize: "0.625rem",
            letterSpacing: "0.08em",
            color: "#FFFFFF",
            bgcolor: rw.ink,
            px: 0.75,
            py: 0.25,
          }}
        >
          1-FIELD REGEN
        </Box>
      </Box>
    );
  }

  if (variant === "chart") {
    // AI Check quality & missing-field chart on dark surface
    return (
      <Box
        aria-hidden
        sx={{
          width: "100%",
          height: 170,
          position: "relative",
          bgcolor: "#03060D",
          border: `1px solid ${rw.hairlineDark}`,
          p: 1.5,
        }}
      >
        <svg viewBox="0 0 420 135" width="100%" height="100%" preserveAspectRatio="none">
          {[28, 62, 96].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="420"
              y2={y}
              stroke="rgba(255,255,255,0.07)"
              strokeDasharray="3 4"
            />
          ))}
          {/* Threshold reference line */}
          <line
            x1="0"
            y1="52"
            x2="420"
            y2="52"
            stroke="rgba(255,184,105,0.55)"
            strokeWidth="1"
            strokeDasharray="5 4"
          />
          <motion.polyline
            fill="none"
            stroke={rw.cyan}
            strokeWidth="2.5"
            points="8,110 68,94 128,74 188,82 248,46 308,34 368,24 412,20"
            initial={reduced ? false : { pathLength: 0 }}
            whileInView={reduced ? undefined : { pathLength: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.1, ease: rw.ease }}
          />
          {[
            { cx: 188, cy: 82, warn: true },
            { cx: 248, cy: 46, warn: false },
            { cx: 368, cy: 24, warn: false },
          ].map((pt, i) => (
            <rect
              key={i}
              x={pt.cx - 4}
              y={pt.cy - 4}
              width={8}
              height={8}
              fill={pt.warn ? "#FFB869" : rw.cyan}
            />
          ))}
        </svg>
      </Box>
    );
  }

  if (variant === "badge-cyan" || variant === "badge-lavender" || variant === "badge-mint") {
    const accent =
      variant === "badge-cyan"
        ? rw.cyan
        : variant === "badge-lavender"
          ? rw.lavender
          : rw.mint;
    const cols = 13;
    const rows = 9;
    return (
      <Box
        aria-hidden
        sx={{
          width: "100%",
          height: 112,
          bgcolor: "#0B111F",
          border: `1px solid ${rw.hairlineDark}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg viewBox={`0 0 ${cols * 10} ${rows * 10}`} width="130" height="90">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const dist = Math.abs(c - 6) + Math.abs(r - 4);
              const inCore = dist <= 3;
              const inRing = dist === 4;
              return (
                <rect
                  key={`${r}-${c}`}
                  x={c * 10 + 2}
                  y={r * 10 + 2}
                  width={4}
                  height={4}
                  fill={inCore ? accent : inRing ? "rgba(255,255,255,0.35)" : "rgba(255,255,255,0.08)"}
                />
              );
            }),
          )}
        </svg>
      </Box>
    );
  }

  // Giant MERUQUICK dot-matrix wordmark for the cyan footer
  return (
    <Box
      aria-hidden
      sx={{
        width: "100%",
        overflow: "hidden",
        pt: { xs: 3, md: 5 },
        userSelect: "none",
      }}
    >
      <Box
        sx={{
          fontFamily: fontStacks.mono,
          fontWeight: 600,
          fontSize: "clamp(48px, 13.5vw, 178px)",
          lineHeight: 0.88,
          letterSpacing: "-0.04em",
          color: "transparent",
          textAlign: "center",
          backgroundImage:
            "radial-gradient(rgba(6, 10, 20, 0.88) 1.8px, transparent 2px)",
          backgroundSize: "5px 5px",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          whiteSpace: "nowrap",
        }}
      >
        MERUQUICK
      </Box>
    </Box>
  );
}
