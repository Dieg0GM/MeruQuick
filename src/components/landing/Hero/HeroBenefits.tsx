"use client";

import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import TranslateRoundedIcon from "@mui/icons-material/TranslateRounded";
import { Box, Stack, Typography } from "@mui/material";

interface HeroBenefitsProps {
  speed: string;
  speedLabel: string;
  seo: string;
  seoLabel: string;
  langs: string;
  langsLabel: string;
}

/**
 * Three compact benefits shown under the hero CTAs. On desktop
 * they sit in a single row; on mobile they stack.
 */
export function HeroBenefits({
  speed,
  speedLabel,
  seo,
  seoLabel,
  langs,
  langsLabel,
}: HeroBenefitsProps) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={{ xs: 1, sm: 2.5 }}
      sx={{
        pt: { xs: 2.5, sm: 3 },
        alignItems: { xs: "flex-start", sm: "center" },
        flexWrap: "wrap",
      }}
    >
      <Benefit
        icon={<AccessTimeRoundedIcon sx={{ fontSize: 18 }} />}
        value={speed}
        label={speedLabel}
      />
      <Benefit
        icon={<SearchRoundedIcon sx={{ fontSize: 18 }} />}
        value={seo}
        label={seoLabel}
      />
      <Benefit
        icon={<TranslateRoundedIcon sx={{ fontSize: 18 }} />}
        value={langs}
        label={langsLabel}
      />
    </Stack>
  );
}

interface BenefitProps {
  icon: React.ReactNode;
  value: string;
  label: string;
}

function Benefit({ icon, value, label }: BenefitProps) {
  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{ alignItems: "center" }}
    >
      <Box
        aria-hidden
        sx={{
          width: 28,
          height: 28,
          borderRadius: "8px",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          bgcolor: "primary.50",
          color: "primary.main",
          border: 1,
          borderColor: "primary.100",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>
      <Stack spacing={0} sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontSize: "0.875rem",
            fontWeight: 700,
            color: "text.primary",
            lineHeight: 1.2,
            letterSpacing: "-0.01em",
          }}
        >
          {value}
        </Typography>
        <Typography
          sx={{
            fontSize: "0.6875rem",
            color: "text.secondary",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            lineHeight: 1.4,
          }}
        >
          {label}
        </Typography>
      </Stack>
    </Stack>
  );
}
