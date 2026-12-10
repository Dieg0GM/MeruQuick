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
 * Rollway bicolour editorial contrast header block (#060A14 dark band with
 * subtle technical grid + #1FD1F9 cyan accent) paired with the #F4F7FB canvas
 * and sharp white #FFFFFF cards below across all app-level routes.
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
    <Box
      sx={{
        position: "relative",
        bgcolor: rw.ink,
        color: "#FFFFFF",
        border: "1px solid rgba(31, 209, 249, 0.28)",
        borderRadius: 0,
        p: large ? { xs: 2.5, sm: 3.5, md: 4.5 } : { xs: 2.5, sm: 3.5 },
        mb: large ? { xs: 3, sm: 4 } : { xs: 3, sm: 3.5 },
        overflow: "hidden",
      }}
    >
      {/* Subtle Rollway technical grid overlay */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(31, 209, 249, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(31, 209, 249, 0.055) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(95% 110% at 85% 20%, rgba(0, 0, 0, 0.85) 0%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle radial cyan glow */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(50% 90% at 92% 10%, rgba(31, 209, 249, 0.16) 0%, rgba(6, 10, 20, 0) 72%)",
          pointerEvents: "none",
        }}
      />

      {/* Top crisp #1FD1F9 specular accent hairline */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "2px",
          background:
            "linear-gradient(90deg, #1FD1F9 0%, rgba(31, 209, 249, 0.35) 55%, transparent 100%)",
          pointerEvents: "none",
        }}
      />

      <Stack
        spacing={large ? 2 : 1.5}
        sx={{
          position: "relative",
          zIndex: 1,
          alignItems: { xs: "flex-start", md: "flex-end" },
          flexDirection: { xs: "column", md: "row" },
          justifyContent: "space-between",
          gap: large ? { xs: 2, md: 3 } : 2,
        }}
      >
        <Stack
          spacing={large ? 1 : 0.75}
          sx={{ flexGrow: 1, minWidth: 0, maxWidth: large ? 860 : 720 }}
        >
          {eyebrow ? (
            <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
              <Box
                aria-hidden
                sx={{
                  width: 6,
                  height: 6,
                  bgcolor: rw.cyan,
                  boxShadow: `0 0 8px ${rw.cyan}`,
                  flexShrink: 0,
                }}
              />
              <Typography
                variant="overline"
                sx={{
                  fontFamily: fontStacks.mono,
                  color: rw.cyan,
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  fontSize: "0.6875rem",
                  lineHeight: 1.4,
                }}
              >
                {eyebrow}
              </Typography>
            </Stack>
          ) : null}
          <Typography
            component="h1"
            variant="h1"
            sx={
              large
                ? {
                    fontSize: { xs: "1.75rem", sm: "2.25rem", lg: "2.625rem" },
                    fontWeight: 400,
                    lineHeight: 1.1,
                    letterSpacing: "-0.03em",
                    color: "#FFFFFF",
                  }
                : {
                    fontSize: { xs: "1.5rem", sm: "2rem" },
                    fontWeight: 400,
                    lineHeight: 1.15,
                    letterSpacing: "-0.025em",
                    color: "#FFFFFF",
                  }
            }
          >
            {title}
          </Typography>
          {description ? (
            <Typography
              variant="body1"
              sx={{
                color: rw.onDarkSecondary,
                fontSize: large ? { xs: "0.875rem", lg: "1rem" } : "0.9375rem",
                lineHeight: 1.55,
              }}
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
              "& .MuiButton-text": {
                color: "rgba(255, 255, 255, 0.85)",
                "&:hover": {
                  color: rw.cyan,
                  bgcolor: "rgba(31, 209, 249, 0.08)",
                },
              },
              "& .MuiButton-outlined": {
                bgcolor: "rgba(255, 255, 255, 0.04)",
                color: "#FFFFFF",
                borderColor: "rgba(255, 255, 255, 0.28)",
                "&:hover": {
                  borderColor: rw.cyan,
                  color: rw.cyan,
                  bgcolor: "rgba(31, 209, 249, 0.10)",
                },
              },
            }}
          >
            {actions}
          </Box>
        ) : null}
      </Stack>
    </Box>
  );
}
