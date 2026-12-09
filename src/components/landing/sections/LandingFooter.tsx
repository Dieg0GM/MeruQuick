"use client";

import { Box, Stack, Typography } from "@mui/material";
import NextLink from "next/link";

import { MeruQuickLogo } from "@/components/brand/MeruQuickLogo";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { DotMatrixGraphic } from "@/components/landing/parts/DotMatrixGraphic";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 11 — Full-bleed cyan footer with SVG noise texture, sharp white
 * 1240px directory box, giant dot-matrix MERUQUICK wordmark, and technical
 * circular stamps.
 */
export function LandingFooter() {
  const { messages } = useLocale();

  const columns = [
    {
      heading: messages.rollway.footerCol1,
      links: [
        { label: messages.nav.generator, href: "/generator" },
        { label: messages.nav.drafts, href: "/drafts" },
        { label: messages.nav.plan, href: "/plan" },
      ],
    },
    {
      heading: messages.rollway.footerCol2,
      links: [
        { label: messages.home.workflowEyebrow, href: "/#lifecycle" },
        { label: "AI Check", href: "/#ai-check" },
        { label: messages.home.categoriesEyebrow, href: "/#categories" },
      ],
    },
    {
      heading: messages.rollway.footerCol3,
      links: [
        { label: messages.nav.account, href: "/account" },
        { label: messages.nav.login, href: "/login" },
        { label: messages.nav.signup, href: "/signup" },
      ],
    },
  ];

  const stamps = ["8 LANGS", "0 WATERMARK", "AUTO-LIMIT"];

  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        width: "100%",
        bgcolor: rw.cyan,
        color: rw.ink,
        pt: { xs: 5, md: 7 },
        pb: { xs: 3, md: 4 },
        overflow: "hidden",
      }}
    >
      {/* Subtle noise texture over cyan backdrop */}
      <Box
        component="svg"
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.18,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      >
        <filter id="mq-footer-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#mq-footer-noise)" />
      </Box>

      {/* Main sharp white card container (1240px) */}
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: rw.frameMax,
          mx: "auto",
          px: { xs: 2, sm: 6 },
        }}
      >
        <Box
          sx={{
            bgcolor: rw.paper,
            border: `1px solid ${rw.ink}`,
            p: { xs: 3, sm: 5, lg: 7 },
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "0.9fr 1.6fr" },
              gap: { xs: 4, lg: 7 },
            }}
          >
            <Stack spacing={2.5} sx={{ alignItems: "flex-start" }}>
              <MeruQuickLogo variant="full" size={32} colorMode="light" />
              <Typography
                sx={{
                  fontSize: "0.9375rem",
                  lineHeight: 1.58,
                  color: rw.textSecondary,
                  maxWidth: 340,
                }}
              >
                {messages.tagline}
              </Typography>
              <LanguageSwitcher tone="light" />
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", sm: "repeat(3, minmax(0, 1fr))" },
                gap: { xs: 3, sm: 4 },
              }}
            >
              {columns.map((col) => (
                <Stack key={col.heading} spacing={1.25}>
                  <Typography
                    sx={{
                      fontFamily: fontStacks.mono,
                      fontSize: "0.6875rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: rw.textMuted,
                    }}
                  >
                    {col.heading}
                  </Typography>
                  {col.links.map((link) => (
                    <Box
                      key={link.href}
                      component={NextLink}
                      href={link.href}
                      sx={{
                        fontSize: "0.9375rem",
                        color: rw.text,
                        textDecoration: "none",
                        "&:hover": { color: rw.cyanText },
                      }}
                    >
                      {link.label}
                    </Box>
                  ))}
                </Stack>
              ))}
            </Box>
          </Box>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{
              mt: { xs: 4, md: 6 },
              pt: 3,
              borderTop: `1px solid ${rw.hairline}`,
              justifyContent: "space-between",
              alignItems: { xs: "flex-start", sm: "center" },
            }}
          >
            <Typography sx={{ fontSize: "0.8125rem", color: rw.textMuted }}>
              {messages.footer.copyright} · {messages.appName}
            </Typography>
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                letterSpacing: "0.06em",
                color: rw.textMuted,
              }}
            >
              {messages.rollway.footerMadeNote}
            </Typography>
          </Stack>
        </Box>

        {/* Giant dot-matrix wordmark + 3 circular technical badges */}
        <Box sx={{ position: "relative" }}>
          <DotMatrixGraphic variant="wordmark" />
          <Stack
            direction="row"
            spacing={1.5}
            sx={{
              justifyContent: "center",
              mt: 1.5,
              flexWrap: "wrap",
              gap: 1.5,
            }}
          >
            {stamps.map((stamp, idx) => (
              <Box
                key={stamp}
                sx={{
                  width: 68,
                  height: 68,
                  borderRadius: "50%",
                  bgcolor: rw.ink,
                  color: rw.cyan,
                  border: `2px solid ${rw.paper}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textAlign: "center",
                  px: 0.75,
                  fontFamily: fontStacks.mono,
                  fontSize: "0.5625rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  lineHeight: 1.2,
                  transform: idx === 0 ? "rotate(-8deg)" : idx === 2 ? "rotate(7deg)" : "rotate(-2deg)",
                }}
              >
                {stamp}
              </Box>
            ))}
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
