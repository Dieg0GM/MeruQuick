"use client";

import { Box, Stack, Typography } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

import { MeruQuickLogo } from "@/components/brand/MeruQuickLogo";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import { CountUpValue, ParallaxBox, ScrollReveal } from "@/components/landing/parts/MotionPrimitives";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 2 — Real workflow speed metric paired with photorealistic studio product card.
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
        {/* Left: Monumental metric + two-tone workflow impact + spec badge */}
        <Stack
          spacing={4}
          sx={{
            p: { xs: 3, sm: 6 },
            justifyContent: "space-between",
            minHeight: { lg: 480 },
          }}
        >
          <ScrollReveal>
            <Stack spacing={1}>
              <Typography
                sx={{
                  fontFamily: fontStacks.sans,
                  fontSize: { xs: "3.5rem", md: "4.75rem" },
                  fontWeight: 400,
                  lineHeight: 1,
                  letterSpacing: "-0.04em",
                  color: rw.text,
                }}
              >
                <CountUpValue value={messages.rollway.impactMetric} />
              </Typography>
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.75rem",
                  letterSpacing: "0.06em",
                  color: rw.textMuted,
                }}
              >
                {messages.rollway.impactMetricUnit}
              </Typography>
            </Stack>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <Stack spacing={2.5}>
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: "1.375rem", md: "1.625rem" },
                fontWeight: 400,
                lineHeight: 1.35,
                letterSpacing: "-0.02em",
                color: rw.text,
              }}
            >
              “{messages.rollway.impactHeadline}{" "}
              <Box component="span" sx={{ color: rw.textMuted }}>
                {messages.rollway.impactDetail}
              </Box>
              ”
            </Typography>

            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", pt: 1 }}>
              <MeruQuickLogo variant="icon" size={38} colorMode="light" />
              <Stack spacing={0.25}>
                <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: rw.text }}>
                  Gemini Vision + OpenRouter Fallback
                </Typography>
                <Typography sx={{ fontSize: "0.8125rem", color: rw.textMuted }}>
                  {tags.join(" · ")}
                </Typography>
              </Stack>
            </Stack>
          </Stack>
          </ScrollReveal>
        </Stack>

        {/* Right: Studio iPhone photo with scroll parallax, smooth scrim, and extraction readout */}
        <Box
          sx={{
            position: "relative",
            minHeight: { xs: 340, md: 480 },
            borderTop: { xs: `1px solid ${rw.hairline}`, lg: "none" },
            borderLeft: { xs: "none", lg: `1px solid ${rw.hairline}` },
            overflow: "hidden",
            bgcolor: rw.ink,
          }}
        >
          <ParallaxBox
            offset={24}
            sx={{
              position: "absolute",
              inset: -28,
            }}
          >
            <motion.div
              style={{ position: "relative", width: "100%", height: "100%", minHeight: 400 }}
              initial={reduced ? false : { scale: 1.07 }}
              whileInView={reduced ? undefined : { scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: rw.ease }}
            >
              <Image
                src="/showcase/iphone-pro.webp"
                alt="Titanium iPhone 15 Pro Studio Shot"
                fill
                loading="eager"
                unoptimized
                sizes="(max-width: 1024px) 100vw, 620px"
                style={{ objectFit: "cover" }}
              />
            </motion.div>
          </ParallaxBox>

          <Box
            aria-hidden
            sx={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(6, 10, 20, 0) 45%, rgba(6, 10, 20, 0.72) 100%)",
            }}
          />

          <Stack
            direction="row"
            sx={{
              position: "absolute",
              left: { xs: 16, sm: 28 },
              right: { xs: 16, sm: 28 },
              bottom: { xs: 16, sm: 28 },
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Stack spacing={0.25}>
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.625rem",
                  letterSpacing: "0.1em",
                  color: rw.cyan,
                }}
              >
                {messages.rollway.impactOverlayLabel}
              </Typography>
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: { xs: "0.75rem", sm: "0.875rem" },
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: "#FFFFFF",
                }}
              >
                {messages.rollway.impactOverlayValue}
              </Typography>
            </Stack>
            <Box
              sx={{
                px: 1.25,
                py: 0.5,
                bgcolor: rw.cyan,
                color: rw.ink,
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                fontWeight: 700,
              }}
            >
              <CountUpValue value="¥98,800" duration={1.3} />
            </Box>
          </Stack>
        </Box>
      </Box>
    </FramedSection>
  );
}
