import { Box, Container, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";

import { rw } from "@/styles/theme";

interface PageContainerProps {
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg" | false;
  size?: "default" | "wide" | "form";
  /**
   * Reduce vertical padding for dense screens (drafts list, account).
   * Defaults to a spacious rhythm suitable for content pages.
   */
  density?: "tight" | "default" | "hero";
  sx?: SxProps<Theme>;
}

const padMap = {
  tight: { px: { xs: 2, sm: 4 }, py: { xs: 3, sm: 4 } },
  default: { px: { xs: 2, sm: 4 }, py: { xs: 3.5, sm: 5 } },
  hero: { px: { xs: 2, sm: 4 }, py: { xs: 5, sm: 7 } },
} as const;

/**
 * Standard content frame (Rollway 1240px column over #F4F7FB canvas).
 * Mobile-first: edge-to-edge on small screens, framed by hairline
 * side rails on md+ when wide.
 */
export function PageContainer({
  children,
  maxWidth = "lg",
  size = "default",
  density = "default",
  sx,
}: PageContainerProps) {
  const pad = padMap[density];
  const isDefault = size === "default";
  const frameSx = isDefault
    ? pad
    : {
        width: "100%",
        maxWidth: rw.frameMax,
        mx: "auto",
        px: { xs: 2, sm: 4, md: 6 },
        py: pad.py,
      };

  return (
    <Box
      sx={{
        width: "100%",
        minHeight: "calc(100vh - 64px)",
        bgcolor: rw.canvas,
      }}
    >
      <Container maxWidth={isDefault ? maxWidth : false} sx={{ ...frameSx, ...sx }}>
        <Box
          sx={{
            ...(size === "form" && { width: "100%", maxWidth: 600, mx: "auto" }),
          }}
        >
          {children}
        </Box>
      </Container>
    </Box>
  );
}
