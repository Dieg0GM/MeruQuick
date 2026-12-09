"use client";

import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import { MenuItem, Select, type SelectChangeEvent } from "@mui/material";
import {
  useEffect,
  type MouseEvent,
  type PointerEvent,
  type TouchEvent,
} from "react";

import {
  describeDebugElement,
  emitMobileRuntimeDebug,
  formatDebugBounds,
  isMobileRuntimeDebugEnabled,
} from "@/lib/debug/mobileRuntimeDebug";
import { LOCALE_LABELS, SUPPORTED_LOCALES, useLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

interface LanguageSwitcherProps {
  tone?: "light" | "dark";
}

/**
 * Compact locale switcher used in the header and footer.
 * Preserves MUI <Select> semantics for accessibility and tests.
 */
export function LanguageSwitcher({ tone = "light" }: LanguageSwitcherProps) {
  const { locale, setLocale } = useLocale();
  const isDark = tone === "dark";

  useEffect(() => {
    if (!isMobileRuntimeDebugEnabled()) return;
    emitMobileRuntimeDebug("language switcher mounted", {
      currentLocale: locale,
      languageSelectOpen: false,
    });
  }, [locale]);

  const inspectMenu = () => {
    if (!isMobileRuntimeDebugEnabled()) return;
    window.requestAnimationFrame(() => {
      emitMobileRuntimeDebug("language portal inspection", {
        portalCount: document.querySelectorAll(".MuiModal-root").length,
        menuCount: document.querySelectorAll(".MuiMenu-root").length,
        listboxCount: document.querySelectorAll('[role="listbox"]').length,
      });
    });
  };

  const recordPointer = (
    label: string,
    event:
      | PointerEvent<HTMLElement>
      | TouchEvent<HTMLElement>
      | MouseEvent<HTMLElement>,
  ) => {
    if (!isMobileRuntimeDebugEnabled()) return;
    const point =
      "touches" in event && event.touches.length > 0
        ? event.touches[0]
        : "clientX" in event
          ? event
          : null;
    const bounds = event.currentTarget.getBoundingClientRect();
    const clientX = point?.clientX ?? 0;
    const clientY = point?.clientY ?? 0;
    emitMobileRuntimeDebug(label, {
      lastPointerEvent: `${label} @ ${Math.round(clientX)},${Math.round(clientY)} target=${describeDebugElement(event.target)} current=${describeDebugElement(event.currentTarget)}`,
      elementAtPointer: describeDebugElement(
        document.elementFromPoint(clientX, clientY),
      ),
      selectBounds: formatDebugBounds(bounds),
      currentLocale: locale,
    });
  };

  const handleChange = (event: SelectChangeEvent<string>) => {
    emitMobileRuntimeDebug("language change", {
      currentLocale: event.target.value,
      languageSelectOpen: false,
    });
    setLocale(event.target.value as Locale);
  };

  return (
    <Select
      size="small"
      value={locale}
      onChange={handleChange}
      onPointerDown={(event) => recordPointer("pointerdown", event)}
      onTouchStart={(event) => recordPointer("touchstart", event)}
      onClick={(event) => recordPointer("click", event)}
      onOpen={() => {
        emitMobileRuntimeDebug("language open", {
          languageSelectOpen: true,
          currentLocale: locale,
        });
        inspectMenu();
      }}
      onClose={() => {
        emitMobileRuntimeDebug("language close", {
          languageSelectOpen: false,
          currentLocale: locale,
        });
        inspectMenu();
      }}
      aria-label="Language"
      startAdornment={
        <LanguageRoundedIcon
          sx={{
            fontSize: 16,
            color: isDark ? rw.cyan : rw.textSecondary,
            mr: 0.5,
          }}
        />
      }
      sx={{
        width: { xs: 108, sm: 124 },
        minWidth: { xs: 108, sm: 124 },
        minHeight: 36,
        flexShrink: 0,
        fontFamily: fontStacks.mono,
        fontSize: "0.75rem",
        fontWeight: 500,
        letterSpacing: "0.04em",
        borderRadius: 0,
        bgcolor: isDark ? "rgba(255, 255, 255, 0.04)" : rw.paper,
        color: isDark ? "#FFFFFF" : rw.text,
        "& .MuiSelect-select": {
          minHeight: "unset !important",
          py: 0.75,
          pl: 0.5,
          pr: "26px !important",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0.5,
          fontSize: "0.75rem",
        },
        "& .MuiSvgIcon-root": {
          color: isDark ? "rgba(255,255,255,0.65)" : rw.textSecondary,
        },
        "& fieldset": {
          border: "1px solid",
          borderColor: isDark ? "rgba(255, 255, 255, 0.16)" : rw.hairline,
          borderRadius: 0,
        },
        "&:hover fieldset": {
          borderColor: isDark ? rw.cyan : rw.text,
        },
        "&.Mui-focused fieldset": {
          borderColor: rw.cyan,
          borderWidth: 1,
        },
      }}
    >
      {SUPPORTED_LOCALES.map((code) => (
        <MenuItem
          key={code}
          value={code}
          dense
          sx={{
            fontFamily: fontStacks.mono,
            fontSize: "0.75rem",
            letterSpacing: "0.03em",
          }}
        >
          {LOCALE_LABELS[code]}
        </MenuItem>
      ))}
    </Select>
  );
}
