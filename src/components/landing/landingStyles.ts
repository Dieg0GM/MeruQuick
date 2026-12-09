import { rw } from "@/styles/theme";

/**
 * Landing color tokens (Rollway direction). Names are kept stable so
 * existing imports keep compiling; values now come from the theme.
 * Dark keys describe the ink sections (hero, AI check, trust).
 */
export const landingColors = {
  background: rw.ink,
  backgroundDeep: rw.inkDeep,
  surfaceLow: "#0B111F",
  surface: rw.inkRaised,
  surfaceHigh: "#161E30",
  surfaceHighest: "#1E273B",
  text: rw.onDark,
  textMuted: rw.onDarkSecondary,
  primary: rw.cyan,
  primaryStrong: rw.cyan,
  cyan: rw.cyan,
  amber: "#FFB869",
  border: rw.hairlineDark,
  borderStrong: "rgba(31, 209, 249, 0.35)",
} as const;

/** Light framed-section tokens (Rollway canvas + white frame). */
export const landingLight = {
  canvas: rw.canvas,
  paper: rw.paper,
  text: rw.text,
  textSecondary: rw.textSecondary,
  textMuted: rw.textMuted,
  hairline: rw.hairline,
  node: rw.hairlineStrong,
} as const;

/** Inner content width: the Rollway 1240px frame. */
export const landingInnerSx = {
  width: "100%",
  maxWidth: rw.frameMax,
  mx: "auto",
  px: { xs: 2.5, sm: 6 },
} as const;
