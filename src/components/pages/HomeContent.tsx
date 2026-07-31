"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import ChecklistRoundedIcon from "@mui/icons-material/ChecklistRounded";
import GavelRoundedIcon from "@mui/icons-material/GavelRounded";
import ImageSearchRoundedIcon from "@mui/icons-material/ImageSearchRounded";
import PhotoCameraRoundedIcon from "@mui/icons-material/PhotoCameraRounded";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import Link from "next/link";

import { FeatureItem as Feature, FeatureGrid } from "@/components/common/Feature";
import { IconBadge } from "@/components/common/IconBadge";
import { PageContainer } from "@/components/layout/PageContainer";
import { Section } from "@/components/common/Section";
import { useLocale } from "@/lib/i18n";

export function HomeContent() {
  const { messages } = useLocale();

  return (
    <PageContainer maxWidth="lg" density="hero">
      <Stack spacing={{ xs: 6, sm: 8, md: 10 }}>
        <Hero />
        <FeatureGrid columns={{ xs: 1, sm: 2, md: 3 }}>
          <Feature
            tone="primary"
            icon={<ImageSearchRoundedIcon />}
            title={messages.home.featureAnalysisTitle}
            description={messages.home.featureAnalysisDescription}
          />
          <Feature
            tone="violet"
            icon={<AutoAwesomeRoundedIcon />}
            title={messages.home.featureGenerateTitle}
            description={messages.home.featureGenerateDescription}
          />
          <Feature
            tone="success"
            icon={<TranslateRoundedIcon />}
            title={messages.home.featureTranslateTitle}
            description={messages.home.featureTranslateDescription}
          />
        </FeatureGrid>

        <Section
          eyebrow={messages.home.workflowEyebrow}
          title={messages.home.workflowTitle}
          description={messages.home.workflowDescription}
          density="spacious"
        >
          <Box
            sx={{
              display: "grid",
              gap: { xs: 3, sm: 4 },
              gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            }}
          >
            <Step
              number={1}
              icon={<PhotoCameraRoundedIcon />}
              title={messages.home.step1Title}
              description={messages.home.step1Description}
            />
            <Step
              number={2}
              icon={<ChecklistRoundedIcon />}
              title={messages.home.step2Title}
              description={messages.home.step2Description}
            />
            <Step
              number={3}
              icon={<BoltRoundedIcon />}
              title={messages.home.step3Title}
              description={messages.home.step3Description}
            />
          </Box>
        </Section>

        <Section
          eyebrow={messages.home.promiseEyebrow}
          title={messages.home.promiseTitle}
          description={messages.home.promiseDescription}
          density="spacious"
        >
          <Stack spacing={1.5}>
            <PromiseItem icon={<GavelRoundedIcon />}>
              {messages.home.promiseHonest}
            </PromiseItem>
            <PromiseItem icon={<ImageSearchRoundedIcon />}>
              {messages.home.promiseVisual}
            </PromiseItem>
            <PromiseItem icon={<BoltRoundedIcon />}>
              {messages.home.promiseFast}
            </PromiseItem>
          </Stack>
        </Section>

        <Cta />
      </Stack>
    </PageContainer>
  );
}

function Hero() {
  const { messages } = useLocale();
  return (
    <Box
      sx={{
        position: "relative",
        overflow: "hidden",
        borderRadius: { xs: 4, md: 6 },
        border: 1,
        borderColor: "divider",
        background:
          "radial-gradient(120% 100% at 0% 0%, #EEF0FE 0%, transparent 55%), " +
          "radial-gradient(120% 100% at 100% 0%, #EDE5FD 0%, transparent 55%), " +
          "#FFFFFF",
        px: { xs: 3, sm: 5, md: 8 },
        py: { xs: 6, sm: 8, md: 10 },
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "radial-gradient(rgba(15,18,36,0.05) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          maskImage:
            "linear-gradient(180deg, transparent 0%, black 30%, black 80%, transparent 100%)",
          opacity: 0.5,
          pointerEvents: "none",
        }}
      />
      <Stack spacing={3} sx={{ position: "relative", maxWidth: 760 }}>
        <Stack
          direction="row"
          spacing={1}
          sx={{ alignItems: "center", flexWrap: "wrap" }}
        >
          <Chip
            size="small"
            color="primary"
            variant="filled"
            label={messages.home.eyebrow}
            sx={{ height: 26 }}
          />
          <Typography variant="body2" color="text.secondary">
            {messages.home.subEyebrow}
          </Typography>
        </Stack>
        <Typography
          component="h1"
          variant="h1"
          sx={{
            fontSize: { xs: "2.25rem", sm: "2.75rem", md: "3.5rem" },
            lineHeight: 1.05,
            letterSpacing: "-0.035em",
          }}
        >
          {messages.taglinePrefix}{" "}
          <Box
            component="span"
            sx={{
              background:
                "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            {messages.taglineHighlight}
          </Box>
        </Typography>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ fontSize: { xs: "1rem", sm: "1.0625rem" }, maxWidth: 560 }}
        >
          {messages.tagline}
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{ alignItems: { xs: "stretch", sm: "center" }, pt: 1 }}
        >
          <Button
            component={Link}
            href="/generator"
            variant="contained"
            color="primary"
            size="large"
            fullWidth
            sx={{ maxWidth: { sm: 220 } }}
          >
            {messages.nav.generator}
          </Button>
          <Button
            component={Link}
            href="/drafts"
            variant="text"
            color="primary"
            size="large"
            sx={{ maxWidth: { sm: 200 } }}
          >
            {messages.home.secondaryCta}
          </Button>
        </Stack>
        <Stack
          direction="row"
          spacing={{ xs: 2, sm: 4 }}
          sx={{ pt: 3, flexWrap: "wrap" }}
        >
          <HeroStat label={messages.home.statListings} value={messages.home.statListingsValue} />
          <HeroStat label={messages.home.statLanguages} value={messages.home.statLanguagesValue} />
          <HeroStat label={messages.home.statTime} value={messages.home.statTimeValue} />
        </Stack>
      </Stack>
    </Box>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <Stack spacing={0.25}>
      <Typography
        sx={{
          fontSize: "1.25rem",
          fontWeight: 700,
          color: "text.primary",
          letterSpacing: "-0.02em",
        }}
      >
        {value}
      </Typography>
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ letterSpacing: "0.04em", textTransform: "uppercase" }}
      >
        {label}
      </Typography>
    </Stack>
  );
}

function Step({
  number,
  icon,
  title,
  description,
}: {
  number: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <Stack
      spacing={2}
      sx={{
        p: 3,
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.default",
        position: "relative",
        height: "100%",
      }}
    >
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <IconBadge tone="primary" size="md">
          {icon}
        </IconBadge>
        <Typography
          variant="overline"
          color="text.secondary"
          sx={{ fontWeight: 700 }}
        >
          {`Step 0` + number}
        </Typography>
      </Stack>
      <Stack spacing={0.5}>
        <Typography variant="h4" sx={{ color: "text.primary" }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Stack>
    </Stack>
  );
}

function PromiseItem({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{
        alignItems: "flex-start",
        p: 2.5,
        borderRadius: 2.5,
        bgcolor: "background.default",
        border: 1,
        borderColor: "divider",
      }}
    >
      <IconBadge tone="success" size="md">
        {icon}
      </IconBadge>
      <Typography variant="body1" sx={{ color: "text.primary", flexGrow: 1 }}>
        {children}
      </Typography>
    </Stack>
  );
}

function Cta() {
  const { messages } = useLocale();
  return (
    <Box
      sx={{
        textAlign: "center",
        py: { xs: 6, sm: 8 },
        px: { xs: 3, sm: 6 },
        borderRadius: { xs: 4, md: 6 },
        background: "linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%)",
        color: "common.white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(60% 100% at 50% 0%, rgba(255,255,255,0.18) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />
      <Stack
        spacing={2.5}
        sx={{ position: "relative", maxWidth: 560, mx: "auto" }}
      >
        <Typography
          component="h2"
          variant="h2"
          sx={{ color: "common.white", fontSize: { xs: "1.75rem", sm: "2.25rem" } }}
        >
          {messages.home.ctaTitle}
        </Typography>
        <Typography
          variant="body1"
          sx={{ color: "common.white", opacity: 0.85, maxWidth: 480, mx: "auto" }}
        >
          {messages.home.ctaDescription}
        </Typography>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            alignItems: "center",
            justifyContent: "center",
            pt: 1,
          }}
        >
          <Button
            component={Link}
            href="/generator"
            variant="contained"
            color="inherit"
            size="large"
            sx={{
              bgcolor: "common.white",
              color: "primary.main",
              "&:hover": { bgcolor: "common.white", opacity: 0.92 },
              minWidth: { sm: 200 },
              width: { xs: "100%", sm: "auto" },
            }}
          >
            {messages.nav.generator}
          </Button>
        </Stack>
      </Stack>
    </Box>
  );
}
