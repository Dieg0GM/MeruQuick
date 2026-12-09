"use client";

import { Box, Stack, Typography } from "@mui/material";
import NextLink from "next/link";

import { MeruQuickLogo } from "@/components/brand/MeruQuickLogo";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { DotMatrixGraphic } from "@/components/landing/parts/DotMatrixGraphic";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 11 — Textured electric cyan footer with Rollway's 6-group
 * 3x2 white directory box, bright white dot-matrix `meruquick` wordmark,
 * and 3 tilted die-cut circular stickers overlapping the wordmark.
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
      heading: messages.rollway.footerCol4,
      links: [
        { label: messages.generator.marketplaceMercari, href: "/generator" },
        { label: "Yahoo! Flea Market", href: "/generator" },
        { label: "Rakuma", href: "/generator" },
      ],
    },
    {
      heading: messages.rollway.footerCol5,
      links: [
        { label: "日本語 / English", href: "/#languages" },
        { label: "中文 / 한국어", href: "/#languages" },
        { label: "Español / PT / VI", href: "/#languages" },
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
    {
      heading: messages.rollway.footerCol6,
      links: [
        { label: messages.rollway.trustBadge1Title, href: "/#trust" },
        { label: messages.rollway.trustBadge2Title, href: "/#trust" },
        { label: messages.rollway.faqEyebrow, href: "/#faq" },
      ],
    },
  ];

  const stickers = [
    {
      label: "0% MARK",
      ring: "CLEAN · EXPORT · COPY · ",
      bg: rw.ink,
      fg: "#FFFFFF",
      left: { xs: "6%", sm: "7%" },
      top: { xs: -8, md: 16 },
      rot: "-9deg",
    },
    {
      label: "8 LANGS",
      ring: "JA · EN · ZH · KO · ES · ",
      bg: rw.lavender,
      fg: rw.ink,
      left: { xs: "36%", sm: "21%" },
      top: { xs: 14, md: 36 },
      rot: "6deg",
    },
    {
      label: "40/1000",
      ring: "MERCARI · AUTO · GUARD · ",
      bg: rw.mint,
      fg: rw.ink,
      left: { xs: "68%", sm: "83%" },
      top: { xs: -4, md: 20 },
      rot: "-7deg",
    },
  ];

  return (
    <Box
      component="footer"
      sx={{
        position: "relative",
        width: "100%",
        bgcolor: rw.cyan,
        color: rw.ink,
        pt: { xs: 5, md: 7 },
        pb: { xs: 2, md: 3 },
        overflow: "hidden",
      }}
    >
      {/* Subtle noise texture */}
      <Box
        component="svg"
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0.16,
          mixBlendMode: "multiply",
          pointerEvents: "none",
        }}
      >
        <filter id="mq-footer-noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#mq-footer-noise)" />
      </Box>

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
        {/* Main sharp white directory box */}
        <Box
          sx={{
            bgcolor: rw.paper,
            border: `1px solid ${rw.hairline}`,
            p: { xs: 3, sm: 5, lg: 7 },
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "0.78fr 2.22fr" },
              gap: { xs: 4, lg: 6 },
            }}
          >
            <Stack spacing={2.5} sx={{ alignItems: "flex-start" }}>
              <MeruQuickLogo variant="full" size={32} colorMode="light" />
              <Typography
                sx={{
                  fontSize: "0.9375rem",
                  lineHeight: 1.58,
                  color: rw.textSecondary,
                  maxWidth: 260,
                }}
              >
                {messages.tagline}
              </Typography>
              <LanguageSwitcher tone="light" />
            </Stack>

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  sm: "repeat(3, minmax(0, 1fr))",
                },
                gap: { xs: 3, sm: 4 },
              }}
            >
              {columns.map((col) => (
                <Stack key={col.heading} spacing={1.25}>
                  <Typography
                    sx={{
                      fontFamily: fontStacks.mono,
                      fontSize: "0.6875rem",
                      letterSpacing: "0.08em",
                      textTransform: "uppercase",
                      color: rw.text,
                      fontWeight: 600,
                    }}
                  >
                    {col.heading}
                  </Typography>
                  {col.links.map((link) => (
                    <Box
                      key={`${col.heading}-${link.label}`}
                      component={NextLink}
                      href={link.href}
                      sx={{
                        fontSize: "0.875rem",
                        color: rw.textSecondary,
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

        {/* Giant dot-matrix wordmark + overlapping die-cut circular stickers */}
        <Box sx={{ position: "relative", pt: { xs: 4, md: 2 }, pb: 2 }}>
          <DotMatrixGraphic variant="wordmark" />
          {stickers.map((st, idx) => (
            <Box
              key={st.label}
              aria-hidden
              sx={{
                position: "absolute",
                left: st.left,
                top: st.top,
                width: { xs: 78, md: 102 },
                height: { xs: 78, md: 102 },
                borderRadius: "50%",
                bgcolor: st.bg,
                color: st.fg,
                border: `3px solid ${rw.paper}`,
                boxShadow: "0 8px 20px rgba(6, 10, 20, 0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transform: `rotate(${st.rot})`,
                zIndex: 2,
              }}
            >
              <svg viewBox="0 0 100 100" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
                <defs>
                  <path
                    id={`mq-ring-${idx}`}
                    d="M 50, 50 m -36, 0 a 36,36 0 1,1 72,0 a 36,36 0 1,1 -72,0"
                  />
                </defs>
                <text
                  fill={st.fg}
                  opacity="0.72"
                  fontSize="7.8"
                  fontFamily="monospace"
                  letterSpacing="2.2"
                >
                  <textPath href={`#mq-ring-${idx}`}>{st.ring}</textPath>
                </text>
              </svg>
              <Typography
                sx={{
                  position: "relative",
                  fontFamily: fontStacks.mono,
                  fontSize: { xs: "0.6875rem", md: "0.8125rem" },
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                }}
              >
                {st.label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
