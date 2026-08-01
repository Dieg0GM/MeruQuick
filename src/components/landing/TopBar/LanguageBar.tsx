"use client";

import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

import { designTokens } from "@/styles/theme";
import { detectBrowserLanguage } from "@/lib/i18n/detectBrowserLanguage";
import { useLocale } from "@/lib/i18n";
import {
  LOCALE_DISPLAY_NAMES,
  type Locale,
} from "@/lib/i18n/config";

const SESSION_STORAGE_KEY = "meruquick.topBar.dismissed";

/**
 * Top announcement bar that detects the browser language and
 * offers to switch to it. Edge-to-edge, full-width, blue →
 * indigo → violet gradient. Hidden when:
 *  - the user has already dismissed it this session, or
 *  - the browser language matches the active locale, or
 *  - we are server-rendering and have no `navigator`, or
 *  - `prefers-reduced-motion: reduce` is set and the bar
 *    is not visible at mount.
 *
 * The bar lives in the global layout (above the AppHeader) so
 * every page on the landing benefits from it.
 */
export function LanguageBar() {
  const { messages, locale, setLocale } = useLocale();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [targetLocale, setTargetLocale] = useState<Locale | null>(null);
  const [mounted, setMounted] = useState(false);

  // Detect on mount only. We avoid a setState in effect for the
  // initial visibility (a no-op if dismissed), but the
  // browser-locale check itself is a one-shot effect.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setMounted(true);
    if (typeof window === "undefined") return;
    const dismissed = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (dismissed === "1") return;
    const detected = detectBrowserLanguage(
      window.navigator?.languages ?? window.navigator?.language,
    );
    if (!detected) return;
    if (detected === locale) return;
    setTargetLocale(detected);
    setVisible(true);
  }, [locale]);
  /* eslint-enable react-hooks/set-state-in-effect */

  const handleDismiss = () => {
    if (typeof window !== "undefined") {
      window.sessionStorage.setItem(SESSION_STORAGE_KEY, "1");
    }
    setVisible(false);
  };

  const handleSwitch = () => {
    if (!targetLocale) return;
    setLocale(targetLocale);
    handleDismiss();
  };

  // Don't render on the server or before the first client mount.
  if (!mounted) return null;

  return (
    <AnimatePresence>
      {visible && targetLocale ? (
        <motion.div
          key="language-bar"
          initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -16 }}
          transition={{
            duration: 0.24,
            ease: "easeOut",
          }}
          style={{ position: "relative", zIndex: 1 }}
        >
          <Box
            role="region"
            aria-label={messages.topBar.message.replace(
              "{lang}",
              LOCALE_DISPLAY_NAMES[locale][targetLocale],
            )}
            sx={{
              width: "100%",
              background: designTokens.topBarGradient,
              color: "common.white",
            }}
          >
            <Stack
              direction="row"
              spacing={{ xs: 1, sm: 1.5 }}
              sx={{
                alignItems: "center",
                justifyContent: "center",
                maxWidth: 1700,
                mx: "auto",
                px: { xs: 1.5, sm: 2.5, md: 4 },
                py: { xs: 0.75, sm: 1 },
                minHeight: { xs: 40, sm: 44 },
              }}
            >
              <Box
                aria-hidden
                sx={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  bgcolor: "rgba(255, 255, 255, 0.16)",
                  flexShrink: 0,
                }}
              >
                <LanguageRoundedIcon sx={{ fontSize: 16 }} />
              </Box>
              <Typography
                variant="body2"
                sx={{
                  color: "common.white",
                  fontWeight: 500,
                  fontSize: { xs: "0.8125rem", sm: "0.875rem" },
                  lineHeight: 1.4,
                  whiteSpace: { xs: "normal", sm: "nowrap" },
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  minWidth: 0,
                }}
              >
                {messages.topBar.message.replace(
                  "{lang}",
                  LOCALE_DISPLAY_NAMES[locale][targetLocale],
                )}
              </Typography>
              <Button
                onClick={handleSwitch}
                size="small"
                aria-label={messages.topBar.cta.replace(
                  "{lang}",
                  LOCALE_DISPLAY_NAMES[locale][targetLocale],
                )}
                sx={{
                  color: "#5146F5",
                  bgcolor: "common.white",
                  fontWeight: 700,
                  fontSize: { xs: "0.75rem", sm: "0.8125rem" },
                  px: { xs: 1.25, sm: 1.75 },
                  py: { xs: 0.5, sm: 0.5 },
                  minHeight: 32,
                  borderRadius: 999,
                  textTransform: "none",
                  whiteSpace: "nowrap",
                  "&:hover": {
                    bgcolor: "common.white",
                    opacity: 0.92,
                  },
                }}
              >
                {messages.topBar.cta.replace(
                  "{lang}",
                  LOCALE_DISPLAY_NAMES[locale][targetLocale],
                )}
              </Button>
              <IconButton
                onClick={handleDismiss}
                aria-label={messages.topBar.close}
                size="small"
                sx={{
                  color: "rgba(255, 255, 255, 0.85)",
                  ml: { xs: 0.25, sm: 0.5 },
                  "&:hover": {
                    color: "common.white",
                    bgcolor: "rgba(255, 255, 255, 0.10)",
                  },
                }}
              >
                <CloseRoundedIcon sx={{ fontSize: 18 }} />
              </IconButton>
            </Stack>
          </Box>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
