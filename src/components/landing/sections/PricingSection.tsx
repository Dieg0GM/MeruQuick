"use client";

import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { Box, Button, Stack, Typography } from "@mui/material";
import NextLink from "next/link";

import { FramedSection } from "@/components/landing/parts/FramedSection";
import {
  CountUpValue,
  StaggerContainer,
  StaggerItem,
} from "@/components/landing/parts/MotionPrimitives";
import { SectionEyebrow } from "@/components/landing/parts/SectionEyebrow";
import { ToggleCta } from "@/components/landing/parts/ToggleCta";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 9a — Sharp Rollway pricing comparison (Free vs Pro).
 */
export function PricingSection() {
  const { messages } = useLocale();
  const freeFeatures = Object.values(messages.plan.free);
  const proFeatures = Object.values(messages.plan.pro);

  return (
    <FramedSection id="pricing" theme="light" borderTop>
      <Stack spacing={1.5} sx={{ maxWidth: 680, mb: { xs: 4, md: 6 } }}>
        <SectionEyebrow>{messages.nav.plan}</SectionEyebrow>
        <WordReveal
          text={messages.plan.title}
          sx={{
            fontSize: "clamp(30px, 3.2vw, 44px)",
          }}
        />
        <Typography sx={{ color: rw.textSecondary, fontSize: "1rem", lineHeight: 1.55 }}>
          {messages.plan.description}
        </Typography>
      </Stack>

      <StaggerContainer
        stagger={0.12}
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
          gap: 2,
        }}
      >
        <StaggerItem hoverLift sx={{ display: "flex" }}>
          <PlanCard
            name={messages.plan.freeName}
            tagline={messages.plan.freeTagline}
            price={messages.plan.freePrice}
            priceNote={messages.plan.monthlyLabel}
            cta={messages.plan.freeCta}
            href="/generator"
            features={freeFeatures}
          />
        </StaggerItem>
        <StaggerItem hoverLift sx={{ display: "flex" }}>
          <PlanCard
            name={messages.plan.proName}
            tagline={messages.plan.proTagline}
            price={messages.plan.proPrice}
            priceNote={messages.plan.monthlyLabel}
            cta={messages.plan.proCta}
            href="/plan"
            features={proFeatures}
            recommended={messages.plan.proRecommended}
            featured
          />
        </StaggerItem>
      </StaggerContainer>
    </FramedSection>
  );
}

function PlanCard({
  name,
  tagline,
  price,
  priceNote,
  cta,
  href,
  features,
  recommended,
  featured = false,
}: {
  name: string;
  tagline: string;
  price: string;
  priceNote: string;
  cta: string;
  href: string;
  features: string[];
  recommended?: string;
  featured?: boolean;
}) {
  return (
    <Stack
      spacing={3.5}
      sx={{
        position: "relative",
        width: "100%",
        p: { xs: 3, sm: 4 },
        borderRadius: 0,
        bgcolor: featured ? rw.ink : rw.paper,
        color: featured ? "#FFFFFF" : rw.text,
        border: `1px solid ${featured ? rw.cyan : rw.hairline}`,
        transition: `border-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
        "&:hover": {
          borderColor: rw.cyan,
          boxShadow: featured
            ? "0 20px 44px -18px rgba(31, 209, 249, 0.38)"
            : "0 16px 36px -18px rgba(31, 209, 249, 0.25)",
        },
      }}
    >
      {recommended ? (
        <Box
          sx={{
            position: "absolute",
            top: 0,
            right: 0,
            px: 1.25,
            py: 0.5,
            bgcolor: rw.cyan,
            color: rw.ink,
            fontFamily: fontStacks.mono,
            fontSize: "0.625rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {recommended}
        </Box>
      ) : null}

      <Box>
        <Typography
          component="h3"
          sx={{
            fontFamily: fontStacks.mono,
            fontSize: "0.875rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: featured ? rw.cyan : rw.cyanText,
          }}
        >
          {name}
        </Typography>
        <Typography
          sx={{
            color: featured ? rw.onDarkSecondary : rw.textSecondary,
            fontSize: "0.9375rem",
            mt: 1,
          }}
        >
          {tagline}
        </Typography>
      </Box>

      <Stack direction="row" spacing={1} sx={{ alignItems: "baseline" }}>
        <Typography
          sx={{
            fontSize: { xs: "2.5rem", md: "3rem" },
            fontWeight: 400,
            letterSpacing: "-0.04em",
            lineHeight: 1,
          }}
        >
          <CountUpValue value={price} duration={0.95} />
        </Typography>
        <Typography
          sx={{
            fontFamily: fontStacks.mono,
            fontSize: "0.75rem",
            color: featured ? rw.onDarkMuted : rw.textMuted,
          }}
        >
          / {priceNote}
        </Typography>
      </Stack>

      <Stack spacing={1.25} sx={{ flexGrow: 1 }}>
        {features.map((feature) => (
          <Stack key={feature} direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <Box
              aria-hidden
              sx={{
                width: 18,
                height: 18,
                bgcolor: featured ? rw.cyan : rw.canvas,
                border: `1px solid ${featured ? rw.cyan : rw.hairline}`,
                color: rw.ink,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <CheckRoundedIcon sx={{ fontSize: 13 }} />
            </Box>
            <Typography
              sx={{
                color: featured ? "rgba(255,255,255,0.88)" : rw.textSecondary,
                fontSize: "0.9375rem",
              }}
            >
              {feature}
            </Typography>
          </Stack>
        ))}
      </Stack>

      {featured ? (
        <ToggleCta href={href} size="lg" fullWidth>
          {cta}
        </ToggleCta>
      ) : (
        <Button
          component={NextLink}
          href={href}
          variant="outlined"
          size="large"
          fullWidth
          sx={{ minHeight: 52 }}
        >
          {cta}
        </Button>
      )}
    </Stack>
  );
}
