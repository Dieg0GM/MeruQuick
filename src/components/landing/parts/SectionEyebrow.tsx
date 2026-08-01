"use client";

import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface SectionEyebrowProps {
  children: ReactNode;
  /**
   * "dark" = on a dark surface (hero, cover designer teaser).
   * "light" = on a light surface (default). Defaults to "light".
   */
  tone?: "dark" | "light";
}

/**
 * Small primitive for section eyebrows. Mirrors the
 * `Typography variant="overline" color="primary"` used inside
 * `<Section>`, but adds a "dark" tone for use over the night
 * hero background where primary indigo disappears.
 */
export function SectionEyebrow({ children, tone = "light" }: SectionEyebrowProps) {
  const isDark = tone === "dark";
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 0.75,
      }}
    >
      <Box
        aria-hidden
        sx={{
          width: 16,
          height: 1.5,
          borderRadius: 1,
          background: isDark
            ? "linear-gradient(90deg, rgba(165, 180, 252, 0) 0%, rgba(165, 180, 252, 0.85) 100%)"
            : "linear-gradient(90deg, rgba(79, 70, 229, 0) 0%, rgba(79, 70, 229, 0.85) 100%)",
        }}
      />
      <Typography
        variant="overline"
        sx={{
          fontSize: "0.6875rem",
          fontWeight: 700,
          letterSpacing: "0.10em",
          color: isDark ? "rgba(255, 255, 255, 0.78)" : "primary.main",
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}
