export type MobileRuntimeDebugValues = {
  mounted?: boolean;
  prefersReducedMotion?: boolean;
  matchMediaReduce?: boolean;
  isDesktopMotion?: boolean;
  stageIndex?: number;
  timerActive?: boolean;
  timerScheduledAt?: number;
  timerFiredAt?: number;
  cleanupReason?: string;
  heroMountCount?: number;
  visibilityState?: DocumentVisibilityState;
  languageSelectOpen?: boolean;
  currentLocale?: string;
  lastPointerEvent?: string;
  elementAtPointer?: string;
  selectBounds?: string;
  portalCount?: number;
  menuCount?: number;
  listboxCount?: number;
  lastRuntimeError?: string | null;
};

export type MobileRuntimeDebugEvent = {
  elapsedMs: number;
  label: string;
  values: MobileRuntimeDebugValues;
};

export type MobileRuntimeDebugSnapshot = {
  values: MobileRuntimeDebugValues;
  events: MobileRuntimeDebugEvent[];
};

const EMPTY_SNAPSHOT: MobileRuntimeDebugSnapshot = {
  values: {},
  events: [],
};

let snapshot = EMPTY_SNAPSHOT;
let debugStartedAt: number | null = null;
let heroMountCount = 0;
const listeners = new Set<() => void>();

export function isMobileDebugEnabled() {
  return (
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("mobileDebug") === "1"
  );
}

// Kept as an alias while the temporary instrumentation is installed.
export const isMobileRuntimeDebugEnabled = isMobileDebugEnabled;

export function getMobileRuntimeDebugSnapshot() {
  return snapshot;
}

export function getMobileRuntimeDebugServerSnapshot() {
  return EMPTY_SNAPSHOT;
}

export function subscribeMobileRuntimeDebug(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function notifyMobileRuntimeDebug() {
  listeners.forEach((listener) => listener());
}

export function updateMobileRuntimeDebug(values: MobileRuntimeDebugValues) {
  if (!isMobileDebugEnabled()) return;
  snapshot = {
    ...snapshot,
    values: { ...snapshot.values, ...values },
  };
  notifyMobileRuntimeDebug();
}

export function pushMobileRuntimeDebugEvent(
  label: string,
  values: MobileRuntimeDebugValues = {},
) {
  if (!isMobileDebugEnabled()) return;

  const now = performance.now();
  debugStartedAt ??= now;
  const event: MobileRuntimeDebugEvent = {
    elapsedMs: Math.round(now - debugStartedAt),
    label,
    values,
  };

  snapshot = {
    values: { ...snapshot.values, ...values },
    events: [...snapshot.events, event].slice(-8),
  };
  notifyMobileRuntimeDebug();
}

export const emitMobileRuntimeDebug = pushMobileRuntimeDebugEvent;

export function resetMobileRuntimeDebug() {
  snapshot = EMPTY_SNAPSHOT;
  debugStartedAt = null;
  heroMountCount = 0;
  notifyMobileRuntimeDebug();
}

export function registerDebugHeroMount() {
  if (!isMobileDebugEnabled()) return;
  heroMountCount += 1;
  pushMobileRuntimeDebugEvent("hero mounted", { heroMountCount });
}

export function registerDebugHeroUnmount() {
  if (!isMobileDebugEnabled()) return;
  heroMountCount = Math.max(0, heroMountCount - 1);
  pushMobileRuntimeDebugEvent("hero unmounted", { heroMountCount });
}

export function describeDebugElement(value: EventTarget | Element | null) {
  if (!(value instanceof Element)) return value ? value.constructor.name : "none";

  const id = value.id ? `#${value.id}` : "";
  const classes = Array.from(value.classList).slice(0, 3).join(".");
  return `${value.tagName.toLowerCase()}${id}${classes ? `.${classes}` : ""}`;
}

export function formatDebugBounds(rect: DOMRect) {
  return [rect.left, rect.top, rect.width, rect.height]
    .map((value) => Math.round(value))
    .join(",");
}
