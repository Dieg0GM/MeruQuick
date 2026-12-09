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
    { id: "generator", href: "/generator", label: messages.nav.generator, icon: <AddPhotoAlternateRoundedIcon /> },
    { id: "drafts", href: "/drafts", label: messages.nav.drafts, icon: <DescriptionRoundedIcon /> },
    { id: "plan", href: "/plan", label: messages.nav.plan, icon: <CreditCardRoundedIcon /> },
    { id: "account", href: "/account", label: messages.nav.account, icon: <PersonRoundedIcon /> },
  ] satisfies Array<{ id: MobileRouteId; href: string; label: string; icon: React.ReactNode }>;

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
        borderTop: 1,
        borderColor: "divider",
        borderRadius: "16px 16px 0 0",
        bgcolor: "background.paper",
        backdropFilter: "saturate(180%) blur(12px)",
      }}
    >
      <BottomNavigation
        showLabels
        value={value}
        sx={{
          width: "100%",
          height: 72,
          px: 0.5,
          bgcolor: "transparent",
          "& .MuiBottomNavigationAction-root": {
            minWidth: 0,
            maxWidth: "none",
            minHeight: 64,
            flex: "1 1 20%",
            px: 0.25,
            py: 1,
            touchAction: "manipulation",
            transition: (theme) =>
              theme.transitions.create(["color", "background-color"], { duration: 120 }),
            "& .MuiSvgIcon-root": { fontSize: 24 },
            "& .MuiBottomNavigationAction-label": {
              maxWidth: "100%",
              fontSize: "0.6875rem",
              lineHeight: 1.25,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
              "&.Mui-selected": { fontSize: "0.75rem" },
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
