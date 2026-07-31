import { Box, Container, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";

interface PageContainerProps {
  children: ReactNode;
  maxWidth?: "sm" | "md" | "lg" | false;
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
 * `maxWidth` kicks in. Reserves bottom padding for the fixed
 * `MobileNav` on small screens.
 */
export function PageContainer({
  children,
  maxWidth = "lg",
  density = "default",
  sx,
}: PageContainerProps) {
  const pad = padMap[density];
  return (
    <Container maxWidth={maxWidth} sx={{ ...pad, ...sx }}>
      <Box sx={{ pb: { xs: density === "tight" ? 8 : 10, md: 0 } }}>
        {children}
      </Box>
    </Container>
  );
}
