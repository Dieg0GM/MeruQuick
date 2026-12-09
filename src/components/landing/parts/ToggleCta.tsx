"use client";

import { Box, ButtonBase, type SxProps, type Theme } from "@mui/material";
import NextLink from "next/link";
import type { ReactNode } from "react";

import { fontStacks, rw } from "@/styles/theme";

interface ToggleCtaProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  size?: "sm" | "md" | "lg";
  variant?: "cyan" | "ink";
  fullWidth?: boolean;
  disabled?: boolean;
  type?: "button" | "submit";
  sx?: SxProps<Theme>;
}

const SIZE_MAP = {
  sm: { minHeight: 38, px: 1.5, trackW: 32, trackH: 20, knob: 10, fontSize: "0.75rem" },
  md: { minHeight: 46, px: 2, trackW: 36, trackH: 22, knob: 12, fontSize: "0.75rem" },
  lg: { minHeight: 52, px: 2.25, trackW: 38, trackH: 24, knob: 13, fontSize: "0.8125rem" },
} as const;

/**
 * Rollway-style primary CTA button with an embedded mechanical toggle
 * switch. The inner cyan square slides across the dark track on hover
 * and keyboard focus.
 */
export function ToggleCta({
  children,
  href,
  onClick,
  size = "md",
  variant = "cyan",
  fullWidth = false,
  disabled = false,
  type = "button",
  sx,
}: ToggleCtaProps) {
  const s = SIZE_MAP[size];
  const isCyan = variant === "cyan";

  const linkProps = href
    ? { component: NextLink, href }
    : { type, onClick };

  return (
    <ButtonBase
      {...linkProps}
      disabled={disabled}
      sx={[
        {
          display: "inline-flex",
          alignItems: "center",
          justifyContent: fullWidth ? "space-between" : "flex-start",
          gap: 1.5,
          width: fullWidth ? "100%" : "auto",
          minHeight: s.minHeight,
          px: s.px,
          py: 0.75,
          borderRadius: 0,
          fontFamily: fontStacks.mono,
          fontSize: s.fontSize,
          fontWeight: 500,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          textDecoration: "none",
          whiteSpace: "nowrap",
          cursor: disabled ? "not-allowed" : "pointer",
          bgcolor: isCyan ? rw.cyan : rw.ink,
          color: isCyan ? rw.ink : "#FFFFFF",
          border: `1px solid ${isCyan ? rw.cyan : rw.ink}`,
          transition: `background-color 200ms ${rw.easeCss}, color 200ms ${rw.easeCss}, border-color 200ms ${rw.easeCss}`,
          "&:hover, &:focus-visible": {
            bgcolor: isCyan ? "#FFFFFF" : rw.cyan,
            color: rw.ink,
            borderColor: isCyan ? "#FFFFFF" : rw.cyan,
            "& .mq-toggle-knob": {
              transform: `translateX(${s.trackW - s.knob - 8}px)`,
            },
          },
          "&.Mui-disabled": {
            opacity: 0.45,
          },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Box
        aria-hidden
        sx={{
          position: "relative",
          width: s.trackW,
          height: s.trackH,
          flexShrink: 0,
          bgcolor: rw.ink,
          border: `1px solid ${isCyan ? rw.ink : "rgba(255,255,255,0.22)"}`,
          display: "flex",
          alignItems: "center",
          px: "4px",
        }}
      >
        <Box
          className="mq-toggle-knob"
          sx={{
            width: s.knob,
            height: s.knob,
            bgcolor: rw.cyan,
            transition: `transform 300ms ${rw.easeCss}`,
          }}
        />
      </Box>
      <Box component="span" sx={{ lineHeight: 1 }}>
        {children}
      </Box>
    </ButtonBase>
  );
}
