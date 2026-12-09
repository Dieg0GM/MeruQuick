"use client";

import {
  AppBar,
  Box,
  Button,
  Container,
  Stack,
  Toolbar,
} from "@mui/material";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { MeruQuickLogo } from "@/components/brand/MeruQuickLogo";
import { useLocale } from "@/lib/i18n";
import { landingColors } from "@/components/landing/landingStyles";

interface NavLink {
  href: string;
  label: string;
  match: (pathname: string | null) => boolean;
}

export function AppHeader() {
  const { messages } = useLocale();
  const pathname = usePathname();
  const isLanding = pathname === "/";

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
        bgcolor: isLanding ? "rgba(11, 19, 38, 0.9)" : "rgba(250, 250, 251, 0.92)",
        borderBottom: 1,
        borderColor: isLanding ? landingColors.border : "rgba(15, 18, 36, 0.08)",
        backdropFilter: "saturate(180%) blur(18px)",
        boxShadow: isLanding ? "0 8px 30px rgba(0, 0, 0, 0.2)" : "0 8px 30px rgba(15, 18, 36, 0.04)",
      }}
    >
      <Container
        maxWidth={false}
        sx={{ width: "100%", maxWidth: 1680, px: { xs: 2, sm: 3.5, md: 5, lg: 7, xl: 8 } }}
      >
        <Toolbar
          disableGutters
          sx={{ gap: { xs: 1, sm: 2, lg: 3 }, minHeight: { xs: 72, sm: 80, lg: 88 } }}
        >
          <Box
            component={NextLink}
            href="/"
            aria-label={`${messages.appName} home`}
            sx={{ display: "inline-flex", minWidth: 0, textDecoration: "none", flexShrink: 0 }}
          >
            <Box sx={{ display: { xs: "inline-flex", sm: "none" } }}>
              <MeruQuickLogo variant="icon" size={38} colorMode={isLanding ? "dark" : "light"} />
            </Box>
            <Box sx={{ display: { xs: "none", sm: "inline-flex" } }}>
              <MeruQuickLogo variant="full" size={{ sm: 40, lg: 44 }} colorMode={isLanding ? "dark" : "light"} />
            </Box>
          </Box>
          <Box sx={{ flexGrow: 1 }} />
          <Stack
            direction="row"
            spacing={1}
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              bgcolor: isLanding ? "rgba(255,255,255,0.035)" : "background.paper",
              border: 1,
              borderColor: isLanding ? landingColors.border : "divider",
              borderRadius: 999,
              p: 0.625,
              boxShadow: "0 1px 2px rgba(15, 18, 36, 0.03)",
            }}
          >
            {links.map((link) => (
              <NavButton key={link.href} link={link} dark={isLanding} />
            ))}
          </Stack>
          <Stack
            direction="row"
            spacing={{ xs: 1, sm: 1.5, lg: 2 }}
            sx={{
              alignItems: "center",
              flexShrink: 0,
              minWidth: 0,
              "& .MuiInputBase-root": {
                minHeight: { xs: 44, sm: 44, lg: 46 },
                fontSize: "0.9375rem",
                ...(isLanding && {
                  color: landingColors.text,
                  bgcolor: "rgba(255,255,255,0.035)",
                  "& fieldset": { borderColor: `${landingColors.borderStrong} !important` },
                  "& .MuiSvgIcon-root": { color: landingColors.textMuted },
                }),
              },
            }}
          >
            <LanguageSwitcher />
            <Button
              component={NextLink}
              href="/login"
              variant="contained"
              color="primary"
              sx={{
                display: { xs: "none", sm: "inline-flex" },
                minHeight: { sm: 44, lg: 46 },
                px: { sm: 2.25, lg: 2.5 },
                borderRadius: 999,
                fontSize: { sm: "0.9375rem", lg: "1rem" },
                ...(isLanding && {
                  bgcolor: landingColors.primaryStrong,
                  color: "#17003D",
                  "&:hover": { bgcolor: landingColors.primary },
                }),
              }}
            >
              {messages.nav.login}
            </Button>
            <Button
              component={NextLink}
              href="/signup"
              variant="text"
              color="primary"
              sx={{
                display: { xs: "inline-flex", sm: "none" },
                minHeight: 42,
                minWidth: 0,
                px: 1.5,
                borderRadius: 999,
                fontSize: "0.875rem",
                ...(isLanding && {
                  color: landingColors.primary,
                  "&:hover": { bgcolor: "rgba(208,188,255,0.08)" },
                }),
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

function NavButton({ link, dark }: { link: NavLink; dark: boolean }) {
  return (
    <Button
      component={NextLink}
      href={link.href}
      size="small"
      color="primary"
      sx={{
        borderRadius: 999,
        minHeight: { md: 42, lg: 44 },
        px: { md: 2.25, lg: 2.5 },
        py: 0.875,
        color: dark ? landingColors.textMuted : "text.secondary",
        fontWeight: 600,
        fontSize: { md: "0.9375rem", lg: "1rem" },
        "&:hover": {
          bgcolor: dark ? "rgba(208,188,255,0.08)" : "grey.50",
          color: dark ? landingColors.primary : "text.primary",
        },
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
