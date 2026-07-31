"use client";

import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import { Box, Button, Chip, Divider, Stack, Typography } from "@mui/material";
import Link from "next/link";

import { PageHeader } from "@/components/common/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { useLocale } from "@/lib/i18n";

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
        borderRadius: 4,
        border: 1,
        borderColor: isPrimary ? "primary.main" : "divider",
        bgcolor: isPrimary ? "primary.50" : "background.paper",
        boxShadow: isPrimary
          ? "0 12px 32px rgba(79, 70, 229, 0.12)"
          : "none",
        transition: (theme) =>
          theme.transitions.create(["box-shadow", "transform"], {
            duration: 200,
          }),
        "&:hover": {
          boxShadow: isPrimary
            ? "0 16px 40px rgba(79, 70, 229, 0.16)"
            : "0 4px 12px rgba(15, 18, 36, 0.06)",
        },
      }}
    >
      {recommended ? (
        <Box sx={{ position: "absolute", top: 12, right: 12 }}>
          <Chip
            size="small"
            color="primary"
            label={recommended}
            sx={{ height: 22, fontSize: 11, fontWeight: 700, letterSpacing: "0.04em" }}
          />
        </Box>
      ) : null}

      <Stack spacing={1.5}>
        <Typography
          variant="overline"
          color={isPrimary ? "primary.main" : "text.secondary"}
          sx={{ fontWeight: 700 }}
        >
          {name}
        </Typography>
        <Typography variant="body1" color="text.secondary">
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
            fontWeight: 700,
            color: "text.primary",
            letterSpacing: "-0.03em",
            lineHeight: 1,
          }}
        >
          {price}
        </Typography>
        <Stack spacing={0.5} sx={{ pb: 0.75 }}>
          <Typography variant="caption" color="text.secondary">
            {priceNote}
          </Typography>
          {priceSecondary ? (
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ fontVariantNumeric: "tabular-nums" }}
            >
              {`or ${priceSecondary} / year`}
            </Typography>
          ) : null}
        </Stack>
      </Stack>

      <Button
        component={Link}
        href={ctaHref}
        variant={ctaVariant}
        color="primary"
        fullWidth
        size="large"
        sx={{ mt: 3 }}
      >
        {cta}
      </Button>

      {featureTitle ? (
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ fontWeight: 700, mt: 3, mb: 1.5 }}
        >
          {featureTitle}
        </Typography>
      ) : null}

      <Divider sx={{ mb: 1.5 }} />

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
                width: 20,
                height: 20,
                borderRadius: "50%",
                bgcolor: isPrimary ? "primary.main" : "grey.100",
                color: isPrimary ? "common.white" : "text.secondary",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <CheckRoundedIcon sx={{ fontSize: 14 }} />
            </Box>
            <Typography
              variant="body2"
              sx={{ color: "text.primary", fontWeight: 500 }}
            >
              {f}
            </Typography>
          </Stack>
        ))}
      </Stack>
    </Box>
  );
}
