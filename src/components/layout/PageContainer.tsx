import { Box, Container, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg" | false;
  size?: "default" | "wide" | "form";
  /**
   * Reduce vertical padding for dense screens (drafts list, account).
   * Defaults to a spacious rhythm suitable for marketing/hero pages.
   */
  density?: "tight" | "default" | "hero";
  sx?: SxProps<Theme>;
}

const padMap = {
  tight: { px: { xs: 2, sm: 3 }, py: { xs: 3, sm: 4 } },
  default: { px: { xs: 2, sm: 3 }, py: { xs: 4, sm: 6 } },
  hero: { px: { xs: 2, sm: 3 }, py: { xs: 5, sm: 8 } },
} as const;

/**
 * Standard content frame. Mobile-first: stretches edge-to-edge on
 * small screens with consistent padding; on md+ the optional
 * `maxWidth` kicks in. The root layout reserves space for the fixed
 * `MobileNav`, so this component only owns its content rhythm.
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
        maxWidth: 1520,
        mx: "auto",
        px: { xs: 2, sm: 3.5, md: 5, lg: 6, xl: 7 },
        py: pad.py,
      };

  return (
    <Container maxWidth={isDefault ? maxWidth : false} sx={{ ...frameSx, ...sx }}>
      <Box
        sx={{
          ...(size === "form" && { width: "100%", maxWidth: 600, mx: "auto" }),
        }}
      >
        {children}
      </Box>
    </Container>
  );
}
