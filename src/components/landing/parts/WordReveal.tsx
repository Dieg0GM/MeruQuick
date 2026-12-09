"use client";

import { Box, Typography, type SxProps, type Theme } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

import { rw } from "@/styles/theme";

interface WordRevealProps {
  text: string;
  mutedText?: string;
  tone?: "light" | "dark";
  component?: "h1" | "h2" | "h3" | "p" | "span";
  id?: string;
  sx?: SxProps<Theme>;
}

function splitSegments(text: string): { segments: string[]; spaced: boolean } {
  const trimmed = text.trim();
  if (!trimmed) return { segments: [], spaced: false };

  if (/\s/.test(trimmed)) {
    return { segments: trimmed.split(/\s+/), spaced: true };
  }

  const parts = trimmed
    .split(/(?<=[、。・！？」』])/u)
    .map((p) => p.trim())
    .filter(Boolean);
  return { segments: parts.length > 0 ? parts : [trimmed], spaced: false };
}

/**
 * Masked word/phrase reveal matching Rollway's two-tone display
 * typography. Uses a lightweight IntersectionObserver + viewport
 * check on the outer Typography so headlines always reveal reliably.
 */
export function WordReveal({
  text,
  mutedText,
  tone = "light",
  component = "h2",
  id,
  sx,
}: WordRevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion() ?? false;
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;

    const checkRect = () => {
      const r = el.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.98) {
        setInView(true);
        return true;
      }
      return false;
    };

    const raf = window.requestAnimationFrame(() => {
      checkRect();
    });

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries, obs) => {
              if (entries[0]?.isIntersecting) {
                setInView(true);
                obs.disconnect();
              }
            },
            { threshold: 0.05 },
          )
        : null;

    observer?.observe(el);
    window.addEventListener("scroll", checkRect, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener("scroll", checkRect);
    };
  }, [reduced]);

  const primary = useMemo(() => splitSegments(text), [text]);
  const secondary = useMemo(
    () => (mutedText ? splitSegments(mutedText) : { segments: [], spaced: false }),
    [mutedText],
  );

  const primaryColor = tone === "dark" ? "#FFFFFF" : rw.text;
  const mutedColor = tone === "dark" ? "rgba(255, 255, 255, 0.44)" : rw.textMuted;
  const show = reduced || inView;

  const allSegments = [
    ...primary.segments.map((seg, i) => ({
      seg,
      muted: false,
      addSpace:
        (primary.spaced && i < primary.segments.length - 1) ||
        (secondary.segments.length > 0 && primary.spaced),
    })),
    ...secondary.segments.map((seg, i) => ({
      seg,
      muted: true,
      addSpace: secondary.spaced && i < secondary.segments.length - 1,
    })),
  ];

  return (
    <Typography
      ref={ref}
      id={id}
      component={component}
      sx={[
        {
          fontWeight: 400,
          letterSpacing: "-0.025em",
          lineHeight: 1.08,
          textWrap: "balance",
          color: primaryColor,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {allSegments.map((item, index) => (
        <Box
          key={`${item.seg}-${index}`}
          component="span"
          sx={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "bottom",
            color: item.muted ? mutedColor : primaryColor,
            mr: item.addSpace ? "0.26em" : 0,
            pb: "0.08em",
            mb: "-0.08em",
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={reduced ? false : { y: "115%" }}
            animate={show ? { y: "0%" } : { y: "115%" }}
            transition={{
              duration: 0.48,
              delay: Math.min(index * 0.04, 0.24),
              ease: rw.ease,
            }}
          >
            {item.seg}
          </motion.span>
        </Box>
      ))}
    </Typography>
  );
}
