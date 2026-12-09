"use client";

import { createTheme } from "@mui/material/styles";

/**
 * MeruQuick Design System — MUI theme (Rollway direction, R-1).
 *
 * Technical, editorial, high-contrast. One dark ink canvas, one cool
 * light canvas, one electric cyan accent. Sharp 0px geometry, no
 * shadows: depth comes from 1px hairlines. Geist for text, Geist Mono
 * (uppercase) for labels, buttons and navigation. Noto Sans JP is the
 * Japanese fallback for both stacks.
 *
 * Exported names (`designTokens`, `theme`, `colors`, `surface`, `glow`)
 * are kept stable so existing imports keep compiling. Palette keys
 * `indigo` / `violet` are kept as aliases and now resolve to the cyan /
 * lavender scales.
 *
 * All visual decisions are documented in `DESIGN_SYSTEM.md`.
 */

const cyan = {
  50: "#ECFBFF",
  100: "#DDF7FD",
  200: "#B5EEFC",
  300: "#7FE3FB",
  400: "#4FDAFA",
  500: "#1FD1F9",
  600: "#0AA6CC",
  700: "#067A97",
  800: "#066A84",
  900: "#04485A",
} as const;

const lavenderScale = {
  50: "#F4F2FF",
  100: "#E7E2FF",
  300: "#C8C5FF",
  500: "#B4A6FF",
  600: "#8F7DF0",
  700: "#5B49C9",
} as const;

const palette = {
  // Cool slate neutrals (Rollway). 900 = ink text on light.
  gray: {
    0: "#FFFFFF",
    25: "#FAFBFD",
    50: "#F4F7FB",
    100: "#EDF1F7",
    200: "#DFE4EE",
    300: "#C9D0DD",
    400: "#A3ABBF",
    500: "#8790A8",
    600: "#4A5470",
    700: "#2E3752",
    800: "#161E36",
    900: "#0A1124",
  },
  ink: {
    950: "#03060D",
    900: "#060A14",
    850: "#0B111F",
    800: "#0F1626",
    700: "#161E30",
    600: "#1E273B",
  },
  cyan,
  // Alias kept for backwards compatibility: "indigo" now means cyan.
  indigo: cyan,
  lavender: lavenderScale,
  // Alias kept for backwards compatibility: "violet" now means lavender.
  violet: lavenderScale,
  mint: {
    100: "#D9FBEF",
    500: "#6EF0C2",
    700: "#0E8F68",
  },
  ice: "#DDF7FD",
  emerald: {
    50: "#ECFDF5",
    100: "#D1FAE5",
    500: "#10B981",
    600: "#047857",
  },
  amber: {
    50: "#FFFBEB",
    100: "#FEF3C7",
    500: "#F59E0B",
    600: "#B45309",
  },
  red: {
    50: "#FEF2F2",
    100: "#FEE2E2",
    500: "#EF4444",
    600: "#DC2626",
  },
  // Legacy dark keys kept as aliases of the ink scale.
  night: {
    950: "#03060D",
    900: "#060A14",
    875: "#0B111F",
    825: "#0F1626",
    800: "#161E30",
    700: "#1E273B",
    600: "#2A3550",
  },
  electric: {
    500: "#1FD1F9",
    600: "#0AA6CC",
  },
} as const;

const glowColors = {
  cyan: "rgba(31, 209, 249, 0.28)",
  cyanSoft: "rgba(31, 209, 249, 0.16)",
  lavender: "rgba(180, 166, 255, 0.32)",
  mint: "rgba(110, 240, 194, 0.28)",
  // Legacy aliases.
  indigo: "rgba(31, 209, 249, 0.28)",
  violet: "rgba(180, 166, 255, 0.32)",
  electric: "rgba(31, 209, 249, 0.32)",
} as const;

const surfaceColors = {
  raised: "rgba(255, 255, 255, 0.04)",
  raisedHover: "rgba(255, 255, 255, 0.07)",
  panel: "rgba(255, 255, 255, 0.06)",
  border: "rgba(255, 255, 255, 0.10)",
  borderStrong: "rgba(255, 255, 255, 0.18)",
  scrim: "rgba(6, 10, 20, 0.92)",
  scrimLight: "rgba(6, 10, 20, 0.55)",
} as const;

export const fontStacks = {
  sans: [
    "var(--font-geist-sans)",
    "var(--font-noto-jp)",
    "-apple-system",
    "BlinkMacSystemFont",
    '"Hiragino Kaku Gothic ProN"',
    '"Yu Gothic"',
    "Meiryo",
    "sans-serif",
  ].join(","),
  mono: [
    "var(--font-geist-mono)",
    "var(--font-noto-jp)",
    "ui-monospace",
    "SFMono-Regular",
    "Menlo",
    "monospace",
  ].join(","),
} as const;

/** Rollway semantic tokens. Prefer these in new code. */
export const rw = {
  ink: palette.ink[900],
  inkDeep: palette.ink[950],
  inkRaised: palette.ink[800],
  canvas: palette.gray[50],
  paper: palette.gray[0],
  paperAlt: palette.gray[25],
  cyan: cyan[500],
  cyanText: cyan[700],
  cyanHover: cyan[600],
  ice: palette.ice,
  lavender: lavenderScale[500],
  mint: palette.mint[500],
  text: palette.gray[900],
  textSecondary: palette.gray[600],
  textMuted: palette.gray[500],
  onDark: "#FFFFFF",
  onDarkSecondary: "rgba(255, 255, 255, 0.65)",
  onDarkMuted: "rgba(255, 255, 255, 0.45)",
  hairline: palette.gray[200],
  hairlineStrong: palette.gray[300],
  hairlineDark: "rgba(255, 255, 255, 0.10)",
  frameMax: 1240,
  ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  easeCss: "cubic-bezier(0.22, 1, 0.36, 1)",
  dotGridCyan:
    "radial-gradient(rgba(31, 209, 249, 0.16) 1px, transparent 1.4px)",
  dotGridInk:
    "radial-gradient(rgba(10, 17, 36, 0.14) 1px, transparent 1.4px)",
} as const;

export const designTokens = {
  palette,
  spacing: (n: number) => `${n * 8}px`,
  // Sharp geometry everywhere. Keys kept for compatibility.
  radius: {
    xs: 0,
    sm: 0,
    md: 0,
    lg: 0,
    xl: 0,
    "2xl": 0,
    "3xl": 0,
    pill: 0,
  },
  radiusHero: 0,
  radiusPanel: 0,
  shadow: {
    xs: "none",
    sm: "none",
    md: "none",
    lg: "none",
    xl: "none",
    ringPrimary: "0 0 0 3px rgba(31, 209, 249, 0.28)",
    ringError: "0 0 0 3px rgba(239, 68, 68, 0.18)",
    heroGlow: "none",
    heroInset: "none",
    floating: "none",
  },
  motion: {
    durationFast: 120,
    durationBase: 200,
    durationSlow: 320,
    easingStandard: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingDecelerate: "cubic-bezier(0.16, 1, 0.3, 1)",
    easingAccelerate: "cubic-bezier(0.7, 0, 0.84, 0)",
    durationCycle: 2800,
    durationStep: 480,
    easingDemo: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  glow: glowColors,
  surface: surfaceColors,
  heroWordGradient: `linear-gradient(135deg, ${cyan[500]} 0%, ${lavenderScale[500]} 100%)`,
  topBarGradient: `linear-gradient(90deg, ${cyan[500]} 0%, ${cyan[500]} 100%)`,
  rw,
  fonts: fontStacks,
} as const;

const fastTransition = `background-color ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}, color ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}, border-color ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}, box-shadow ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}`;

const monoLabel = {
  fontFamily: fontStacks.mono,
  textTransform: "uppercase" as const,
  letterSpacing: "0.08em",
};

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
    primary: {
      main: cyan[500],
      light: cyan[100],
      dark: cyan[700],
      contrastText: palette.ink[900],
      50: cyan[50],
    },
    secondary: {
      main: lavenderScale[500],
      light: lavenderScale[100],
      dark: lavenderScale[700],
      contrastText: palette.ink[900],
      50: lavenderScale[50],
    },
    success: {
      main: palette.emerald[500],
      light: palette.emerald[100],
      dark: palette.emerald[600],
      contrastText: palette.gray[0],
    },
    warning: {
      main: palette.amber[500],
      light: palette.amber[100],
      dark: palette.amber[600],
      contrastText: palette.gray[900],
    },
    error: {
      main: palette.red[500],
      light: palette.red[100],
      dark: palette.red[600],
      contrastText: palette.gray[0],
    },
    info: {
      main: cyan[600],
      light: cyan[50],
      dark: cyan[800],
      contrastText: palette.ink[900],
    },
    grey: {
      50: palette.gray[50],
      100: palette.gray[100],
      200: palette.gray[200],
      300: palette.gray[300],
      400: palette.gray[400],
      500: palette.gray[500],
      600: palette.gray[600],
      700: palette.gray[700],
      800: palette.gray[800],
      900: palette.gray[900],
    },
    background: {
      default: palette.gray[50],
      paper: palette.gray[0],
    },
    text: {
      primary: palette.gray[900],
      secondary: palette.gray[600],
      disabled: palette.gray[400],
    },
    divider: palette.gray[200],
  },
  typography: {
    fontFamily: fontStacks.sans,
    h1: {
      fontSize: "clamp(2.25rem, 4.2vw, 3.5rem)",
      fontWeight: 400,
      lineHeight: 1.06,
      letterSpacing: "-0.035em",
    },
    h2: {
      fontSize: "clamp(1.875rem, 3.2vw, 2.75rem)",
      fontWeight: 400,
      lineHeight: 1.1,
      letterSpacing: "-0.025em",
    },
    h3: {
      fontSize: "1.375rem",
      fontWeight: 500,
      lineHeight: 1.25,
      letterSpacing: "-0.015em",
    },
    h4: {
      fontSize: "1.125rem",
      fontWeight: 500,
      lineHeight: 1.4,
      letterSpacing: "-0.01em",
    },
    h5: {
      fontSize: "1rem",
      fontWeight: 500,
      lineHeight: 1.4,
    },
    h6: {
      ...monoLabel,
      fontSize: "0.75rem",
      fontWeight: 500,
      lineHeight: 1.4,
    },
    body1: { fontSize: "1rem", lineHeight: 1.55, letterSpacing: "-0.005em" },
    body2: { fontSize: "0.9375rem", lineHeight: 1.55 },
    caption: { fontSize: "0.75rem", lineHeight: 1.45 },
    overline: {
      ...monoLabel,
      fontSize: "0.6875rem",
      lineHeight: 1.4,
      fontWeight: 500,
      letterSpacing: "0.1em",
    },
    button: {
      ...monoLabel,
      fontWeight: 500,
      fontSize: "0.75rem",
    },
  },
  shape: {
    borderRadius: 0,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFeatureSettings: '"cv11", "ss01"',
          backgroundColor: palette.gray[50],
        },
        "::selection": {
          backgroundColor: cyan[200],
          color: palette.gray[900],
        },
      },
    },
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: ({ ownerState }) => ({
          borderRadius: 0,
          paddingInline: 18,
          paddingBlock: 10,
          minHeight: 40,
          fontSize: "0.75rem",
          transition: fastTransition,
          ...(ownerState.variant === "contained" && {
            backgroundColor: cyan[500],
            color: palette.ink[900],
            boxShadow: "none",
            "&:hover": {
              backgroundColor: palette.ink[900],
              color: palette.gray[0],
              boxShadow: "none",
            },
            "&:active": { backgroundColor: palette.ink[800] },
            "&.Mui-disabled": {
              backgroundColor: palette.gray[100],
              color: palette.gray[400],
            },
          }),
          ...(ownerState.variant === "outlined" && {
            border: `1px solid ${palette.gray[200]}`,
            color: palette.gray[900],
            backgroundColor: palette.gray[0],
            "&:hover": {
              borderColor: palette.gray[900],
              backgroundColor: palette.gray[0],
            },
            "&.Mui-disabled": {
              borderColor: palette.gray[200],
              color: palette.gray[400],
            },
          }),
          ...(ownerState.variant === "text" && {
            color: palette.gray[900],
            "&:hover": { backgroundColor: cyan[50], color: palette.gray[900] },
          }),
        }),
        sizeSmall: { paddingInline: 12, paddingBlock: 6, minHeight: 34, fontSize: "0.6875rem" },
        sizeLarge: { paddingInline: 22, paddingBlock: 12, minHeight: 48, fontSize: "0.8125rem" },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          color: palette.gray[600],
          transition: fastTransition,
          "&:hover": { backgroundColor: palette.gray[100], color: palette.gray[900] },
        },
        sizeSmall: { padding: 6 },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundImage: "none",
          borderRadius: 0,
          boxShadow: "none",
        },
        outlined: {
          borderColor: palette.gray[200],
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          border: `1px solid ${palette.gray[200]}`,
          marginTop: 4,
        },
      },
    },
    MuiPopover: {
      styleOverrides: {
        paper: { border: `1px solid ${palette.gray[200]}` },
      },
    },
    MuiAutocomplete: {
      styleOverrides: {
        paper: { border: `1px solid ${palette.gray[200]}`, borderRadius: 0 },
        tag: { borderRadius: 0 },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: { borderRadius: 0, border: `1px solid ${palette.gray[200]}` },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: { fontWeight: 500, letterSpacing: "-0.015em" },
      },
    },
    MuiSnackbarContent: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundColor: palette.ink[900],
          color: palette.gray[0],
          fontFamily: fontStacks.mono,
          fontSize: "0.75rem",
          letterSpacing: "0.06em",
          borderLeft: `3px solid ${cyan[500]}`,
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0, variant: "outlined" },
      styleOverrides: {
        root: {
          borderColor: palette.gray[200],
          borderRadius: 0,
        },
      },
    },
    MuiAppBar: {
      defaultProps: { color: "transparent", elevation: 0 },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          backgroundColor: palette.gray[0],
          fontSize: "0.9375rem",
          transition: `border-color ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}, box-shadow ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}`,
          "& fieldset": { borderColor: palette.gray[200] },
          "&:hover fieldset": { borderColor: palette.gray[400] },
          "&.Mui-focused fieldset": {
            borderColor: palette.gray[900],
            borderWidth: 1,
            boxShadow: designTokens.shadow.ringPrimary,
          },
          "&.Mui-error fieldset": { borderColor: palette.red[500] },
          "&.Mui-error.Mui-focused fieldset": {
            boxShadow: designTokens.shadow.ringError,
          },
        },
        input: { paddingBlock: 11, paddingInline: 12 },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          color: palette.gray[600],
          "&.Mui-focused": { color: palette.gray[900] },
        },
      },
    },
    MuiFormLabel: {
      styleOverrides: {
        root: {
          "&.Mui-focused": { color: palette.gray[900] },
        },
      },
    },
    MuiFormHelperText: {
      styleOverrides: {
        root: {
          marginInline: 0,
          fontSize: "0.75rem",
          color: palette.gray[600],
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          fontWeight: 500,
          fontSize: "0.8125rem",
          height: 28,
          borderColor: palette.gray[200],
          backgroundColor: palette.gray[50],
          color: palette.gray[800],
          transition: fastTransition,
        },
        sizeSmall: { height: 24, fontSize: "0.75rem" },
        filled: {
          backgroundColor: palette.gray[100],
          "&:hover": { backgroundColor: palette.gray[200] },
        },
        colorPrimary: {
          backgroundColor: cyan[500],
          color: palette.ink[900],
          "&:hover": { backgroundColor: cyan[400] },
        },
        outlined: {
          backgroundColor: palette.gray[0],
          "&:hover": { backgroundColor: palette.gray[50] },
          "&.MuiChip-colorPrimary": {
            borderColor: palette.gray[900],
            color: palette.gray[900],
            backgroundColor: cyan[50],
          },
        },
        deleteIcon: {
          color: "currentColor",
          opacity: 0.5,
          "&:hover": { opacity: 1, color: "currentColor" },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          borderRadius: 0,
          fontFamily: fontStacks.mono,
          fontSize: "0.6875rem",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: palette.gray[600],
          borderColor: palette.gray[200],
          "&.Mui-selected": {
            backgroundColor: palette.ink[900],
            color: cyan[500],
            "&:hover": { backgroundColor: palette.ink[800] },
          },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: palette.gray[200] },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          borderRadius: 0,
          fontSize: "0.875rem",
          border: "1px solid",
          borderLeftWidth: 3,
          padding: "10px 14px",
          ...(ownerState.severity === "success" && {
            backgroundColor: palette.emerald[50],
            color: palette.emerald[600],
            borderColor: palette.emerald[100],
            borderLeftColor: palette.emerald[500],
          }),
          ...(ownerState.severity === "warning" && {
            backgroundColor: palette.amber[50],
            color: palette.amber[600],
            borderColor: palette.amber[100],
            borderLeftColor: palette.amber[500],
          }),
          ...(ownerState.severity === "error" && {
            backgroundColor: palette.red[50],
            color: palette.red[600],
            borderColor: palette.red[100],
            borderLeftColor: palette.red[500],
          }),
          ...(ownerState.severity === "info" && {
            backgroundColor: cyan[50],
            color: palette.gray[800],
            borderColor: cyan[100],
            borderLeftColor: cyan[500],
          }),
        }),
        icon: { paddingTop: 1 },
        message: { padding: 0 },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: palette.ink[900],
          color: palette.gray[0],
          fontFamily: fontStacks.mono,
          fontSize: "0.6875rem",
          letterSpacing: "0.04em",
          fontWeight: 500,
          borderRadius: 0,
          padding: "6px 8px",
        },
        arrow: { color: palette.ink[900] },
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: { fontSize: "0.9375rem" },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontSize: "0.9375rem",
          minHeight: 36,
          "&.Mui-selected": { backgroundColor: cyan[50] },
          "&.Mui-selected:hover": { backgroundColor: cyan[100] },
        },
      },
    },
    MuiCircularProgress: {
      styleOverrides: {
        root: { color: cyan[600] },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 4,
          borderRadius: 0,
          backgroundColor: palette.gray[100],
        },
        bar: { borderRadius: 0, backgroundColor: cyan[500] },
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        root: { height: 60, backgroundColor: "transparent" },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          color: "rgba(255, 255, 255, 0.55)",
          minWidth: 0,
          "&.Mui-selected": { color: cyan[500] },
          "& .MuiBottomNavigationAction-label": {
            fontFamily: fontStacks.mono,
            fontSize: "0.625rem",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            fontWeight: 500,
            marginTop: 4,
            transition: "none",
          },
          "&.Mui-selected .MuiBottomNavigationAction-label": {
            fontSize: "0.625rem",
            fontWeight: 600,
          },
        },
      },
    },
    MuiLink: {
      defaultProps: { underline: "none" },
      styleOverrides: {
        root: {
          color: palette.gray[900],
          fontWeight: 500,
          textDecoration: "underline",
          textDecorationColor: cyan[500],
          textUnderlineOffset: "3px",
          transition: `color ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}`,
          "&:hover": { color: cyan[700] },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          ...monoLabel,
          fontSize: "0.6875rem",
          minHeight: 44,
          borderRadius: 0,
        },
      },
    },
  },
});

export const colors = palette;
export const surface = surfaceColors;
export const glow = glowColors;
