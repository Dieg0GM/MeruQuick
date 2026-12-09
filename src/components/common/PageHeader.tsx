import { Box, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

import { fontStacks, rw } from "@/styles/theme";

interface PageHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  actions?: ReactNode;
  scale?: "default" | "large";
}

/**
 * Standard sharp editorial page header. Used at the top of every
 * app-level route.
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
      spacing={large ? 2 : 1.5}
      sx={{
        alignItems: { xs: "flex-start", md: "flex-end" },
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "space-between",
        gap: large ? { xs: 2, md: 3 } : 2,
        pb: 3,
        mb: large ? { xs: 3, sm: 4 } : { xs: 3, sm: 3.5 },
        borderBottom: `1px solid ${rw.hairline}`,
      }}
    >
      <Stack
        spacing={large ? 1 : 0.75}
        sx={{ flexGrow: 1, minWidth: 0, maxWidth: large ? 860 : 720 }}
      >
        {eyebrow ? (
          <Typography
            variant="overline"
            sx={{
              fontFamily: fontStacks.mono,
              color: rw.cyanText,
              fontWeight: 500,
              letterSpacing: "0.1em",
              fontSize: "0.6875rem",
              lineHeight: 1.4,
            }}
          >
            {eyebrow}
          </Typography>
        ) : null}
        <Typography
          component="h1"
          variant="h1"
          sx={
            large
              ? {
                  fontSize: { xs: "2rem", sm: "2.375rem", lg: "2.75rem" },
                  fontWeight: 400,
                  lineHeight: 1.08,
                  letterSpacing: "-0.03em",
                  color: rw.text,
                }
              : {
                  fontWeight: 400,
                  color: rw.text,
                }
          }
        >
          {title}
        </Typography>
        {description ? (
          <Typography
            variant="body1"
            color="text.secondary"
            sx={large ? { fontSize: { xs: "0.9375rem", lg: "1.0625rem" }, lineHeight: 1.55 } : undefined}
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
          }}
        >
          {actions}
        </Box>
      ) : null}
    </Stack>
  );
}
