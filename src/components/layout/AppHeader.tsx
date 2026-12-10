"use client";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import {
  AppBar,
  Box,
  Button,
  Container,
  IconButton,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import NextLink from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { MeruQuickLogo } from "@/components/brand/MeruQuickLogo";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { ToggleCta } from "@/components/landing/parts/ToggleCta";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

interface NavLink {
  href: string;
  label: string;
  match: (pathname: string | null) => boolean;
}

export function AppHeader() {
  const { messages } = useLocale();
  const pathname = usePathname();
  const isLanding = pathname === "/";
  const reduced = useReducedMotion() ?? false;

  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const menuOpen = openPath === pathname;

  useEffect(() => {
    if (!isLanding) return;
    const onScroll = () => setScrolled(window.scrollY > 24);
    const raf = window.requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [isLanding]);

  const appLinks: NavLink[] = [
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
        Boolean(p?.startsWith("/account")) ||
        Boolean(p?.startsWith("/login")) ||
        Boolean(p?.startsWith("/signup")),
    },
  ];

  // Clean 5-item desktop nav on landing (no duplicate labels, single line).
  const desktopLinks: NavLink[] = isLanding
    ? [
        { href: "#capabilities", label: messages.rollway.footerCol1, match: () => false },
        { href: "#ai-check", label: "AI CHECK", match: () => false },
        { href: "#lifecycle", label: messages.home.workflowEyebrow, match: () => false },
        { href: "#pricing", label: messages.nav.plan, match: () => false },
        {
          href: "/generator",
          label: messages.nav.generator,
          match: (p) => Boolean(p?.startsWith("/generator")),
        },
      ]
    : appLinks;

  const solidHeader = !isLanding || scrolled || menuOpen;

  return (
    <AppBar
      position={isLanding ? "fixed" : "sticky"}
      sx={{
        top: 0,
        insetInline: 0,
        zIndex: (theme) => theme.zIndex.appBar,
        bgcolor: solidHeader ? "rgba(6, 10, 20, 0.92)" : "transparent",
        borderBottom: "1px solid",
        borderColor: solidHeader ? rw.hairlineDark : "transparent",
        backdropFilter: solidHeader ? "blur(10px)" : "none",
        boxShadow: "none",
        transition: `background-color 240ms ${rw.easeCss}, border-color 240ms ${rw.easeCss}`,
      }}
    >
      <Container
        maxWidth={false}
        sx={{
          width: "100%",
          maxWidth: rw.frameMax,
          px: { xs: 2, sm: 6 },
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            gap: { xs: 1, sm: 2.5 },
            minHeight: "64px !important",
            height: 64,
          }}
        >
          <Box
            component={NextLink}
            href="/"
            aria-label={`${messages.appName} home`}
            sx={{
              display: "inline-flex",
              alignItems: "center",
              minWidth: 0,
              textDecoration: "none",
              flexShrink: 0,
            }}
          >
            <MeruQuickLogo variant="full" size={30} colorMode="dark" />
          </Box>

          <Stack
            component="nav"
            aria-label="Main navigation"
            direction="row"
            spacing={0.5}
            sx={{
              display: { xs: "none", lg: "flex" },
              alignItems: "center",
              ml: 2,
              flexWrap: "nowrap",
            }}
          >
            {desktopLinks.map((link) => (
              <NavButton
                key={link.href}
                href={link.href}
                label={link.label}
                active={link.match(pathname)}
              />
            ))}
          </Stack>

          <Box sx={{ flexGrow: 1 }} />

          <Stack
            direction="row"
            spacing={1.5}
            sx={{
              display: { xs: "none", lg: "flex" },
              alignItems: "center",
              flexShrink: 0,
            }}
          >
            <LanguageSwitcher tone="dark" />
            <Button
              component={NextLink}
              href="/login"
              variant="text"
              size="small"
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.75rem",
                letterSpacing: "0.08em",
                color: "rgba(255, 255, 255, 0.84) !important",
                px: 1.5,
                minHeight: 38,
                borderRadius: 0,
                whiteSpace: "nowrap",
                "&:hover": {
                  color: "#FFFFFF !important",
                  bgcolor: "rgba(255, 255, 255, 0.08)",
                },
              }}
            >
              {messages.nav.login}
            </Button>
            <ToggleCta href="/generator" size="sm">
              {messages.landing.heroCtaPrimary}
            </ToggleCta>
          </Stack>

          <IconButton
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setOpenPath(menuOpen ? null : pathname)}
            sx={{
              display: { xs: "inline-flex", lg: "none" },
              width: 48,
              height: 48,
              mr: -1,
              borderRadius: 0,
              color: menuOpen ? rw.cyan : "#FFFFFF",
              border: "1px solid",
              borderColor: menuOpen ? "rgba(31, 209, 249, 0.45)" : "transparent",
              bgcolor: menuOpen ? "rgba(31, 209, 249, 0.08)" : "transparent",
              transition: `color 180ms ${rw.easeCss}, border-color 180ms ${rw.easeCss}, background-color 180ms ${rw.easeCss}`,
              "&:hover": {
                bgcolor: "rgba(255, 255, 255, 0.06)",
                borderColor: rw.hairlineDark,
              },
              "&:active": {
                transform: "scale(0.94)",
              },
            }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={menuOpen ? "close" : "open"}
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
                initial={reduced ? false : { opacity: 0, rotate: -45, scale: 0.85 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={reduced ? undefined : { opacity: 0, rotate: 45, scale: 0.85 }}
                transition={{ duration: 0.16, ease: rw.ease }}
              >
                {menuOpen ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
              </motion.span>
            </AnimatePresence>
          </IconButton>
        </Toolbar>
      </Container>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <Box
            component={motion.div}
            key="mobile-drawer"
            initial={reduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={reduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.26, ease: rw.ease }}
            sx={{
              display: { xs: "block", lg: "none" },
              overflow: "hidden",
              bgcolor: "rgba(6, 10, 20, 0.97)",
              backdropFilter: "blur(14px)",
              borderTop: `1px solid ${rw.hairlineDark}`,
              borderBottom: "1px solid rgba(31, 209, 249, 0.24)",
              boxShadow: "0 24px 48px rgba(0, 0, 0, 0.65)",
            }}
          >
            <Box sx={{ px: { xs: 2, sm: 6 }, pb: 3 }}>
              <Stack divider={<Box sx={{ borderBottom: `1px solid ${rw.hairlineDark}` }} />}>
                {appLinks.map((link, idx) => {
                  const isActive = link.match(pathname);
                  return (
                    <Box
                      key={link.href}
                      component={motion.div}
                      initial={reduced ? false : { opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.035, ease: rw.ease }}
                    >
                      <Box
                        component={NextLink}
                        href={link.href}
                        onClick={() => setOpenPath(null)}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          py: 1.75,
                          pl: isActive ? 1.25 : 0,
                          borderLeft: isActive ? `2px solid ${rw.cyan}` : "2px solid transparent",
                          color: isActive ? `${rw.cyan} !important` : "#FFFFFF !important",
                          fontFamily: fontStacks.mono,
                          fontSize: "0.8125rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          textDecoration: "none",
                          transition: `padding-left 160ms ${rw.easeCss}, color 160ms ${rw.easeCss}`,
                          "&:active": {
                            bgcolor: "rgba(31, 209, 249, 0.08)",
                          },
                        }}
                      >
                        <span>{link.label}</span>
                        <FiveSegmentIndicator activeCount={isActive ? 5 : (idx % 3) + 2} />
                      </Box>
                    </Box>
                  );
                })}
                {isLanding
                  ? [
                      { href: "#capabilities", label: messages.rollway.footerCol1 },
                      { href: "#ai-check", label: "AI CHECK" },
                      { href: "#lifecycle", label: messages.home.workflowEyebrow },
                    ].map((anchor, idx) => (
                      <Box
                        key={anchor.href}
                        component={motion.div}
                        initial={reduced ? false : { opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.2, delay: (appLinks.length + idx) * 0.03, ease: rw.ease }}
                      >
                        <Box
                          component="a"
                          href={anchor.href}
                          onClick={() => setOpenPath(null)}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            py: 1.5,
                            color: "rgba(255, 255, 255, 0.8) !important",
                            fontFamily: fontStacks.mono,
                            fontSize: "0.75rem",
                            letterSpacing: "0.1em",
                            textTransform: "uppercase",
                            textDecoration: "none",
                            "&:hover": { color: `${rw.cyan} !important` },
                            "&:active": { bgcolor: "rgba(31, 209, 249, 0.08)" },
                          }}
                        >
                          <span>{anchor.label}</span>
                          <FiveSegmentIndicator activeCount={idx + 2} />
                        </Box>
                      </Box>
                    ))
                  : null}
              </Stack>

              <Stack
                direction="row"
                spacing={1.5}
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  pt: 2.5,
                  pb: 2,
                }}
              >
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.6875rem",
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: rw.onDarkMuted,
                  }}
                >
                  {messages.language.label}
                </Typography>
                <LanguageSwitcher tone="dark" />
              </Stack>

              <Stack spacing={1.25}>
                <ToggleCta
                  href="/generator"
                  size="md"
                  fullWidth
                  onClick={() => setOpenPath(null)}
                >
                  {messages.landing.heroCtaPrimary}
                </ToggleCta>
                <Button
                  component={NextLink}
                  href="/login"
                  variant="outlined"
                  fullWidth
                  onClick={() => setOpenPath(null)}
                  sx={{
                    minHeight: 44,
                    borderRadius: 0,
                    borderColor: rw.hairlineDark,
                    bgcolor: "transparent",
                    color: "#FFFFFF !important",
                    fontFamily: fontStacks.mono,
                    fontSize: "0.75rem",
                    letterSpacing: "0.08em",
                    "&:hover": {
                      borderColor: rw.cyan,
                      bgcolor: "rgba(31, 209, 249, 0.08)",
                    },
                  }}
                >
                  {messages.nav.login}
                </Button>
              </Stack>
            </Box>
          </Box>
        ) : null}
      </AnimatePresence>
    </AppBar>
  );
}

function NavButton({
  href,
  label,
  active,
}: {
  href: string;
  label: string;
  active: boolean;
}) {
  const isAnchor = href.startsWith("#");
  return (
    <Button
      component={isAnchor ? "a" : NextLink}
      href={href}
      size="small"
      sx={{
        position: "relative",
        borderRadius: 0,
        minHeight: 38,
        px: 1.5,
        fontFamily: fontStacks.mono,
        fontSize: "0.75rem",
        fontWeight: 500,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        whiteSpace: "nowrap",
        flexShrink: 0,
        color: active ? `${rw.cyan} !important` : "rgba(255, 255, 255, 0.8) !important",
        bgcolor: "transparent",
        "&:hover": {
          bgcolor: "rgba(255, 255, 255, 0.08)",
          color: "#FFFFFF !important",
        },
        ...(active && {
          "&::after": {
            content: '""',
            position: "absolute",
            left: 12,
            right: 12,
            bottom: 2,
            height: "2px",
            bgcolor: rw.cyan,
          },
        }),
      }}
    >
      {label}
    </Button>
  );
}

function FiveSegmentIndicator({ activeCount }: { activeCount: number }) {
  return (
    <Stack direction="row" spacing={0.375} aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <Box
          key={i}
          sx={{
            width: 8,
            height: 4,
            bgcolor: i < activeCount ? rw.cyan : "rgba(255, 255, 255, 0.14)",
          }}
        />
      ))}
    </Stack>
  );
}
