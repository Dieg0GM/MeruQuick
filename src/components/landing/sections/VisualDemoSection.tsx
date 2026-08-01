"use client";

import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import PhotoCameraRoundedIcon from "@mui/icons-material/PhotoCameraRounded";
import { Box, Stack, Typography } from "@mui/material";

import { Section } from "@/components/common/Section";
import { IconBadge } from "@/components/common/IconBadge";
import { useLocale } from "@/lib/i18n";

/**
 * Photo → AI → Publication visual demo. The CTA secondary in
 * the hero scrolls to this section (id="demo"). The three
 * columns are static (no animation, no API) so they stay fast
 * and predictable.
 */
export function VisualDemoSection() {
  const { messages } = useLocale();
  return (
    <Box id="demo" sx={{ scrollMarginTop: { xs: 80, md: 96 } }}>
      <Section
        eyebrow={messages.landing.visualDemoEyebrow}
        title={messages.landing.visualDemoTitle}
        description={messages.landing.visualDemoDescription}
        density="spacious"
      >
        <Box
          sx={{
            display: "grid",
            gap: { xs: 2, sm: 3 },
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
            alignItems: "stretch",
          }}
        >
          <DemoStep
            tone="neutral"
            icon={<PhotoCameraRoundedIcon />}
            label="01"
            title={messages.landing.visualDemoStep1Title}
            description={messages.landing.visualDemoStep1Description}
          />
          <DemoStep
            tone="primary"
            icon={<AutoAwesomeRoundedIcon />}
            label="02"
            title={messages.landing.visualDemoStep2Title}
            description={messages.landing.visualDemoStep2Description}
            arrowFrom
          />
          <DemoStep
            tone="success"
            icon={<ArrowForwardRoundedIcon />}
            label="03"
            title={messages.landing.visualDemoStep3Title}
            description={messages.landing.visualDemoStep3Description}
            arrowFrom
          />
        </Box>
      </Section>
    </Box>
  );
}

interface DemoStepProps {
  tone: "neutral" | "primary" | "success";
  icon: React.ReactNode;
  label: string;
  title: string;
  description: string;
  arrowFrom?: boolean;
}

function DemoStep({
  tone,
  icon,
  label,
  title,
  description,
  arrowFrom,
}: DemoStepProps) {
  const isHighlight = tone !== "neutral";
  return (
    <Stack
      spacing={1.5}
      sx={{
        position: "relative",
        p: { xs: 2, sm: 2.5 },
        borderRadius: 3,
        border: 1,
        borderColor: isHighlight ? "primary.main" : "divider",
        bgcolor: isHighlight ? "primary.50" : "background.paper",
        height: "100%",
      }}
    >
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <IconBadge tone={tone} size="md" shape="rounded">
          {icon}
        </IconBadge>
        <Typography
          variant="overline"
          sx={{
            fontWeight: 700,
            color: isHighlight ? "primary.main" : "text.secondary",
            letterSpacing: "0.08em",
          }}
        >
          {label}
        </Typography>
      </Stack>
      <Typography
        variant="h3"
        sx={{ fontSize: "1.0625rem", fontWeight: 600 }}
      >
        {title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {description}
      </Typography>
      {arrowFrom ? (
        <Box
          aria-hidden
          sx={{
            position: "absolute",
            top: { xs: "auto", md: "50%" },
            bottom: { xs: -12, md: "auto" },
            left: { xs: "50%", md: -16 },
            transform: { xs: "translateX(-50%) rotate(90deg)", md: "translateY(-50%)" },
            color: "primary.main",
            display: { xs: "none", md: "block" },
          }}
        >
          <ArrowForwardRoundedIcon sx={{ fontSize: 28 }} />
        </Box>
      ) : null}
    </Stack>
  );
}
