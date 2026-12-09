"use client";

import AddPhotoAlternateRoundedIcon from "@mui/icons-material/AddPhotoAlternateRounded";
import CreditCardRoundedIcon from "@mui/icons-material/CreditCardRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import { BottomNavigation, BottomNavigationAction, Paper } from "@mui/material";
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
  const destinations = [
    { id: "home", href: "/", label: messages.nav.home, icon: <HomeRoundedIcon /> },
    {
      id: "generator",
      href: "/generator",
      label: messages.nav.generator,
      icon: <AddPhotoAlternateRoundedIcon />,
    },
    { id: "drafts", href: "/drafts", label: messages.nav.drafts, icon: <DescriptionRoundedIcon /> },
    { id: "plan", href: "/plan", label: messages.nav.plan, icon: <CreditCardRoundedIcon /> },
    { id: "account", href: "/account", label: messages.nav.account, icon: <PersonRoundedIcon /> },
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
        backdropFilter: "blur(12px)",
        boxShadow: "none",
      }}
    >
      <BottomNavigation
        showLabels
        value={value}
        sx={{
          width: "100%",
          height: 60,
          px: 0.5,
          bgcolor: "transparent",
          "& .MuiBottomNavigationAction-root": {
            position: "relative",
            minWidth: 0,
            maxWidth: "none",
            minHeight: 60,
            flex: "1 1 20%",
            px: 0.25,
            py: 0.75,
            borderRadius: 0,
            color: "rgba(255, 255, 255, 0.64) !important",
            touchAction: "manipulation",
            transition: (theme) =>
              theme.transitions.create(["color", "background-color"], { duration: 120 }),
            "& .MuiSvgIcon-root": { fontSize: 20 },
            "&.Mui-selected": {
              color: `${rw.cyan} !important`,
              "&::before": {
                content: '""',
                position: "absolute",
                top: 0,
                left: 8,
                right: 8,
                height: "2px",
                bgcolor: rw.cyan,
              },
            },
            "& .MuiBottomNavigationAction-label": {
              maxWidth: "100%",
              fontFamily: fontStacks.mono,
              fontSize: "0.625rem",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              lineHeight: 1.2,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              "&.Mui-selected": { fontSize: "0.625rem", fontWeight: 600 },
            },
          },
        }}
      >
        {destinations.map((destination) => (
          <BottomNavigationAction
            key={destination.id}
            component={NextLink}
            href={destination.href}
            value={destination.id}
            label={destination.label}
            icon={destination.icon}
            aria-label={destination.label}
          />
        ))}
      </BottomNavigation>
    </Paper>
  );
}
