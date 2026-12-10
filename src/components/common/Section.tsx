import { Box, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

import { fontStacks, rw } from "@/styles/theme";

interface SectionProps {
  /**
   * Small uppercase mono label rendered above the title.
   */
  eyebrow?: string;
  /**
   * Section title. Rendered as <h2> by default.
   */
  title?: ReactNode;
  description?: ReactNode;
  /**
   * Optional right-aligned area for buttons, counters or metadata.
   */
  actions?: ReactNode;
  children?: ReactNode;
  flush?: boolean;
  density?: "compact" | "comfortable" | "spacious";
  scale?: "default" | "large";
  testId?: string;
}

const densityPadding = {
  compact: { xs: 2, sm: 2.5 },
  comfortable: { xs: 3, sm: 3.5 },
  spacious: { xs: 3.5, sm: 5 },
} as const;

const densityGap = {
  compact: 1.5,
  comfortable: 2.5,
  spacious: 3.5,
} as const;

/**
 * Standardized sharp hairline surface for app pages and the generator.
 */
export function Section({
  eyebrow,
  title,
  description,
  actions,
  children,
  flush,
  density = "comfortable",
  scale = "default",
  testId,
}: SectionProps) {
  const hasHeader = Boolean(eyebrow || title || description || actions);
  const large = scale === "large";
  const sectionPadding = large
    ? { xs: 2.5, sm: 3.5, lg: 4 }
    : densityPadding[density];
  const sectionGap = large ? { xs: 2.5, md: 3 } : densityGap[density];

  return (
    <Box
      data-testid={testId}
      sx={{
        bgcolor: rw.paper,
        border: `1px solid ${rw.hairline}`,
        borderRadius: 0,
        boxShadow: "none",
        overflow: "hidden",
        position: "relative",
        transition: `border-color 180ms ${rw.easeCss}`,
        "&:hover": {
          borderColor: "rgba(31, 209, 249, 0.45)",
        },
        ...(large && {
          "& .MuiInputBase-root:not(.MuiInputBase-multiline)": {
            minHeight: { xs: 48, md: 50 },
          },
          "& .MuiInputBase-input, & .MuiSelect-select": { fontSize: "0.9375rem" },
          "& .MuiInputLabel-root, & .MuiFormLabel-root": { fontSize: "0.9375rem" },
          "& .MuiFormHelperText-root": { fontSize: "0.8125rem", lineHeight: 1.45, mx: 0 },
          "& .MuiButton-root": { minHeight: 42 },
          "& .MuiButton-sizeLarge": { minHeight: 48, px: 2.5 },
          "& .MuiIconButton-root": { minWidth: 38, minHeight: 38 },
          "& .MuiChip-root": { minHeight: 28, fontSize: "0.8125rem" },
        }),
      }}
    >
      {hasHeader ? (
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 1.5, sm: 2 }}
          sx={{
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            px: sectionPadding,
            pt: flush ? 0 : sectionPadding,
            pb: hasHeader && children ? 2 : sectionPadding,
            bgcolor: hasHeader && children ? "#FAFBFD" : "transparent",
            borderBottom: hasHeader && children ? `1px solid ${rw.hairline}` : "none",
            gap: large ? 1.5 : 1,
          }}
        >
          <Stack spacing={0.5} sx={{ flexGrow: 1, minWidth: 0 }}>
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
            {title ? (
              <Typography
                component="h2"
                variant="h3"
                sx={{
                  color: rw.text,
                  fontWeight: 500,
                  letterSpacing: "-0.015em",
                  ...(large && {
                    fontSize: { xs: "1.25rem", md: "1.5rem" },
                    lineHeight: 1.2,
                  }),
                }}
              >
                {title}
              </Typography>
            ) : null}
            {description ? (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={large ? { fontSize: "0.9375rem", lineHeight: 1.55 } : undefined}
              >
                {description}
              </Typography>
            ) : null}
          </Stack>
          {actions ? (
            <Stack
              direction="row"
              spacing={1}
              sx={{
                alignItems: "center",
                flexShrink: 0,
                width: { xs: "100%", sm: "auto" },
              }}
            >
              {actions}
            </Stack>
          ) : null}
        </Stack>
      ) : null}
      <Box
        sx={{
          px: sectionPadding,
          pt: hasHeader ? sectionGap : flush ? 0 : sectionPadding,
          pb: flush ? 0 : sectionPadding,
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
