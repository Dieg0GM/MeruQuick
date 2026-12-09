"use client";

import { Alert, AlertTitle, Button, Stack } from "@mui/material";

import { useLocale } from "@/lib/i18n";

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
  title?: string;
  testId?: string;
}

/**
 * Inline error surface. Used inside the generator when a request
 * fails and a retry is meaningful. For terminal states use a card.
 */
export function ErrorState({
  message,
  onRetry,
  title,
  testId,
}: ErrorStateProps) {
  const { messages } = useLocale();
  return (
    <Stack spacing={1.5} data-testid={testId}>
      <Alert severity="error" role="alert" variant="standard">
        {title ? <AlertTitle>{title}</AlertTitle> : null}
        {message}
      </Alert>
      {onRetry ? (
        <Stack direction="row" spacing={1} sx={{ justifyContent: "flex-end" }}>
          <Button onClick={onRetry} variant="outlined" color="primary" size="small">
            {messages.common.retry}
          </Button>
        </Stack>
      ) : null}
    </Stack>
  );
}
