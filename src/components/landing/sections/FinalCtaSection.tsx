"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import { Box, Button, Stack, Typography } from "@mui/material";
import Link from "next/link";

import { useLocale } from "@/lib/i18n";

/**
 * Final CTA at the bottom of the landing. Same composition as
 * H3.4 (gradient indigo→violet, white CTA), kept inside
 * `landing/sections` for self-containment.
 */
export function FinalCtaSection() {
  const { messages } = useLocale();
  return (
    <Box
      component="section"
      sx={{
        textAlign: "center",
        py: { xs: 6, sm: 8 },
        px: { xs: 3, sm: 6 },
        borderRadius: { xs: 4, md: 6 },
        background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
        color: "common.white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(255,255,255,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <Stack
        spacing={2.5}
        sx={{ position: "relative", maxWidth: 560, mx: "auto" }}
      >
        <Typography
          variant="overline"
          sx={{
            color: "common.white",
            opacity: 0.85,
            fontWeight: 700,
          }}
        >
          {messages.home.finalCtaEyebrow}
        </Typography>
        <Typography
          component="h2"
          variant="h2"
          sx={{
            color: "common.white",
            fontSize: { xs: "1.75rem", sm: "2.5rem" },
          }}
        >
          {messages.home.finalCtaTitle}
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: "common.white",
            opacity: 0.85,
            maxWidth: 480,
            mx: "auto",
          }}
        >
          {messages.home.finalCtaDescription}
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            alignItems: "center",
            justifyContent: "center",
            pt: 1,
          }}
        >
          <Button
            component={Link}
            href="/generator"
            variant="contained"
            color="inherit"
            size="large"
            startIcon={<AutoAwesomeRoundedIcon sx={{ fontSize: 18 }} />}
            sx={{
              bgcolor: "common.white",
              color: "primary.main",
              "&:hover": { bgcolor: "common.white", opacity: 0.92 },
              minWidth: { sm: 220 },
              width: { xs: "100%", sm: "auto" },
            }}
          >
            {messages.landing.heroCtaPrimary}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
