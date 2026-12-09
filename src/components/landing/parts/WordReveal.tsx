"use client";

import { Box, Typography, type SxProps, type Theme } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

import { rw } from "@/styles/theme";

interface WordRevealProps {
  text: string;
  component?: "h1" | "h2" | "h3" | "p" | "span";
  id?: string;
  sx?: SxProps<Theme>;
}

function splitSegments(text: string): { segments: string[]; spaced: boolean } {
  const trimmed = text.trim();
  if (!trimmed) return { segments: [], spaced: false };

  // Latin/Spanish/English or space-delimited phrases: split cleanly by whitespace.
  if (/\s/.test(trimmed)) {
    return { segments: trimmed.split(/\s+/), spaced: true };
  }

  // Japanese/CJK without spaces: split after punctuation so phrases stay natural
  // and never split inside a word or kanji compound.
  const parts = trimmed
    .split(/(?<=[、。・！？」』])/u)
    .map((p) => p.trim())
    .filter(Boolean);
  return { segments: parts.length > 0 ? parts : [trimmed], spaced: false };
}

/**
 * Masked word/phrase reveal matching Rollway's display typography
 * animation. Falls back to static immediate render under reduced motion.
 */
export function WordReveal({
  text,
  component = "h2",
  id,
  sx,
}: WordRevealProps) {
  const reduced = useReducedMotion() ?? false;
  const { segments, spaced } = useMemo(() => splitSegments(text), [text]);

  return (
    <Typography
      id={id}
      component={component}
      sx={[
        {
          fontWeight: 400,
          letterSpacing: "-0.025em",
          lineHeight: 1.1,
          textWrap: "balance",
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {segments.map((segment, index) => (
        <Box
          key={`${segment}-${index}`}
          component="span"
          sx={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "bottom",
            mr: spaced && index < segments.length - 1 ? "0.26em" : 0,
            pb: "0.06em",
            mb: "-0.06em",
          }}
        >
          <motion.span
            style={{ display: "inline-block" }}
            initial={reduced ? false : { y: "115%" }}
            whileInView={reduced ? undefined : { y: "0%" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.52,
              delay: Math.min(index * 0.045, 0.32),
              ease: rw.ease,
            }}
          >
            {segment}
          </motion.span>
        </Box>
      ))}
    </Typography>
  );
}
