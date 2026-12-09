"use client";

import {
  AppBar,
  Box,
  Button,
  Container,
  Stack,
  Toolbar,
  Typography,
  useScrollTrigger,
} from "@mui/material";
import NextLink from "next/link";

import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { useLocale } from "@/lib/i18n";
import { designTokens } from "@/styles/theme";

interface NavLink {
  href: string;
  label: string;
  match: (pathname: string | null) => boolean;
}

/**
 * H3.5-B2. Header with two visual modes:
 *  - **transparent** (default, at the top of the page, while
 *    the dark hero is behind it): no background, white text and
 *    white nav pill, glassmorphic on hover.
 *  - **glass** (after the user scrolls past 24px): dark glass
 *    background (`rgba(11,16,38,0.72)`) with blur, a subtle
 *    bottom border, and the same white text.
 *
 * On inner pages (where the hero is not present), the header
 * still starts transparent and switches to glass on scroll.
 * The visual is consistent because the body background is
 * already `night.950` (see `globals.css`).
 */
export function AppHeader() {
  const { messages } = useLocale();
  const scrolled = useScrollTrigger({
    disableHysteresis: true,
    threshold: 24,
  });

  const links: NavLink[] = [
    {
      href: "/generator",
      label: messages.nav.generator,
      match: (p) => Boolean(p?.startsWith("/generator")),
    },
    {
      href: "/drafts",
      label: messages.nav.drafts,
      match: (p) => Boolean(p?.startsWith("/drafts")),
    },
    {
      href: "/plan",
      label: messages.nav.plan,
      match: (p) => Boolean(p?.startsWith("/plan")),
    },
    {
      href: "/account",
      label: messages.nav.account,
      match: (p) =>
        Boolean(p?.startsWith("/account")) || Boolean(p?.startsWith("/login")) ||
        Boolean(p?.startsWith("/signup")),
    },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        // Glass on scroll, transparent at the top.
        bgcolor: scrolled ? designTokens.surface.scrim : "transparent",
        backdropFilter: scrolled ? "saturate(180%) blur(16px)" : "none",
        borderBottom: scrolled ? 1 : 0,
        borderColor: designTokens.surface.border,
        transition: `background-color ${designTokens.motion.durationBase}ms ${designTokens.motion.easingStandard}, backdrop-filter ${designTokens.motion.durationBase}ms ${designTokens.motion.easingStandard}, border-color ${designTokens.motion.durationBase}ms ${designTokens.motion.easingStandard}`,
      }}
    >
      <Container maxWidth={false} sx={{ px: { xs: 2, sm: 3, md: 5 } }}>
        <Toolbar
          disableGutters
          sx={{
            gap: { xs: 1, sm: 2 },
            minHeight: { xs: 56, md: 64 },
            maxWidth: 1700,
            mx: "auto",
            width: "100%",
          }}
        >
          <BrandMark />
          <Box sx={{ flexGrow: 1 }} />
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              bgcolor: scrolled ? "transparent" : "rgba(255, 255, 255, 0.06)",
              border: 1,
              borderColor: scrolled ? "transparent" : "rgba(255, 255, 255, 0.12)",
              borderRadius: 999,
              p: 0.5,
              transition: `background-color ${designTokens.motion.durationBase}ms ${designTokens.motion.easingStandard}, border-color ${designTokens.motion.durationBase}ms ${designTokens.motion.easingStandard}`,
            }}
          >
            {links.map((link) => (
              <NavButton key={link.href} link={link} />
            ))}
          </Stack>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "center", flexShrink: 0 }}
          >
            <LanguageSwitcher />
            <Button
              component={NextLink}
              href="/login"
              variant="contained"
              color="primary"
              size="small"
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                fontWeight: 600,
              }}
            >
              {messages.nav.login}
            </Button>
            <Button
              component={NextLink}
              href="/signup"
              variant="text"
              size="small"
              sx={{
                display: { xs: "inline-flex", sm: "none" },
                minWidth: 0,
                px: 1.25,
                color: "common.white",
                "&:hover": {
                  bgcolor: "rgba(255, 255, 255, 0.08)",
                  color: "common.white",
                },
              }}
            >
              {messages.nav.signup}
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

function BrandMark() {
  const { messages } = useLocale();
  return (
    <Stack
      component={NextLink}
      href="/"
      direction="row"
      spacing={1}
      aria-label={`${messages.appName}`}
      sx={{
        alignItems: "center",
        textDecoration: "none",
        color: "common.white",
        flexShrink: 0,
        py: 0.5,
      }}
    >
      <Box
        aria-hidden
        sx={{
          width: 28,
          height: 28,
          borderRadius: "8px",
          background: (theme) =>
            `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          color: "common.white",
          fontSize: 13,
          fontWeight: 700,
          letterSpacing: "-0.02em",
          boxShadow: (theme) =>
            `0 4px 12px ${theme.palette.primary.main}55`,
        }}
      >
        M
      </Box>
      <Typography
        component="span"
        sx={{
          fontSize: "0.95rem",
          fontWeight: 700,
          letterSpacing: "-0.01em",
          color: "common.white",
          display: { xs: "none", sm: "inline" },
        }}
      >
        {messages.appName}
      </Typography>
    </Stack>
  );
}

function NavButton({ link }: { link: NavLink }) {
  return (
    <Button
      component={NextLink}
      href={link.href}
      size="small"
      sx={{
        borderRadius: 999,
        px: 1.5,
        color: "rgba(255, 255, 255, 0.82)",
        fontWeight: 500,
        textTransform: "none",
        "&:hover": {
          bgcolor: "rgba(255, 255, 255, 0.08)",
          color: "common.white",
        },
        "&.active": {
          color: "common.white",
          bgcolor: "rgba(255, 255, 255, 0.10)",
        },
      }}
    >
      {link.label}
    </Button>
  );
}
