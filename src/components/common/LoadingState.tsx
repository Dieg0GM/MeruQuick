"use client";

import { Box, CircularProgress, Stack, Typography } from "@mui/material";

import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

interface LoadingStateProps {
  label?: string;
  size?: number;
  testId?: string;
}

/**
 * Inline loading indicator.
 */
export function LoadingState({ label, size = 28, testId }: LoadingStateProps) {
  const { messages } = useLocale();
  return (
    <Stack
      spacing={1.5}
      data-testid={testId}
      sx={{
        alignItems: "center",
        justifyContent: "center",
        py: 4,
        color: "text.secondary",
      }}
      role="status"
      aria-live="polite"
    >
      <Box sx={{ position: "relative", display: "inline-flex" }}>
        <CircularProgress
          size={size}
          thickness={4}
          sx={{ color: rw.cyanText }}
        />
      </Box>
      <Typography
        variant="body2"
        sx={{
          fontFamily: fontStacks.mono,
          fontSize: "0.75rem",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: rw.textSecondary,
        }}
      >
        {label ?? messages.common.loading}
      </Typography>
    </Stack>
  );
}
