import { Box, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /**
   * Optional right-aligned area for primary actions. On mobile the
   * actions are pushed below the description at full width.
   */
  actions?: ReactNode;
}

/**
 * Standard page header. Renders an optional eyebrow (small uppercase
 * label), the page title, a description and an action area. Used at
 * the top of every page-level route.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: PageHeaderProps) {
  return (
    <Stack
      spacing={2}
      sx={{
        alignItems: { xs: "flex-start", md: "flex-end" },
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        gap: 2,
        mb: { xs: 3, sm: 4 },
      }}
    >
      <Stack spacing={1} sx={{ flexGrow: 1, minWidth: 0, maxWidth: 720 }}>
        {eyebrow ? (
          <Typography variant="overline" color="primary">
            {eyebrow}
          </Typography>
        ) : null}
        <Typography component="h1" variant="h1">
          {title}
        </Typography>
        {description ? (
          <Typography variant="body1" color="text.secondary">
            {description}
          </Typography>
        ) : null}
      </Stack>
      {actions ? (
        <Box
          sx={{
            display: "flex",
            gap: 1,
            flexShrink: 0,
            width: { xs: "100%", sm: "auto" },
            flexWrap: "wrap",
            justifyContent: { xs: "stretch", sm: "flex-end" },
          }}
        >
          {actions}
        </Box>
      ) : null}
    </Stack>
  );
}
