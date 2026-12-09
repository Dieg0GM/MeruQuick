"use client";

import { createTheme } from "@mui/material/styles";

/**
 * MeruQuick Design System — MUI theme.
 *
 * Visual language inspired by Linear, Notion, Vercel and Stripe: neutral
 * surfaces, a single saturated primary (indigo), generous spacing, soft
 * shadows, and subtle motion. No Mercari red.
 *
 * All visual decisions are documented in `DESIGN_SYSTEM.md`.
 */

const palette = {
  // Cool neutral grayscale. Slightly blue-tinted to feel modern.
  gray: {
    0: "#FFFFFF",
    25: "#FAFAFB",
    50: "#F4F5F7",
    100: "#ECEDF0",
    200: "#E1E3E8",
    300: "#CFD2DA",
    400: "#A4A8B3",
    500: "#787C89",
    600: "#5B6172",
    700: "#3F4453",
    800: "#23262F",
    900: "#0B0B12",
  },
  // Saturated indigo. Modern, premium, neutral enough not to clash.
  indigo: {
    50: "#EEF0FE",
    100: "#E0E3FD",
    200: "#C6CBFB",
    300: "#A1A8F6",
    400: "#7C84F0",
    500: "#5E66E9",
    600: "#4F46E5",
    700: "#4338CA",
    800: "#3730A3",
    900: "#1E1B4B",
  },
  // Subtle violet for accents and gradients.
  violet: {
    50: "#F5F1FE",
    100: "#EDE5FD",
    500: "#8B5CF6",
    600: "#7C3AED",
  },
  // Semantic colors. Soft, professional, never loud.
  emerald: {
    50: "#ECFDF5",
    100: "#D1FAE5",
    500: "#10B981",
    600: "#059669",
  },
  amber: {
    50: "#FFFBEB",
    100: "#FEF3C7",
    500: "#F59E0B",
    600: "#D97706",
  },
  red: {
    50: "#FEF2F2",
    100: "#FEE2E2",
    500: "#EF4444",
    600: "#DC2626",
  },
  // H3.5-B2. Full landing dark palette. The entire landing lives
  // on these tones; light surfaces are exceptional (demo panel,
  // product mockups, occasional highlight cards). Tones follow
  // the spec: #070B1A (base) → deep navy → deep indigo → lighter
  // indigo for cards. Avoid pure black as a background.
  night: {
    950: "#070B1A",
    900: "#0B1026",
    875: "#11163A",
    825: "#171B4B",
    800: "#1F2456",
    700: "#2A3170",
    600: "#353D85",
  },
  // H3.5-B2. Electric blue accent. Used for the top-bar
  // gradient and one of the hero glow blobs.
  electric: {
    500: "#497BFF",
    600: "#2F6BFF",
  },
  // H3.5-B2. Soft lavender for text accents and the gradient
  // in the hero word highlight.
  lavender: {
    300: "#C8C5FF",
    500: "#A5B4FC",
  },
} as const;

// H3.5-B2. Glow color tokens. Stored as raw rgba strings so they
// can be dropped into gradients / box-shadow without extra
// indirection. Used across the dark landing (not only the hero).
const glowColors = {
  indigo: "rgba(79, 70, 229, 0.45)",
  violet: "rgba(124, 58, 237, 0.42)",
  cyan: "rgba(34, 211, 238, 0.28)",
  lavender: "rgba(165, 180, 252, 0.32)",
  electric: "rgba(73, 123, 255, 0.32)",
} as const;

// H3.5-B2. Surface tokens for the dark landing. rgba strings so
// they can be dropped directly into `bgcolor` / `borderColor`
// without indirection.
const surfaceColors = {
  raised: "rgba(255, 255, 255, 0.04)",
  raisedHover: "rgba(255, 255, 255, 0.07)",
  panel: "rgba(255, 255, 255, 0.06)",
  border: "rgba(165, 180, 252, 0.14)",
  borderStrong: "rgba(165, 180, 252, 0.24)",
  scrim: "rgba(11, 16, 38, 0.72)",
  scrimLight: "rgba(11, 16, 38, 0.55)",
} as const;

export const designTokens = {
  palette,
  // 8px base. Custom shape so MUI's default scale is bypassed.
  spacing: (n: number) => `${n * 8}px`,
  radius: {
    xs: 4,
    sm: 6,
    md: 8,
    lg: 12,
    xl: 16,
    "2xl": 20,
    "3xl": 24,
    pill: 999,
  },
  // H3.5-B. Hero-only radius tokens. hero = the dark hero
  // container; panel = the white demo panel inside it.
  radiusHero: 28,
  radiusPanel: 18,
  shadow: {
    xs: "0 1px 2px rgba(15, 18, 36, 0.04)",
    sm: "0 1px 3px rgba(15, 18, 36, 0.06), 0 1px 2px rgba(15, 18, 36, 0.04)",
    md: "0 4px 12px rgba(15, 18, 36, 0.06), 0 2px 4px rgba(15, 18, 36, 0.04)",
    lg: "0 12px 32px rgba(15, 18, 36, 0.08), 0 4px 8px rgba(15, 18, 36, 0.04)",
    xl: "0 24px 48px rgba(15, 18, 36, 0.10), 0 8px 16px rgba(15, 18, 36, 0.05)",
    ringPrimary: "0 0 0 3px rgba(79, 70, 229, 0.16)",
    ringError: "0 0 0 3px rgba(239, 68, 68, 0.16)",
    // H3.5-B. Hero-only shadow tokens. Used to lift the white
    // demo panel above the dark hero background.
    heroGlow:
      "0 30px 80px -30px rgba(8, 10, 28, 0.55), 0 8px 20px -8px rgba(8, 10, 28, 0.40)",
    heroInset: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
    floating: "0 8px 24px -10px rgba(8, 10, 28, 0.45)",
  },
  motion: {
    durationFast: 120,
    durationBase: 200,
    durationSlow: 320,
    easingStandard: "cubic-bezier(0.4, 0, 0.2, 1)",
    easingDecelerate: "cubic-bezier(0.16, 1, 0.3, 1)",
    easingAccelerate: "cubic-bezier(0.7, 0, 0.84, 0)",
    // H3.5-B2. Demo motion. Slightly slower than H3.5-B
    // (2800 ms cycle) to make the larger panel feel premium,
    // not rushed.
    durationCycle: 2800,
    durationStep: 480,
    easingDemo: "cubic-bezier(0.22, 1, 0.36, 1)",
  },
  // H3.5-B2. Color tokens used across the dark landing
  // (gradients, box-shadows, mix-blend). Never apply outside
  // the landing or the AI Cover Designer teaser.
  glow: glowColors,
  // H3.5-B2. Surface tokens (rgba) for the dark landing.
  // See `surfaceColors` for the full list.
  surface: surfaceColors,
  // H3.5-B2. Hero word highlight gradient: electric blue →
  // violet. Used on the accent word in the hero h1.
  heroWordGradient:
    "linear-gradient(135deg, #497BFF 0%, #8A5CFF 100%)",
  // H3.5-B2. Top bar gradient. Full-width, edge-to-edge, on
  // every breakpoint.
  topBarGradient:
    "linear-gradient(90deg, #2F6BFF 0%, #5146F5 50%, #7C4DFF 100%)",
} as const;

const fastTransition = `background-color ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}, color ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}, border-color ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}, box-shadow ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}`;

export const theme = createTheme({
  cssVariables: true,
  palette: {
    mode: "light",
      primary: {
        main: palette.indigo[600],
        light: palette.indigo[400],
        dark: palette.indigo[700],
        contrastText: palette.gray[0],
      },
      secondary: {
        main: palette.violet[600],
        light: palette.violet[500],
        dark: palette.violet[600],
        contrastText: palette.gray[0],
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
        main: palette.indigo[500],
        light: palette.indigo[50],
        dark: palette.indigo[700],
        contrastText: palette.gray[0],
      },
      background: {
        default: palette.gray[25],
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
    fontFamily: [
      "var(--font-geist-sans)",
      "-apple-system",
      "BlinkMacSystemFont",
      "\"Hiragino Kaku Gothic ProN\"",
      "\"Yu Gothic\"",
      "\"Meiryo\"",
      "sans-serif",
    ].join(","),
    h1: {
      fontSize: "2.25rem",
      fontWeight: 700,
      lineHeight: 1.15,
      letterSpacing: "-0.025em",
    },
    h2: {
      fontSize: "1.75rem",
      fontWeight: 700,
      lineHeight: 1.2,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontSize: "1.375rem",
      fontWeight: 600,
      lineHeight: 1.3,
      letterSpacing: "-0.015em",
    },
    h4: {
      fontSize: "1.125rem",
      fontWeight: 600,
      lineHeight: 1.4,
      letterSpacing: "-0.01em",
    },
    h5: {
      fontSize: "1rem",
      fontWeight: 600,
      lineHeight: 1.4,
    },
    h6: {
      fontSize: "0.875rem",
      fontWeight: 600,
      lineHeight: 1.4,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
    },
    body1: { fontSize: "1rem", lineHeight: 1.6, letterSpacing: "-0.005em" },
    body2: { fontSize: "0.875rem", lineHeight: 1.55 },
    caption: { fontSize: "0.75rem", lineHeight: 1.45 },
    overline: {
      fontSize: "0.6875rem",
      lineHeight: 1.3,
      fontWeight: 600,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
    },
    button: {
      textTransform: "none",
      fontWeight: 600,
      letterSpacing: "-0.005em",
    },
  },
  shape: {
    borderRadius: 10,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFeatureSettings: '"cv11", "ss01"',
        },
        "::selection": {
          backgroundColor: palette.indigo[100],
          color: palette.gray[900],
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: false },
      styleOverrides: {
        root: ({ ownerState }) => ({
          borderRadius: 10,
          paddingInline: 16,
          paddingBlock: 8,
          fontSize: "0.875rem",
          transition: fastTransition,
          ...(ownerState.variant === "contained" && {
            backgroundColor: palette.indigo[600],
            color: palette.gray[0],
            boxShadow: "none",
            "&:hover": { backgroundColor: palette.indigo[700], boxShadow: "none" },
            "&:active": { backgroundColor: palette.indigo[800] },
          }),
          ...(ownerState.variant === "outlined" && {
            borderColor: palette.gray[200],
            color: palette.gray[900],
            backgroundColor: palette.gray[0],
            "&:hover": {
              borderColor: palette.gray[300],
              backgroundColor: palette.gray[50],
            },
          }),
          ...(ownerState.variant === "text" && {
            color: palette.gray[700],
            "&:hover": { backgroundColor: palette.gray[50], color: palette.gray[900] },
          }),
        }),
        sizeSmall: { paddingInline: 12, paddingBlock: 6, fontSize: "0.8125rem" },
        sizeLarge: { paddingInline: 20, paddingBlock: 11, fontSize: "0.9375rem" },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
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
          borderRadius: 12,
        },
        outlined: {
          borderColor: palette.gray[200],
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0, variant: "outlined" },
      styleOverrides: {
        root: {
          borderColor: palette.gray[200],
          borderRadius: 14,
        },
      },
    },
    MuiAppBar: {
      defaultProps: { color: "transparent", elevation: 0 },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: palette.gray[0],
          fontSize: "0.9375rem",
          transition: `border-color ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}, box-shadow ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}`,
          "& fieldset": { borderColor: palette.gray[200] },
          "&:hover fieldset": { borderColor: palette.gray[300] },
          "&.Mui-focused fieldset": {
            borderColor: palette.indigo[500],
            borderWidth: 1,
            boxShadow: designTokens.shadow.ringPrimary,
          },
          "&.Mui-error fieldset": { borderColor: palette.red[500] },
          "&.Mui-error.Mui-focused fieldset": {
            boxShadow: designTokens.shadow.ringError,
          },
        },
        input: { paddingBlock: 10, paddingInline: 12 },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontSize: "0.875rem",
          color: palette.gray[600],
          "&.Mui-focused": { color: palette.indigo[600] },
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
          borderRadius: 999,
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
        outlined: {
          backgroundColor: "transparent",
          "&:hover": { backgroundColor: palette.gray[50] },
        },
        deleteIcon: {
          color: "currentColor",
          opacity: 0.5,
          "&:hover": { opacity: 1, color: "currentColor" },
        },
      },
    },
    MuiDivider: {
      styleOverrides: {
        root: { borderColor: palette.gray[100] },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: ({ ownerState }) => ({
          borderRadius: 10,
          fontSize: "0.875rem",
          border: "1px solid",
          padding: "10px 14px",
          ...(ownerState.severity === "success" && {
            backgroundColor: palette.emerald[50],
            color: palette.emerald[600],
            borderColor: palette.emerald[100],
          }),
          ...(ownerState.severity === "warning" && {
            backgroundColor: palette.amber[50],
            color: palette.amber[600],
            borderColor: palette.amber[100],
          }),
          ...(ownerState.severity === "error" && {
            backgroundColor: palette.red[50],
            color: palette.red[600],
            borderColor: palette.red[100],
          }),
          ...(ownerState.severity === "info" && {
            backgroundColor: palette.indigo[50],
            color: palette.indigo[700],
            borderColor: palette.indigo[100],
          }),
        }),
        icon: { paddingTop: 1 },
        message: { padding: 0 },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          backgroundColor: palette.gray[900],
          color: palette.gray[0],
          fontSize: "0.75rem",
          fontWeight: 500,
          borderRadius: 6,
          padding: "6px 8px",
        },
        arrow: { color: palette.gray[900] },
      },
    },
    MuiSelect: {
      styleOverrides: {
        select: { fontSize: "0.9375rem" },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: { fontSize: "0.9375rem", minHeight: 36 },
      },
    },
    MuiCircularProgress: {
      styleOverrides: {
        root: { color: palette.indigo[600] },
      },
    },
    MuiLinearProgress: {
      styleOverrides: {
        root: {
          height: 6,
          borderRadius: 999,
          backgroundColor: palette.gray[100],
        },
        bar: { borderRadius: 999, backgroundColor: palette.indigo[600] },
      },
    },
    MuiBottomNavigation: {
      styleOverrides: {
        // H3.5-B2. Dark glass background to harmonize with the
        // dark landing. The MobileNav paints over this with a
        // backdropFilter and a border-top from `surface.border`.
        root: { height: 64, backgroundColor: "rgba(11, 16, 38, 0.72)" },
      },
    },
    MuiBottomNavigationAction: {
      styleOverrides: {
        root: {
          color: palette.gray[500],
          minWidth: 0,
          fontSize: "0.6875rem",
          "&.Mui-selected": { color: palette.indigo[600] },
          "& .MuiBottomNavigationAction-label": {
            fontSize: "0.6875rem",
            fontWeight: 500,
            marginTop: 4,
            transition: "none",
          },
          "&.Mui-selected .MuiBottomNavigationAction-label": {
            fontSize: "0.75rem",
            fontWeight: 600,
          },
        },
      },
    },
    MuiLink: {
      defaultProps: { underline: "none" },
      styleOverrides: {
        root: {
          color: palette.indigo[600],
          fontWeight: 500,
          transition: `color ${designTokens.motion.durationFast}ms ${designTokens.motion.easingStandard}`,
          "&:hover": { color: palette.indigo[700] },
        },
      },
    },
  },
});

export const colors = palette;
export const surface = surfaceColors;
export const glow = glowColors;
