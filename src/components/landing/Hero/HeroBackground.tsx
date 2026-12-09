"use client";

import { Box } from "@mui/material";

/**
 * Decorative background for the dark hero. Pure CSS + a single
 * inline SVG silhouette (a faint wireframe of stacked product
 * cards) so the page stays cheap. No network, no images.
 *
 * The visual layers, from bottom to top:
 *  1. Base gradient: night.900 → night.800 → night.700.
 *  2. Two soft glow blobs (indigo top-left, violet top-right).
 *  3. A faint cyan accent at the bottom-center.
 *  4. Inline SVG silhouette of three stacked product cards.
 *  5. Very subtle dotted grid (masked) and noise (alpha 0.04).
 *
 * All layers are `aria-hidden`; the hero is presentational.
 */
export function HeroBackground() {
  return (
    <Box
      aria-hidden
      sx={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        borderRadius: "inherit",
      }}
    >
      {/* Base gradient */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(120% 90% at 0% 0%, #141833 0%, transparent 55%)," +
            "radial-gradient(120% 90% at 100% 0%, #1B2046 0%, transparent 60%)," +
            "linear-gradient(180deg, #0A0B1E 0%, #0E1124 60%, #0A0B1E 100%)",
        }}
      />

      {/* Soft gradient background for light theme */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(135deg, #EEF0FE 0%, #F5F1FE 50%, #FFFFFF 100%)",
        }}
      />

      {/* Subtle dotted grid */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(99, 102, 241, 0.06) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
          opacity: 0.4,
        }}
      />

      {/* Soft noise via tiny inline SVG (alpha 0.02) */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          opacity: 0.02,
          mixBlendMode: "overlay",
        }}
      >
        <svg width="100%" height="100%" aria-hidden>
          <filter id="heroNoise">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.9"
              numOctaves="2"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#heroNoise)" />
        </svg>
      </Box>

      {/* Light subtle glows */}
      <Box
        sx={{
          position: "absolute",
          top: "-20%",
          left: "-10%",
          width: { xs: 400, md: 600 },
          height: { xs: 400, md: 600 },
          borderRadius: "50%",
          background:
            "radial-gradient(closest-side, rgba(99, 102, 241, 0.15), rgba(99, 102, 241, 0) 70%)",
          filter: "blur(16px)",
          opacity: 0.4,
        }}
      />

      <Box
        sx={{
          position: "absolute",
          bottom: "-15%",
          right: "-8%",
          width: { xs: 350, md: 500 },
          height: { xs: 350, md: 500 },
          borderRadius: "50%",
          background:
            "radial-gradient(closest-side, rgba(139, 92, 246, 0.12), rgba(139, 92, 246, 0) 70%)",
          filter: "blur(14px)",
          opacity: 0.3,
        }}
      />

      {/* Top inner highlight */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
          borderRadius: "inherit",
        }}
      />
    </Box>
  );
}
