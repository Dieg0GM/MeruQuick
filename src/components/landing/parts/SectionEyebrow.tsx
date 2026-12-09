"use client";

import { Box, Typography } from "@mui/material";
import type { ReactNode } from "react";

import { fontStacks, rw } from "@/styles/theme";

interface SectionEyebrowProps {
  children: ReactNode;
  tone?: "dark" | "light";
}

/**
 * Technical monospace section eyebrow with a sharp cyan indicator bar.
 */
export function SectionEyebrow({ children, tone = "light" }: SectionEyebrowProps) {
  const isDark = tone === "dark";
  return (
    <Box
      sx={{
        display: "inline-flex",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Box
        aria-hidden
        sx={{
          width: 12,
          height: 2,
          borderRadius: 0,
          bgcolor: isDark ? rw.cyan : rw.cyanText,
        }}
      />
      <Typography
        variant="overline"
        sx={{
          fontFamily: fontStacks.mono,
          fontSize: "0.6875rem",
          fontWeight: 500,
          letterSpacing: "0.1em",
          color: isDark ? rw.cyan : rw.cyanText,
        }}
      >
        {children}
      </Typography>
    </Box>
  );
}
