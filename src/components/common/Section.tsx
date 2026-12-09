import { Box, Stack, Typography } from "@mui/material";
import type { ReactNode } from "react";

interface SectionProps {
  /**
   * Small uppercase label rendered above the title. Used to group
   * sections within a page (e.g. "Step 1", "Product").
   */
  eyebrow?: string;
  /**
   * Section title. Rendered as <h2> by default; pass `as` to override.
   */
  title?: ReactNode;
  description?: ReactNode;
  /**
   * Optional right-aligned area for buttons, counters or metadata.
   */
  actions?: ReactNode;
  children?: ReactNode;
  /**
   * Remove default top padding when the section is the first on a
   * page and the container already provides spacing.
   */
  flush?: boolean;
  /**
   * Padding level. `comfortable` (default) suits most surfaces;
   * `compact` is for dense info rows; `spacious` is for hero-like
   * blocks.
   */
  density?: "compact" | "comfortable" | "spacious";
  scale?: "default" | "large";
  testId?: string;
}

const densityPadding = {
  compact: { xs: 2, sm: 2.5 },
  comfortable: { xs: 3, sm: 4 },
  spacious: { xs: 4, sm: 6 },
} as const;

const densityGap = {
  compact: 1.5,
  comfortable: 2.5,
  spacious: 3.5,
} as const;

/**
 * Standardized content surface. All pages compose their layout out
 * of these so the design system stays consistent.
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
    ? { xs: 3.5, sm: 4, md: 4.5, lg: 5 }
    : densityPadding[density];
  const sectionGap = large ? { xs: 3, md: 3.5 } : densityGap[density];

  return (
    <Box
      data-testid={testId}
      sx={{
        bgcolor: "background.paper",
        border: 1,
        borderColor: "divider",
        borderRadius: 3,
        boxShadow: "none",
        overflow: "hidden",
        position: "relative",
        ...(large && {
          "& .MuiInputBase-root:not(.MuiInputBase-multiline)": { minHeight: { xs: 50, md: 52 } },
          "& .MuiInputBase-input, & .MuiSelect-select": { fontSize: "1rem" },
          "& .MuiInputLabel-root, & .MuiFormLabel-root": { fontSize: "1rem" },
          "& .MuiFormHelperText-root": { fontSize: "0.875rem", lineHeight: 1.45, mx: 0.25 },
          "& .MuiButton-root": { minHeight: 44, fontSize: "1rem", px: 2 },
          "& .MuiButton-sizeLarge": { minHeight: 48, px: 2.5 },
          "& .MuiIconButton-root": { minWidth: 40, minHeight: 40 },
          "& .MuiChip-root": { minHeight: 30, fontSize: "0.875rem" },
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
            pb: hasHeader && children ? 0 : sectionPadding,
            gap: large ? 1.5 : 1,
          }}
        >
          <Stack spacing={0.5} sx={{ flexGrow: 1, minWidth: 0 }}>
            {eyebrow ? (
              <Typography
                variant="overline"
                color="primary"
                sx={large ? { fontSize: { xs: "0.8125rem", md: "0.875rem" }, lineHeight: 1.5 } : undefined}
              >
                {eyebrow}
              </Typography>
            ) : null}
            {title ? (
              <Typography
                component="h2"
                variant="h3"
                sx={{
                  color: "text.primary",
                  ...(large && { fontSize: { xs: "1.5rem", md: "1.75rem" }, lineHeight: 1.2 }),
                }}
              >
                {title}
              </Typography>
            ) : null}
            {description ? (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={large ? { fontSize: { xs: "0.9375rem", md: "1rem" }, lineHeight: 1.6 } : undefined}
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
