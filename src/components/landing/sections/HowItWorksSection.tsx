"use client";

import AddPhotoAlternateRoundedIcon from "@mui/icons-material/AddPhotoAlternateRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import RocketLaunchRoundedIcon from "@mui/icons-material/RocketLaunchRounded";
import { Box, Stack, Typography } from "@mui/material";

import { Section } from "@/components/common/Section";
import { IconBadge } from "@/components/common/IconBadge";
import { useLocale } from "@/lib/i18n";

/**
 * 3-step horizontal "how it works" section. Stacks to 1 col on
 * xs. Reuses the existing `Section` primitive for visual
 * consistency with the rest of the app.
 */
export function HowItWorksSection() {
  const { messages } = useLocale();
  return (
    <Section
      eyebrow={messages.landing.howItWorksEyebrow}
      title={messages.landing.howItWorksTitle}
      description={messages.landing.howItWorksDescription}
      density="spacious"
    >
      <Box
        sx={{
          display: "grid",
          gap: { xs: 2, sm: 3 },
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0, 1fr))" },
        }}
      >
        <Step
          number="01"
          icon={<AddPhotoAlternateRoundedIcon />}
          title={messages.landing.howItWorksStep1Title}
          description={messages.landing.howItWorksStep1Description}
        />
        <Step
          number="02"
          icon={<CheckCircleRoundedIcon />}
          title={messages.landing.howItWorksStep2Title}
          description={messages.landing.howItWorksStep2Description}
        />
        <Step
          number="03"
          icon={<RocketLaunchRoundedIcon />}
          title={messages.landing.howItWorksStep3Title}
          description={messages.landing.howItWorksStep3Description}
        />
      </Box>
    </Section>
  );
}

interface StepProps {
  number: string;
  icon: React.ReactNode;
  title: string;
  description: string;
}

function Step({ number, icon, title, description }: StepProps) {
  return (
    <Stack
      spacing={1.5}
      sx={{
        p: { xs: 2, sm: 2.5 },
        borderRadius: 3,
        border: 1,
        borderColor: "divider",
        bgcolor: "background.paper",
        height: "100%",
      }}
    >
      <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
        <IconBadge tone="primary" size="md" shape="rounded">
          {icon}
        </IconBadge>
        <Typography
          variant="overline"
          sx={{
            fontWeight: 700,
            color: "text.secondary",
            letterSpacing: "0.08em",
          }}
        >
          {number}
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
    </Stack>
  );
}
