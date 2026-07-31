import { Box, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

import { IconBadge, type Tone } from "@/components/common/IconBadge";

interface FeatureItemProps {
  icon: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  tone?: Tone;
}

/**
 * Reusable row for landing pages and explainer blocks. Keeps icon,
 * title and description visually aligned across the app.
 */
export function FeatureItem({
  icon,
  title,
  description,
  tone = "primary",
}: FeatureItemProps) {
  return (
    <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start" }}>
      <IconBadge tone={tone} size="md">
        {icon}
      </IconBadge>
      <Stack spacing={0.5} sx={{ flexGrow: 1, minWidth: 0 }}>
        <Typography variant="h4" sx={{ color: "text.primary" }}>
          {title}
        </Typography>
        {description ? (
          <Typography variant="body2" color="text.secondary">
            {description}
          </Typography>
        ) : null}
      </Stack>
    </Stack>
  );
}

interface FeatureGridProps {
  children: ReactNode;
  columns?: { xs?: number; sm?: number; md?: number };
}

export function FeatureGrid({
  children,
  columns = { xs: 1, sm: 2 },
}: FeatureGridProps) {
  return (
    <Box
      sx={{
        display: "grid",
        gap: 3,
        gridTemplateColumns: {
          xs: `repeat(${columns.xs ?? 1}, minmax(0, 1fr))`,
          sm: `repeat(${columns.sm ?? 2}, minmax(0, 1fr))`,
          md: `repeat(${columns.md ?? columns.sm ?? 2}, minmax(0, 1fr))`,
        },
      }}
    >
      {children}
    </Box>
  );
}
