"use client";

import { Box, CircularProgress, Stack, Typography } from "@mui/material";

import { useLocale } from "@/lib/i18n";

interface LoadingStateProps {
  label?: string;
  size?: number;
  testId?: string;
}

/**
 * Inline loading indicator. Two sizes: default (28) for cards,
 * compact (20) for inline.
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
          sx={{ color: "primary.main" }}
        />
      </Box>
      <Typography variant="body2" color="text.secondary">
        {label ?? messages.common.loading}
      </Typography>
    </Stack>
  );
}
