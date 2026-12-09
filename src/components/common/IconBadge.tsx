import { Box, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";

import { rw } from "@/styles/theme";

export type Tone = "neutral" | "primary" | "success" | "warning" | "error" | "violet";

interface IconBadgeProps {
  children: ReactNode;
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  shape?: "rounded" | "circle";
  sx?: SxProps<Theme>;
}

const sizeMap = {
  sm: { box: 28, icon: 16 },
  md: { box: 40, icon: 20 },
  lg: { box: 52, icon: 24 },
} as const;

const toneColors: Record<Tone, { bg: string; fg: string; border: string }> = {
  neutral: { bg: rw.canvas, fg: rw.textSecondary, border: rw.hairline },
  primary: { bg: "#ECFBFF", fg: rw.cyanText, border: "#B5EEFC" },
  violet: { bg: "#F4F2FF", fg: "#5B49C9", border: "#E7E2FF" },
  success: { bg: "success.light", fg: "success.dark", border: "#A7F3D0" },
  warning: { bg: "warning.light", fg: "warning.dark", border: "#FDE68A" },
  error: { bg: "error.light", fg: "error.dark", border: "#FECACA" },
};

/**
 * Sharp technical icon container (0px border-radius across all tones).
 * Keeps `shape` prop for backward compatibility.
 */
export function IconBadge({
  children,
  tone = "neutral",
  size = "md",
  sx,
}: IconBadgeProps) {
  const { box, icon } = sizeMap[size];
  const colors = toneColors[tone];
  return (
    <Box
      aria-hidden
      sx={{
        width: box,
        height: box,
        borderRadius: 0,
        bgcolor: colors.bg,
        color: colors.fg,
        border: "1px solid",
        borderColor: colors.border,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        "& svg": { fontSize: icon },
        ...sx,
      }}
    >
      {children}
    </Box>
  );
}
