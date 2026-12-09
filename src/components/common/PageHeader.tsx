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
  scale?: "default" | "large";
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
  scale = "default",
}: PageHeaderProps) {
  const large = scale === "large";

  return (
    <Stack
      spacing={large ? 2.5 : 2}
      sx={{
        alignItems: { xs: "flex-start", md: "flex-end" },
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        gap: large ? { xs: 2.5, md: 3 } : 2,
        mb: large ? { xs: 4, sm: 5, lg: 6 } : { xs: 3, sm: 4 },
      }}
    >
      <Stack spacing={large ? 1.5 : 1} sx={{ flexGrow: 1, minWidth: 0, maxWidth: large ? 860 : 720 }}>
        {eyebrow ? (
          <Typography
            variant="overline"
            color="primary"
            sx={large ? { fontSize: { xs: "0.8125rem", md: "0.875rem" }, lineHeight: 1.5 } : undefined}
          >
            {eyebrow}
          </Typography>
        ) : null}
        <Typography
          component="h1"
          variant="h1"
          sx={large ? { fontSize: { xs: "2.125rem", sm: "2.375rem", md: "2.625rem", lg: "3rem" }, lineHeight: 1.12, letterSpacing: "-0.035em" } : undefined}
        >
          {title}
        </Typography>
        {description ? (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={large ? { fontSize: { xs: "1.0625rem", lg: "1.1875rem" }, lineHeight: 1.65 } : undefined}
          >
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
            ...(large && {
              "& .MuiButton-root": { minHeight: 48, px: 2.5, fontSize: "1rem" },
            }),
          }}
        >
          {actions}
        </Box>
      ) : null}
    </Stack>
  );
}
