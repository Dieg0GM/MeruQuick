import { Box, keyframes } from "@mui/material";
import type { SxProps, Theme } from "@mui/material";

const shimmer = keyframes`
  0%   { background-position: -200px 0; }
  100% { background-position: calc(200px + 100%) 0; }
`;

interface SkeletonProps {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
  sx?: SxProps<Theme>;
}

/**
 * Soft animated placeholder. Uses a moving gradient instead of
 * `MuiSkeleton` so we can match the design language (rounded, low
 * contrast).
 */
export function Skeleton({ width = "100%", height = 12, radius = 6, sx }: SkeletonProps) {
  return (
    <Box
      aria-hidden
      sx={{
        width,
        height,
        borderRadius: typeof radius === "number" ? `${radius}px` : radius,
        background: (theme) =>
          `linear-gradient(90deg, ${theme.palette.grey[100]} 0%, ${theme.palette.grey[50]} 50%, ${theme.palette.grey[100]} 100%)`,
        backgroundSize: "200px 100%",
        backgroundRepeat: "no-repeat",
        animation: `${shimmer} 1.4s ease-in-out infinite`,
        ...sx,
      }}
    />
  );
}
