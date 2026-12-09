"use client";

import { Box, Button, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

import { IconBadge, type Tone } from "@/components/common/IconBadge";
import { rw } from "@/styles/theme";

interface EmptyStateProps {
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  tone?: Tone;
  action?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  testId?: string;
}

/**
 * Empty / placeholder state. Used for routes without data yet and
 * for in-page empty areas.
 */
export function EmptyState({
  title,
  description,
  icon,
  tone = "primary",
  action,
  actionLabel,
  onAction,
  testId,
}: EmptyStateProps) {
  return (
    <Stack
      spacing={2}
      data-testid={testId}
      sx={{
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        py: { xs: 5, sm: 6 },
        px: 2,
        width: "100%",
      }}
    >
      {icon ? (
        <Box sx={{ mb: 0.5 }}>
          <IconBadge tone={tone} size="lg">
            {icon}
          </IconBadge>
        </Box>
      ) : null}
      <Stack spacing={0.75} sx={{ maxWidth: 420, alignItems: "center" }}>
        <Typography
          component="h2"
          variant="h3"
          sx={{
            fontSize: { xs: "1.25rem", sm: "1.375rem" },
            fontWeight: 500,
            color: rw.text,
          }}
        >
          {title}
        </Typography>
        {description ? (
          <Typography variant="body1" color="text.secondary">
            {description}
          </Typography>
        ) : null}
      </Stack>
      {action ?? actionLabel ? (
        <Box sx={{ pt: 1, width: { xs: "100%", sm: "auto" } }}>
          {action ?? (
            <Button
              variant="contained"
              color="primary"
              onClick={onAction}
              fullWidth
              sx={{ maxWidth: { sm: 280 } }}
            >
              {actionLabel}
            </Button>
          )}
        </Box>
      ) : null}
    </Stack>
  );
}
