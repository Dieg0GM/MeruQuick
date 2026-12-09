import { Box, type SxProps, type Theme } from "@mui/material";
import type { ReactNode } from "react";

import { landingColors, landingInnerSx } from "../landingStyles";

interface LandingSectionProps {
  children: ReactNode;
  id?: string;
  background?: string;
  borderTop?: boolean;
  borderBottom?: boolean;
  innerSx?: SxProps<Theme>;
}

export function LandingSection({
  children,
  id,
  background = landingColors.background,
  borderTop = false,
  borderBottom = false,
  innerSx,
}: LandingSectionProps) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        width: "100%",
        bgcolor: background,
        color: landingColors.text,
        borderTop: borderTop ? `1px solid ${landingColors.border}` : 0,
        borderBottom: borderBottom ? `1px solid ${landingColors.border}` : 0,
      }}
    >
      <Box sx={{ ...landingInnerSx, py: { xs: 8, md: 12 }, ...innerSx }}>
        {children}
      </Box>
    </Box>
  );
}
