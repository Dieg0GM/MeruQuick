"use client";

import AddPhotoAlternateRoundedIcon from "@mui/icons-material/AddPhotoAlternateRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import {
  BottomNavigation,
  BottomNavigationAction,
  Paper,
} from "@mui/material";
import { usePathname, useRouter } from "next/navigation";
import { useMemo } from "react";

import { useLocale } from "@/lib/i18n";

const ROUTES = ["/", "/generator", "/drafts", "/account"] as const;

export function MobileNav() {
  const { messages } = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  const value = useMemo(() => {
    if (!pathname) return 0;
    if (pathname === "/") return 0;
    if (pathname.startsWith("/generator")) return 1;
    if (pathname.startsWith("/drafts")) return 2;
    if (
      pathname.startsWith("/account") ||
      pathname.startsWith("/plan") ||
      pathname.startsWith("/login") ||
      pathname.startsWith("/signup")
    )
      return 3;
    return 0;
  }, [pathname]);

  return (
    <Paper
      elevation={0}
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        display: { xs: "block", md: "none" },
        zIndex: (theme) => theme.zIndex.appBar,
        borderTop: 1,
        borderColor: "divider",
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        bgcolor: "background.paper",
        backdropFilter: "saturate(180%) blur(12px)",
      }}
    >
      <BottomNavigation
        showLabels
        value={value}
        onChange={(_event, newValue: number) => {
          const target = ROUTES[newValue];
          if (target) router.push(target);
        }}
        sx={{
          "& .MuiBottomNavigationAction-root": {
            transition: (theme) =>
              theme.transitions.create(["color", "background-color"], {
                duration: 120,
              }),
          },
        }}
      >
        <BottomNavigationAction
          label={messages.nav.home}
          icon={<HomeRoundedIcon />}
        />
        <BottomNavigationAction
          label={messages.nav.generator}
          icon={<AddPhotoAlternateRoundedIcon />}
        />
        <BottomNavigationAction
          label={messages.nav.drafts}
          icon={<DescriptionRoundedIcon />}
        />
        <BottomNavigationAction
          label={messages.nav.account}
          icon={<PersonRoundedIcon />}
        />
      </BottomNavigation>
    </Paper>
  );
}
