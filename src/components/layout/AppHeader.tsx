"use client";

import {
  AppBar,
  Box,
  Button,
  Container,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import NextLink from "next/link";

import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { useLocale } from "@/lib/i18n";

interface NavLink {
  href: string;
  label: string;
  match: (pathname: string | null) => boolean;
}

export function AppHeader() {
  const { messages } = useLocale();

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
      sx={{
        bgcolor: "background.default",
        borderBottom: 1,
        borderColor: "divider",
        backdropFilter: "saturate(180%) blur(12px)",
      }}
    >
      <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3 } }}>
        <Toolbar
          disableGutters
          sx={{ gap: { xs: 1, sm: 2 }, minHeight: { xs: 56, md: 64 } }}
        >
          <BrandMark />
          <Box sx={{ flexGrow: 1 }} />
          <Stack
            direction="row"
            spacing={0.5}
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              bgcolor: "background.paper",
              border: 1,
              borderColor: "divider",
              borderRadius: 999,
              p: 0.5,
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
              }}
            >
              {messages.nav.login}
            </Button>
            <Button
              component={NextLink}
              href="/signup"
              variant="text"
              color="primary"
              size="small"
              sx={{
                display: { xs: "inline-flex", sm: "none" },
                minWidth: 0,
                px: 1.25,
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
      sx={{
        alignItems: "center",
        textDecoration: "none",
        color: "text.primary",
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
            `0 4px 12px ${theme.palette.primary.main}33`,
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
      color="primary"
      sx={{
        borderRadius: 999,
        px: 1.5,
        color: "text.secondary",
        fontWeight: 500,
        "&:hover": { bgcolor: "grey.50", color: "text.primary" },
        "&.active": {
          color: "text.primary",
          bgcolor: "grey.100",
        },
      }}
    >
      {link.label}
    </Button>
  );
}
