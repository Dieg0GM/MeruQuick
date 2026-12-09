"use client";

import { Box } from "@mui/material";
import { useSearchParams } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

import {
  emitMobileRuntimeDebug,
  getMobileRuntimeDebugServerSnapshot,
  getMobileRuntimeDebugSnapshot,
  subscribeMobileRuntimeDebug,
} from "@/lib/debug/mobileRuntimeDebug";

function formatValue(value: unknown) {
  if (value === undefined) return "—";
  if (typeof value === "boolean") return value ? "true" : "false";
  return String(value);
}

function runtimeErrorMessage(value: unknown) {
  if (value instanceof Error) return `${value.name}: ${value.message}`;
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value);
  } catch {
    return String(value);
  }
}

export function MobileRuntimeDebug() {
  const searchParams = useSearchParams();
  const enabled = searchParams.get("mobileDebug") === "1";

  if (!enabled) return null;
  return <ActiveMobileRuntimeDebug />;
}

function ActiveMobileRuntimeDebug() {
  const snapshot = useSyncExternalStore(
    subscribeMobileRuntimeDebug,
    getMobileRuntimeDebugSnapshot,
    getMobileRuntimeDebugServerSnapshot,
  );
  const { values, events } = snapshot;

  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      emitMobileRuntimeDebug("window error", {
        lastRuntimeError: runtimeErrorMessage(event.error ?? event.message),
      });
    };
    const handleRejection = (event: PromiseRejectionEvent) => {
      emitMobileRuntimeDebug("unhandled rejection", {
        lastRuntimeError: runtimeErrorMessage(event.reason),
      });
    };
    const handleVisibility = () => {
      emitMobileRuntimeDebug("visibility change", {
        visibilityState: document.visibilityState,
      });
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleRejection);
    document.addEventListener("visibilitychange", handleVisibility);
    emitMobileRuntimeDebug("debug panel mounted", {
      visibilityState: document.visibilityState,
      lastRuntimeError: null,
      matchMediaReduce: window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches,
    });

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleRejection);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const rows: Array<[string, unknown]> = [
    ["mounted", values.mounted],
    ["prefersReducedMotion", values.prefersReducedMotion],
    ["matchMediaReduce", values.matchMediaReduce],
    ["isDesktopMotion", values.isDesktopMotion],
    ["stageIndex", values.stageIndex],
    ["timerActive", values.timerActive],
    ["timerScheduledAt", values.timerScheduledAt],
    ["timerFiredAt", values.timerFiredAt],
    ["cleanupReason", values.cleanupReason],
    ["heroMountCount", values.heroMountCount],
    ["visibilityState", values.visibilityState],
    ["languageSelectOpen", values.languageSelectOpen],
    ["currentLocale", values.currentLocale],
    ["lastPointerEvent", values.lastPointerEvent],
    ["elementAtPointer", values.elementAtPointer],
    ["selectBounds", values.selectBounds],
    ["portalCount", values.portalCount],
    ["menuCount", values.menuCount],
    ["listboxCount", values.listboxCount],
    ["lastRuntimeError", values.lastRuntimeError],
  ];

  return (
    <Box
      aria-label="Mobile runtime debug information"
      sx={{
        position: "fixed",
        top: 96,
        left: 8,
        zIndex: 99999,
        width: "min(320px, calc(100vw - 16px))",
        maxHeight: "60vh",
        overflow: "auto",
        pointerEvents: "none",
        opacity: 1,
        display: "block",
        bgcolor: "rgba(0, 0, 0, 0.96)",
        color: "#fff",
        border: "2px solid #52e6ff",
        borderRadius: 1.5,
        boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
        p: 1,
        fontFamily: "monospace",
        fontSize: "11px",
        lineHeight: 1.28,
        whiteSpace: "pre-wrap",
        overflowWrap: "anywhere",
      }}
    >
      <Box sx={{ color: "#7ee7ff", fontWeight: 800, mb: 0.5 }}>
        MOBILE DEBUG ACTIVE
      </Box>
      {rows.map(([label, value]) => (
        <Box key={label}>
          <Box component="span" sx={{ color: "#aab8cf" }}>
            {label}: {" "}
          </Box>
          {formatValue(value)}
        </Box>
      ))}
      <Box sx={{ color: "#7ee7ff", fontWeight: 800, mt: 0.75 }}>
        LAST 8 EVENTS
      </Box>
      {events.length === 0 ? (
        <Box>—</Box>
      ) : (
        events.map((event, index) => (
          <Box key={`${event.elapsedMs}-${event.label}-${index}`}>
            +{event.elapsedMs}ms {event.label}
          </Box>
        ))
      )}
    </Box>
  );
}
