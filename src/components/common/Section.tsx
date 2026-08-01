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
  testId,
}: SectionProps) {
  const hasHeader = Boolean(eyebrow || title || description || actions);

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
      }}
    >
      {hasHeader ? (
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={{ xs: 1.5, sm: 2 }}
          sx={{
            alignItems: { xs: "flex-start", sm: "center" },
            justifyContent: "space-between",
            px: densityPadding[density],
            pt: flush ? 0 : densityPadding[density],
            pb: hasHeader && children ? 0 : densityPadding[density],
            gap: 1,
          }}
        >
          <Stack spacing={0.5} sx={{ flexGrow: 1, minWidth: 0 }}>
            {eyebrow ? (
              <Typography variant="overline" color="primary">
                {eyebrow}
              </Typography>
            ) : null}
            {title ? (
              <Typography
                component="h2"
                variant="h3"
                sx={{ color: "text.primary" }}
              >
                {title}
              </Typography>
            ) : null}
            {description ? (
              <Typography variant="body2" color="text.secondary">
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
          px: densityPadding[density],
          pt: hasHeader ? densityGap[density] : flush ? 0 : densityPadding[density],
          pb: flush ? 0 : densityPadding[density],
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
