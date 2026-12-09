"use client";

import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { Box, Button, Divider, Stack, Typography } from "@mui/material";
import Link from "next/link";

import { PageHeader } from "@/components/common/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { ToggleCta } from "@/components/landing/parts/ToggleCta";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

export function PlanContent() {
  const { messages } = useLocale();
  return (
    <PageContainer maxWidth="md" density="default">
      <PageHeader
        eyebrow={messages.plan.title}
        title={messages.plan.description}
      />

      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0, 1fr))" },
          mt: 1,
        }}
      >
        <PricingCard
          tone="neutral"
          name={messages.plan.freeName}
          tagline={messages.plan.freeTagline}
          price={messages.plan.freePrice}
          priceNote={messages.plan.monthlyLabel}
          cta={messages.plan.freeCta}
          ctaHref="/generator"
          ctaVariant="outlined"
          features={[
            messages.plan.free.generations,
            messages.plan.free.languages,
            messages.plan.free.drafts,
            messages.plan.free.history,
          ]}
        />
        <PricingCard
          tone="primary"
          recommended={messages.plan.proRecommended}
          name={messages.plan.proName}
          tagline={messages.plan.proTagline}
          price={messages.plan.proPrice}
          priceSecondary={messages.plan.proPriceYearly}
          priceNote={messages.plan.monthlyLabel}
          cta={messages.plan.proCta}
          ctaHref="/signup"
          ctaVariant="contained"
          features={[
            messages.plan.pro.generations,
            messages.plan.pro.languages,
            messages.plan.pro.drafts,
            messages.plan.pro.history,
            messages.plan.pro.priority,
            messages.plan.pro.batch,
          ]}
          featureTitle={messages.plan.featureTitle}
        />
      </Box>
    </PageContainer>
  );
}

interface PricingCardProps {
  tone: "neutral" | "primary";
  recommended?: string;
  name: string;
  tagline: string;
  price: string;
  priceSecondary?: string;
  priceNote: string;
  cta: string;
  ctaHref: string;
  ctaVariant: "contained" | "outlined";
  features: string[];
  featureTitle?: string;
}

function PricingCard({
  tone,
  recommended,
  name,
  tagline,
  price,
  priceSecondary,
  priceNote,
  cta,
  ctaHref,
  ctaVariant,
  features,
  featureTitle,
}: PricingCardProps) {
  const isPrimary = tone === "primary";
  return (
    <Box
      sx={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        p: { xs: 3, sm: 4 },
        borderRadius: 0,
        border: 1,
        borderColor: isPrimary ? rw.cyan : rw.hairline,
        bgcolor: isPrimary ? rw.ink : rw.paper,
        color: isPrimary ? "#FFFFFF" : rw.text,
        boxShadow: "none",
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
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          {recommended}
        </Box>
      ) : null}

      <Stack spacing={1.5}>
        <Typography
          variant="overline"
          sx={{
            fontFamily: fontStacks.mono,
            fontWeight: 600,
            letterSpacing: "0.1em",
            color: isPrimary ? rw.cyan : rw.cyanText,
          }}
        >
          {name}
        </Typography>
        <Typography variant="body1" sx={{ color: isPrimary ? rw.onDarkSecondary : rw.textSecondary }}>
          {tagline}
        </Typography>
      </Stack>

      <Stack
        direction="row"
        spacing={1.5}
        sx={{ alignItems: "flex-end", mt: 3 }}
      >
        <Typography
          component="span"
          sx={{
            fontSize: { xs: "2.25rem", sm: "2.75rem" },
            fontWeight: 400,
            color: isPrimary ? "#FFFFFF" : rw.text,
            letterSpacing: "-0.03em",
            lineHeight: 1,
          }}
        >
          {price}
        </Typography>
        <Stack spacing={0.5} sx={{ pb: 0.75 }}>
          <Typography variant="caption" sx={{ color: isPrimary ? rw.onDarkMuted : rw.textMuted, fontFamily: fontStacks.mono }}>
            {priceNote}
          </Typography>
          {priceSecondary ? (
            <Typography
              variant="caption"
              sx={{
                color: isPrimary ? rw.onDarkSecondary : rw.textSecondary,
                fontFamily: fontStacks.mono,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {`or ${priceSecondary} / year`}
            </Typography>
          ) : null}
        </Stack>
      </Stack>

      {isPrimary ? (
        <ToggleCta href={ctaHref} size="lg" fullWidth sx={{ mt: 3 }}>
          {cta}
        </ToggleCta>
      ) : (
        <Button
          component={Link}
          href={ctaHref}
          variant={ctaVariant}
          color="primary"
          fullWidth
          size="large"
          sx={{ mt: 3, minHeight: 52 }}
        >
          {cta}
        </Button>
      )}

      {featureTitle ? (
        <Typography
          variant="overline"
          sx={{
            fontFamily: fontStacks.mono,
            fontWeight: 600,
            color: isPrimary ? rw.onDarkMuted : rw.textMuted,
            mt: 3,
            mb: 1.5,
          }}
        >
          {featureTitle}
        </Typography>
      ) : null}

      <Divider sx={{ mb: 1.5, borderColor: isPrimary ? rw.hairlineDark : rw.hairline }} />

      <Stack spacing={1.25}>
        {features.map((f) => (
          <Stack
            key={f}
            direction="row"
            spacing={1.25}
            sx={{ alignItems: "center" }}
          >
            <Box
              aria-hidden
              sx={{
                width: 18,
                height: 18,
                borderRadius: 0,
                bgcolor: isPrimary ? rw.cyan : rw.canvas,
                border: `1px solid ${isPrimary ? rw.cyan : rw.hairline}`,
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
              variant="body2"
              sx={{ color: isPrimary ? "rgba(255,255,255,0.88)" : rw.text, fontWeight: 400 }}
            >
              {f}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
