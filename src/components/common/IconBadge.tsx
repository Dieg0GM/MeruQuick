import { Box, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";

export type Tone = "neutral" | "primary" | "success" | "warning" | "error" | "violet";

interface IconBadgeProps {
  children: ReactNode;
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  shape?: "rounded" | "circle";
  sx?: SxProps<Theme>;
}

const sizeMap = {
  sm: { box: 28, icon: 16, radius: 8 },
  md: { box: 40, icon: 20, radius: 10 },
  lg: { box: 56, icon: 28, radius: 14 },
} as const;

const toneColors: Record<Tone, { bg: string; fg: string }> = {
  neutral: { bg: "grey.100", fg: "grey.700" },
  primary: { bg: "primary.50", fg: "primary.main" },
  violet: { bg: "secondary.50" as string, fg: "secondary.main" },
  success: { bg: "success.light", fg: "success.dark" },
  warning: { bg: "warning.light", fg: "warning.dark" },
  error: { bg: "error.light", fg: "error.dark" },
};

/**
 * Small icon container. Used everywhere a tiny visual cue is needed
 * (empty states, feature lists, nav bullets). Single visual primitive,
 * no mixing of icon styles.
 */
export function IconBadge({
  children,
  tone = "neutral",
  size = "md",
  shape = "rounded",
  sx,
}: IconBadgeProps) {
  const { box, icon, radius } = sizeMap[size];
  const colors = toneColors[tone];
  return (
    <Box
      aria-hidden
      sx={{
        width: box,
        height: box,
        borderRadius: shape === "circle" ? "50%" : `${radius}px`,
        bgcolor: colors.bg,
        color: colors.fg,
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
