"use client";

import LanguageRoundedIcon from "@mui/icons-material/LanguageRounded";
import { MenuItem, Select, type SelectChangeEvent } from "@mui/material";
import { useEffect, type MouseEvent, type PointerEvent, type TouchEvent } from "react";

import {
  describeDebugElement,
  emitMobileRuntimeDebug,
  formatDebugBounds,
  isMobileRuntimeDebugEnabled,
} from "@/lib/debug/mobileRuntimeDebug";
import { LOCALE_LABELS, SUPPORTED_LOCALES, useLocale } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";

/**
 * Compact locale switcher used in the header. Icon-only on small
 * screens, expanded label on larger breakpoints.
 */
export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale();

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
          fontSize="small"
          sx={{ color: "text.secondary", mr: 0.5 }}
        />
      }
      sx={{
        width: { xs: 108, sm: 132 },
        minWidth: { xs: 108, sm: 132 },
        minHeight: 44,
        flexShrink: 0,
        fontSize: { xs: "0.875rem", sm: "0.9375rem" },
        fontWeight: 500,
        borderRadius: 999,
        "& .MuiSelect-select": {
          minHeight: "unset !important",
          py: 1,
          pl: 0.5,
          pr: "28px !important",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 0.5,
        },
        "& fieldset": { border: "1px solid", borderColor: "divider" },
        "&:hover fieldset": { borderColor: "grey.300" },
        "&.Mui-focused fieldset": { borderColor: "primary.main" },
      }}
    >
      {SUPPORTED_LOCALES.map((code) => (
        <MenuItem key={code} value={code} dense>
          {LOCALE_LABELS[code]}
        </MenuItem>
      ))}
    </Select>
  );
}
