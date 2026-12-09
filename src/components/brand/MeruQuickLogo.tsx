import { Box, Stack, Typography } from "@mui/material";

import { fontStacks, rw } from "@/styles/theme";

type LogoVariant = "full" | "icon";
type LogoColorMode = "light" | "dark";
type ResponsiveLogoSize =
  | number
  | Partial<Record<"xs" | "sm" | "md" | "lg" | "xl", number>>;

interface MeruQuickLogoProps {
  variant?: LogoVariant;
  size?: ResponsiveLogoSize;
  colorMode?: LogoColorMode;
}

// 3x3 Rollway-style geometric dot matrix forming an "M" silhouette.
// Top corners & center peak + side pillars in cyan; remaining cells muted.
const MATRIX_CELLS: Array<{ x: number; y: number; active: boolean }> = [
  { x: 0, y: 0, active: true },
  { x: 1, y: 0, active: false },
  { x: 2, y: 0, active: true },
  { x: 0, y: 1, active: true },
  { x: 1, y: 1, active: true },
  { x: 2, y: 1, active: true },
  { x: 0, y: 2, active: true },
  { x: 1, y: 2, active: false },
  { x: 2, y: 2, active: true },
];

export function MeruQuickLogo({
  variant = "full",
  size = 32,
  colorMode = "dark",
}: MeruQuickLogoProps) {
  const isDark = colorMode === "dark";
  const wordmarkSize =
    typeof size === "number"
      ? `${Math.max(17, Math.round(size * 0.56))}px`
      : { xs: "1.125rem", sm: "1.25rem", lg: "1.3125rem" };

  return (
    <Stack
      direction="row"
      spacing={1.25}
      sx={{ alignItems: "center", flexShrink: 0, minWidth: 0 }}
    >
      <Box
        aria-hidden
        sx={{
          position: "relative",
          width: size,
          height: size,
          flexShrink: 0,
          display: "grid",
          placeItems: "center",
          borderRadius: 0,
          bgcolor: isDark ? rw.inkDeep : rw.ink,
          border: `1px solid ${isDark ? "rgba(31, 209, 249, 0.32)" : rw.ink}`,
          p: 0.625,
        }}
      >
        <Box
          component="svg"
          viewBox="0 0 24 24"
          focusable="false"
          sx={{ width: "100%", height: "100%", display: "block" }}
        >
          {MATRIX_CELLS.map((cell) => {
            const cx = 2 + cell.x * 8;
            const cy = 2 + cell.y * 8;
            const isCenterPeak = cell.x === 1 && cell.y === 1;
            const fill = cell.active
              ? isCenterPeak
                ? "#FFFFFF"
                : rw.cyan
              : "rgba(255, 255, 255, 0.16)";
            return (
              <rect
                key={`${cell.x}-${cell.y}`}
                x={cx}
                y={cy}
                width={4.5}
                height={4.5}
                fill={fill}
              />
            );
          })}
        </Box>
      </Box>

      {variant === "full" ? (
        <Typography
          component="span"
          sx={{
            fontFamily: fontStacks.sans,
            color: isDark ? "#FFFFFF" : rw.text,
            fontSize: wordmarkSize,
            fontWeight: 500,
            lineHeight: 1,
            letterSpacing: "-0.03em",
            whiteSpace: "nowrap",
          }}
        >
          メルQuick
        </Typography>
      ) : null}
    </Stack>
  );
}
