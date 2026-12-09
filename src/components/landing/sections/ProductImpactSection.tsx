"use client";

import { Box, Stack, Typography } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

import { FramedSection } from "@/components/landing/parts/FramedSection";
import { SectionEyebrow } from "@/components/landing/parts/SectionEyebrow";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 2 — Real workflow speed metric paired with live product photo extraction.
 */
export function ProductImpactSection() {
  const { messages } = useLocale();
  const reduced = useReducedMotion() ?? false;

  const tags = [
    messages.rollway.impactTag1,
    messages.rollway.impactTag2,
    messages.rollway.impactTag3,
  ];

  return (
    <FramedSection theme="light" borderTop noPadding>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "1fr 1fr" },
        }}
      >
        {/* Left: big metric + workflow summary */}
        <Stack
          spacing={3.5}
          sx={{
            p: { xs: 3, sm: 6 },
            justifyContent: "space-between",
          }}
        >
          <Stack spacing={2}>
            <SectionEyebrow>{messages.rollway.impactMetricUnit}</SectionEyebrow>
            <Typography
              sx={{
                fontFamily: fontStacks.sans,
                fontSize: { xs: "3.25rem", md: "4.5rem" },
                fontWeight: 400,
                lineHeight: 1,
                letterSpacing: "-0.04em",
                color: rw.text,
              }}
            >
              {messages.rollway.impactMetric}
            </Typography>
          </Stack>

          <Stack spacing={2}>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: "1.375rem", md: "1.625rem" },
                fontWeight: 400,
                lineHeight: 1.3,
                letterSpacing: "-0.02em",
                color: rw.text,
              }}
            >
              {messages.rollway.impactHeadline}
            </Typography>
            <Typography
              sx={{
                fontSize: "0.9375rem",
                lineHeight: 1.6,
                color: rw.textSecondary,
              }}
            >
              {messages.rollway.impactDetail}
            </Typography>
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{ flexWrap: "wrap", gap: 1, pt: 1 }}
          >
            {tags.map((tag) => (
              <Box
                key={tag}
                sx={{
                  px: 1.25,
                  py: 0.625,
                  border: `1px solid ${rw.hairline}`,
                  bgcolor: rw.canvas,
                  fontFamily: fontStacks.mono,
                  fontSize: "0.6875rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: rw.text,
                }}
              >
                {tag}
              </Box>
            ))}
          </Stack>
        </Stack>

        {/* Right: full-bleed product photo with dark scrim and live readout */}
        <Box
          sx={{
            position: "relative",
            minHeight: { xs: 320, md: 420 },
            borderTop: { xs: `1px solid ${rw.hairline}`, lg: "none" },
            borderLeft: { xs: "none", lg: `1px solid ${rw.hairline}` },
            overflow: "hidden",
            bgcolor: rw.ink,
          }}
        >
          <motion.div
            style={{ position: "relative", width: "100%", height: "100%", minHeight: "inherit" }}
            initial={reduced ? false : { scale: 1.08 }}
            whileInView={reduced ? undefined : { scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: rw.ease }}
          >
            <Image
              src="/products/iphone.webp"
              alt="iPhone 15 Pro"
              fill
              sizes="(max-width: 1024px) 100vw, 620px"
              style={{ objectFit: "cover" }}
            />
          </motion.div>

          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(6, 10, 20, 0.06) 35%, rgba(6, 10, 20, 0.85) 100%)",
            }}
          />

          <Stack
            spacing={0.5}
            sx={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              p: { xs: 2.5, sm: 3.5 },
              borderTop: `1px solid rgba(255,255,255,0.14)`,
              bgcolor: "rgba(6, 10, 20, 0.68)",
              backdropFilter: "blur(6px)",
            }}
          >
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                letterSpacing: "0.1em",
                color: rw.cyan,
              }}
            >
              {messages.rollway.impactOverlayLabel}
            </Typography>
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: { xs: "0.75rem", sm: "0.8125rem" },
                letterSpacing: "0.06em",
                color: "#FFFFFF",
              }}
            >
              {messages.rollway.impactOverlayValue}
            </Typography>
          </Stack>
        </Box>
      </Box>
    </FramedSection>
  );
}
