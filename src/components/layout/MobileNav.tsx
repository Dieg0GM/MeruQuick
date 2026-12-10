"use client";

import AddPhotoAlternateRoundedIcon from "@mui/icons-material/AddPhotoAlternateRounded";
import CreditCardRoundedIcon from "@mui/icons-material/CreditCardRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import { Box, Paper, Stack, Typography } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import NextLink from "next/link";
import { usePathname } from "next/navigation";

import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

type MobileRouteId = "home" | "generator" | "drafts" | "plan" | "account";

function matchesRoute(pathname: string | null, route: string): boolean {
  if (!pathname) return false;
  return pathname === route || pathname.startsWith(`${route}/`);
}

function activeRoute(pathname: string | null): MobileRouteId | false {
  if (pathname === "/") return "home";
  if (matchesRoute(pathname, "/generator")) return "generator";
  if (matchesRoute(pathname, "/drafts")) return "drafts";
  if (matchesRoute(pathname, "/plan")) return "plan";
  if (matchesRoute(pathname, "/account")) return "account";
  return false;
}

export function MobileNav() {
  const { messages } = useLocale();
  const pathname = usePathname();
  const value = activeRoute(pathname);
  const reduced = useReducedMotion() ?? false;

  const destinations = [
    { id: "home", href: "/", label: messages.nav.home, icon: <HomeRoundedIcon sx={{ fontSize: 20 }} /> },
    {
      id: "generator",
      href: "/generator",
      label: messages.nav.generator,
      icon: <AddPhotoAlternateRoundedIcon sx={{ fontSize: 20 }} />,
    },
    {
      id: "drafts",
      href: "/drafts",
      label: messages.nav.drafts,
      icon: <DescriptionRoundedIcon sx={{ fontSize: 20 }} />,
    },
    {
      id: "plan",
      href: "/plan",
      label: messages.nav.plan,
      icon: <CreditCardRoundedIcon sx={{ fontSize: 20 }} />,
    },
    {
      id: "account",
      href: "/account",
      label: messages.nav.account,
      icon: <PersonRoundedIcon sx={{ fontSize: 20 }} />,
    },
  ] satisfies Array<{
    id: MobileRouteId;
    href: string;
    label: string;
    icon: React.ReactNode;
  }>;

  return (
    <Paper
      component="nav"
      aria-label="Mobile navigation"
      elevation={0}
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        display: { xs: "block", md: "none" },
        zIndex: (theme) => theme.zIndex.appBar + 1,
        pointerEvents: "auto",
        touchAction: "manipulation",
        pb: "env(safe-area-inset-bottom)",
        borderTop: "1px solid rgba(255, 255, 255, 0.12)",
        borderRadius: 0,
        bgcolor: "rgba(6, 10, 20, 0.96)",
        backdropFilter: "blur(14px)",
        boxShadow: "0 -10px 30px rgba(0, 0, 0, 0.45)",
      }}
    >
      <Stack
        direction="row"
        sx={{
          width: "100%",
          height: 60,
          px: 0.5,
          alignItems: "stretch",
        }}
      >
        {destinations.map((destination) => {
          const isSelected = value === destination.id;
          return (
            <Box
              key={destination.id}
              component={NextLink}
              href={destination.href}
              aria-label={destination.label}
              aria-current={isSelected ? "page" : undefined}
              sx={{
                position: "relative",
                flex: "1 1 20%",
                minWidth: 0,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 0.375,
                px: 0.25,
                py: 0.75,
                textDecoration: "none",
                color: isSelected ? `${rw.cyan} !important` : "rgba(255, 255, 255, 0.64) !important",
                bgcolor: isSelected ? "rgba(31, 209, 249, 0.06)" : "transparent",
                touchAction: "manipulation",
                transition: `color 160ms ${rw.easeCss}, background-color 160ms ${rw.easeCss}, transform 120ms ${rw.easeCss}`,
                "&:active": {
                  transform: reduced ? "none" : "scale(0.93)",
                },
              }}
            >
              {isSelected ? (
                <Box
                  component={motion.span}
                  layoutId={reduced ? undefined : "mobile-nav-active-bar"}
                  transition={{ type: "spring", stiffness: 460, damping: 36 }}
                  aria-hidden
                  sx={{
                    position: "absolute",
                    top: 0,
                    left: 8,
                    right: 8,
                    height: "2px",
                    bgcolor: rw.cyan,
                    boxShadow: `0 0 10px ${rw.cyan}`,
                  }}
                />
              ) : null}

              <Box
                component={motion.span}
                animate={
                  reduced
                    ? undefined
                    : {
                        scale: isSelected ? 1.08 : 1,
                        y: isSelected ? -1 : 0,
                      }
                }
                transition={{ duration: 0.18, ease: rw.ease }}
                sx={{ display: "inline-flex", lineHeight: 1 }}
              >
                {destination.icon}
              </Box>

              <Typography
                component="span"
                sx={{
                  maxWidth: "100%",
                  fontFamily: fontStacks.mono,
                  fontSize: "0.625rem",
                  fontWeight: isSelected ? 600 : 400,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                  lineHeight: 1.2,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {destination.label}
              </Typography>
            </Box>
          );
        })}
      </Stack>
    </Paper>
  );
}
