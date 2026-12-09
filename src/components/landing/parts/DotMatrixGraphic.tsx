"use client";

import { Box, Stack, Typography } from "@mui/material";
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

// 5x5 pixel bitmap font for Rollway-style dot-matrix compliance badges
const PIXEL_FONT: Record<string, number[]> = {
  "0": [0b01110, 0b10011, 0b10101, 0b11001, 0b01110],
  "%": [0b11001, 0b11010, 0b00100, 0b01011, 0b10011],
  "M": [0b10001, 0b11011, 0b10101, 0b10001, 0b10001],
  "A": [0b01110, 0b10001, 0b11111, 0b10001, 0b10001],
  "R": [0b11110, 0b10001, 0b11110, 0b10100, 0b10011],
  "K": [0b10001, 0b10010, 0b11100, 0b10010, 0b10001],
  "W": [0b10001, 0b10001, 0b10101, 0b11011, 0b10001],
  "E": [0b11111, 0b10000, 0b11110, 0b10000, 0b11111],
  "B": [0b11110, 0b10001, 0b11110, 0b10001, 0b11110],
  "P": [0b11110, 0b10001, 0b11110, 0b10000, 0b10000],
  "N": [0b10001, 0b11001, 0b10101, 0b10011, 0b10001],
  "O": [0b01110, 0b10001, 0b10001, 0b10001, 0b01110],
  "D": [0b11100, 0b10010, 0b10001, 0b10010, 0b11100],
  " ": [0b00000, 0b00000, 0b00000, 0b00000, 0b00000],
};

function isPixelTextLit(word: string, col: number, row: number, startCol: number, startRow: number): boolean {
  const localRow = row - startRow;
  if (localRow < 0 || localRow >= 5) return false;
  const relCol = col - startCol;
  if (relCol < 0) return false;
  const charIndex = Math.floor(relCol / 6);
  const bitCol = relCol % 6;
  if (bitCol === 5 || charIndex >= word.length) return false;
  const ch = word[charIndex] ?? " ";
  const glyph = PIXEL_FONT[ch];
  if (!glyph) return false;
  const mask = glyph[localRow] ?? 0;
  return Boolean((mask >> (4 - bitCol)) & 1);
}

export function DotMatrixGraphic({ variant }: DotMatrixGraphicProps) {
  const reduced = useReducedMotion() ?? false;

  if (variant === "analyze") {
    // Deep #060A14 dark capsule/scanner UI screen matching Rollway Sec 1
    const cols = 30;
    const rows = 14;
    return (
      <Box
        aria-hidden
        sx={{
          width: "100%",
          height: 204,
          bgcolor: rw.ink,
          border: `1px solid ${rw.ink}`,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg viewBox={`0 0 ${cols * 10} ${rows * 10}`} width="100%" height="146">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const inCapsule =
                r >= 2 &&
                r <= 11 &&
                c >= 4 &&
                c <= 25 &&
                !(
                  (r === 2 || r === 11) &&
                  (c === 4 || c === 25)
                );
              const isFocusKnob = r >= 4 && r <= 9 && c >= 18 && c <= 22;
              const isReticle =
                ((r === 3 || r === 10) && (c === 6 || c === 7 || c === 22 || c === 23)) ||
                ((c === 6 || c === 23) && (r === 4 || r === 9));
              const fill = isFocusKnob
                ? "#FFFFFF"
                : inCapsule
                  ? rw.cyan
                  : isReticle
                    ? rw.cyan
                    : "rgba(255, 255, 255, 0.08)";
              return (
                <circle
                  key={`${r}-${c}`}
                  cx={c * 10 + 5}
                  cy={r * 10 + 5}
                  r={inCapsule || isFocusKnob ? 3 : 2}
                  fill={fill}
                  opacity={isFocusKnob ? 1 : inCapsule ? 0.92 : 0.7}
                />
              );
            }),
          )}
        </svg>
        <Box
          sx={{
            position: "absolute",
            bottom: 12,
            left: 12,
            px: 1.25,
            py: 0.5,
            bgcolor: "#0D1426",
            border: "1px solid rgba(255,255,255,0.12)",
            fontFamily: fontStacks.mono,
            fontSize: "0.6875rem",
            letterSpacing: "0.04em",
            color: "rgba(255,255,255,0.88)",
          }}
        >
          vision-v2 · 8 photos · webp
        </Box>
      </Box>
    );
  }

  if (variant === "generate") {
    // Deep #060A14 dark progressive scatter/rollout matrix matching Rollway Sec 1 col 2
    const cols = 30;
    const rows = 14;
    const litCoords = new Set([
      "2-11", "4-9", "5-14", "6-11", "7-17", "8-15", "9-12", "10-7",
      "3-19", "6-21", "8-24", "4-22", "10-20", "7-6",
    ]);
    return (
      <Box
        aria-hidden
        sx={{
          width: "100%",
          height: 204,
          bgcolor: rw.ink,
          border: `1px solid ${rw.ink}`,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg viewBox={`0 0 ${cols * 10} ${rows * 10}`} width="100%" height="146">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const isLit = litCoords.has(`${r}-${c}`);
              const isTitleBand = r === 3 && c >= 5 && c <= 17;
              const isDescBand = (r === 6 || r === 7) && c >= 5 && c <= 23;
              const fill = isLit
                ? rw.cyan
                : isTitleBand
                  ? "#FFFFFF"
                  : isDescBand
                    ? "rgba(31, 209, 249, 0.36)"
                    : "rgba(255, 255, 255, 0.08)";
              return (
                <circle
                  key={`${r}-${c}`}
                  cx={c * 10 + 5}
                  cy={r * 10 + 5}
                  r={isLit || isTitleBand ? 2.8 : 2}
                  fill={fill}
                />
              );
            }),
          )}
        </svg>
        <Box
          sx={{
            position: "absolute",
            bottom: 12,
            left: 12,
            px: 1.25,
            py: 0.5,
            bgcolor: "#0D1426",
            border: "1px solid rgba(255,255,255,0.12)",
            fontFamily: fontStacks.mono,
            fontSize: "0.6875rem",
            letterSpacing: "0.04em",
            color: "rgba(255,255,255,0.88)",
          }}
        >
          mercari · 40/40 · 1000/1000
        </Box>
      </Box>
    );
  }

  if (variant === "regenerate") {
    // Deep #060A14 dark instant 1-field refresh stream matching Rollway Sec 1 col 3
    const cols = 30;
    const rows = 14;
    return (
      <Box
        aria-hidden
        sx={{
          width: "100%",
          height: 204,
          bgcolor: rw.ink,
          border: `1px solid ${rw.ink}`,
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg viewBox={`0 0 ${cols * 10} ${rows * 10}`} width="100%" height="146">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const isBeam = r === 9 && c >= 2 && c <= 15;
              const isLocked = (r === 4 || r === 6) && c >= 4 && c <= 20;
              const fill = isBeam
                ? rw.cyan
                : isLocked
                  ? "rgba(255,255,255,0.28)"
                  : "rgba(255, 255, 255, 0.08)";
              return (
                <circle
                  key={`${r}-${c}`}
                  cx={c * 10 + 5}
                  cy={r * 10 + 5}
                  r={isBeam ? 2.9 : 2}
                  fill={fill}
                />
              );
            }),
          )}
        </svg>
        <Box
          sx={{
            position: "absolute",
            bottom: 12,
            left: 12,
            px: 1.25,
            py: 0.5,
            bgcolor: "#0D1426",
            border: "1px solid rgba(255,255,255,0.12)",
            fontFamily: fontStacks.mono,
            fontSize: "0.6875rem",
            letterSpacing: "0.04em",
            color: "rgba(255,255,255,0.88)",
          }}
        >
          regen · 1 field in 0.4s
        </Box>
      </Box>
    );
  }

  if (variant === "chart") {
    return (
      <Box
        aria-hidden
        sx={{
          width: "100%",
          bgcolor: "#050914",
          border: `1px solid ${rw.hairlineDark}`,
          p: 2,
        }}
      >
        <Box sx={{ position: "relative", height: 175 }}>
          <svg viewBox="0 0 420 150" width="100%" height="100%" preserveAspectRatio="none">
            {[30, 68, 106].map((y) => (
              <line
                key={y}
                x1="0"
                y1={y}
                x2="420"
                y2={y}
                stroke="rgba(255,255,255,0.06)"
              />
            ))}
            <line
              x1="0"
              y1="54"
              x2="420"
              y2="54"
              stroke="rgba(180, 166, 255, 0.45)"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
            <text
              x="414"
              y="47"
              textAnchor="end"
              fill="rgba(255,255,255,0.42)"
              fontSize="9"
              fontFamily="monospace"
            >
              completeness threshold
            </text>
            {/* Baseline curve */}
            <path
              d="M 10 116 C 90 112, 160 118, 220 108 C 280 98, 350 112, 410 106"
              fill="none"
              stroke={rw.lavender}
              strokeWidth="2"
              opacity="0.8"
            />
            {/* AI Guard quality curve */}
            <motion.path
              d="M 10 124 C 80 120, 140 94, 210 86 C 270 78, 325 36, 410 24"
              fill="none"
              stroke={rw.cyan}
              strokeWidth="2.5"
              initial={reduced ? false : { pathLength: 0 }}
              whileInView={reduced ? undefined : { pathLength: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1, ease: rw.ease }}
            />
            <circle cx="210" cy="86" r="4" fill="#FFB869" />
            <circle cx="410" cy="24" r="4.5" fill={rw.cyan} />
          </svg>
        </Box>
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            pt: 1,
            borderTop: "1px solid rgba(255,255,255,0.08)",
            fontFamily: fontStacks.mono,
            fontSize: "0.625rem",
            color: "rgba(255,255,255,0.42)",
          }}
        >
          <span>01:UPLOAD</span>
          <span>02:AI SCAN</span>
          <span>03:VERIFY</span>
          <span>04:READY</span>
        </Stack>
      </Box>
    );
  }

  if (variant === "badge-cyan" || variant === "badge-lavender" || variant === "badge-mint") {
    const cols = 38;
    const rows = 17;
    const word = variant === "badge-cyan" ? "0% AD" : variant === "badge-lavender" ? "WEBP" : "ANON";
    const accent = variant === "badge-cyan" ? rw.cyan : variant === "badge-lavender" ? rw.lavender : rw.mint;
    const textWidthCols = word.length * 6 - 1;
    const startCol = Math.floor((cols - textWidthCols) / 2);
    const startRow = variant === "badge-lavender" ? 8 : 6;

    return (
      <Box
        aria-hidden
        sx={{
          width: "100%",
          height: 156,
          bgcolor: "#050914",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg viewBox={`0 0 ${cols * 7} ${rows * 7}`} width="266" height="119">
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              let inOutline = false;
              if (variant === "badge-cyan") {
                inOutline =
                  ((r === 1 || r === rows - 2) && c >= 2 && c <= cols - 3) ||
                  ((c === 2 || c === cols - 3) && r >= 1 && r <= rows - 2);
              } else if (variant === "badge-lavender") {
                const dx = (c - (cols - 1) / 2) / 16;
                const dy = (r - (rows - 2)) / 13.5;
                const rad = Math.hypot(dx, dy);
                inOutline = (rad >= 0.9 && rad <= 1.05) || (r === rows - 2 && c >= 2 && c <= cols - 3);
              } else {
                const center = (cols - 1) / 2;
                const roof = r >= 1 && r <= 5 && Math.abs(Math.abs(c - center) - (r - 1) * 3.8) <= 1.25;
                const base =
                  ((c === 3 || c === cols - 4) && r >= 5 && r <= rows - 2) ||
                  (r === rows - 2 && c >= 3 && c <= cols - 4);
                inOutline = roof || base;
              }

              const inText = isPixelTextLit(word, c, r, startCol, startRow);
              return (
                <circle
                  key={`${r}-${c}`}
                  cx={c * 7 + 3.5}
                  cy={r * 7 + 3.5}
                  r={inOutline || inText ? 2 : 1.3}
                  fill={inOutline || inText ? accent : "rgba(255,255,255,0.06)"}
                />
              );
            }),
          )}
        </svg>
      </Box>
    );
  }

  // Giant bright white/ice dot-matrix wordmark over the cyan footer canvas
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
      <Typography
        component="div"
        sx={{
          fontFamily: fontStacks.sans,
          fontWeight: 700,
          fontSize: "clamp(58px, 14vw, 198px)",
          lineHeight: 0.9,
          letterSpacing: "-0.055em",
          color: "transparent",
          textAlign: "center",
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.88) 2px, transparent 2.3px)",
          backgroundSize: "6px 6px",
          WebkitBackgroundClip: "text",
          backgroundClip: "text",
          whiteSpace: "nowrap",
        }}
      >
        meruquick
      </Typography>
    </Box>
  );
}
