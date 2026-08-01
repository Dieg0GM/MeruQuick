"use client";

import {
  BoltRounded as BoltRoundedIcon,
  CheckCircleRounded as CheckCircleRoundedIcon,
} from "@mui/icons-material";
import { Box, Chip, Stack, Typography } from "@mui/material";
import { motion } from "framer-motion";
import Image from "next/image";

import { designTokens } from "@/styles/theme";
import type { HeroDemoStep } from "@/lib/landing/heroDemoScript";
import {
  HERO_DEMO_PHOTO_ALT,
  HERO_DEMO_PHOTO_SRC,
} from "@/lib/landing/heroDemoScript";

interface HeroDemoStepProps {
  step: HeroDemoStep;
}

/**
 * Visual representation of a single step inside the hero demo
 * panel. The cycling logic lives in `HeroDemo.tsx`; this file is
 * only concerned with rendering. The view is decorative and
 * `aria-hidden`; an equivalent text-only summary is provided in
 * the parent for screen readers.
 */
export function HeroDemoStepView({ step }: HeroDemoStepProps) {
  return (
    <motion.div
      key={step.id}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{
        duration: designTokens.motion.durationStep / 1000,
        ease: "easeOut",
      }}
      style={{ width: "100%" }}
    >
      <Stack spacing={1.25} sx={{ minHeight: { xs: 168, sm: 200 } }}>
        <Stack
          direction="row"
          spacing={0.75}
          sx={{ alignItems: "center" }}
        >
          <Box
            aria-hidden
            sx={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              bgcolor: step.kind === "ready" ? "success.main" : "primary.main",
              boxShadow:
                step.kind === "ready"
                  ? "0 0 0 4px rgba(16, 185, 129, 0.16)"
                  : "0 0 0 4px rgba(79, 70, 229, 0.18)",
              flexShrink: 0,
            }}
          />
          <Typography
            variant="overline"
            sx={{
              fontSize: "0.6875rem",
              color: "text.secondary",
              letterSpacing: "0.08em",
            }}
          >
            {step.label}
          </Typography>
        </Stack>

        {step.kind === "photo" ? <PhotoView /> : null}
        {step.kind === "analyzing" ? <AnalyzingView hint={step.hint} /> : null}
        {step.kind === "brand" ? <BrandView brand={step.brand ?? ""} /> : null}
        {step.kind === "model" ? <ModelView model={step.model ?? ""} /> : null}
        {step.kind === "condition" ? (
          <ConditionView condition={step.condition ?? ""} />
        ) : null}
        {step.kind === "title" ? <TitleView title={step.title ?? ""} /> : null}
        {step.kind === "description" ? (
          <DescriptionView description={step.description ?? ""} />
        ) : null}
        {step.kind === "ready" ? <ReadyView hint={step.hint} /> : null}
      </Stack>
    </motion.div>
  );
}

// ----- Individual step views ----------------------------------------

function PhotoView() {
  return (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{ alignItems: "center" }}
    >
        <Box
          sx={{
            position: "relative",
            width: { xs: 64, sm: 80 },
            height: { xs: 64, sm: 80 },
            borderRadius: 1.5,
            overflow: "hidden",
            bgcolor: "background.paper",
            flexShrink: 0,
            border: 1,
            borderColor: "divider",
            boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
          }}
        >
        <Image
          src={HERO_DEMO_PHOTO_SRC}
          alt={HERO_DEMO_PHOTO_ALT}
          width={80}
          height={80}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </Box>
      <Stack spacing={0.25} sx={{ minWidth: 0 }}>
        <Typography
          variant="body2"
          sx={{ color: "text.primary", fontWeight: 600 }}
        >
          {HERO_DEMO_PHOTO_ALT}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {HERO_DEMO_PHOTO_ALT} 15 Pro · 128GB
        </Typography>
      </Stack>
    </Stack>
  );
}

function AnalyzingView({ hint }: { hint?: string }) {
  return (
    <Stack
      direction="row"
      spacing={1.5}
      sx={{ alignItems: "center" }}
    >
      <Box
        aria-hidden
        sx={{
          width: { xs: 64, sm: 80 },
          height: { xs: 64, sm: 80 },
          borderRadius: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #EEF0FE 0%, #F5F1FE 100%)",
          border: 1,
          borderColor: "primary.50",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.8)",
        }}
      >
        <motion.div
          aria-hidden
          animate={{ rotate: 360 }}
          transition={{
            duration: 1.4,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{
            width: 28,
            height: 28,
            borderRadius: "50%",
            border: "2px solid rgba(79, 70, 229, 0.15)",
            borderTopColor: "rgba(79, 70, 229, 0.6)",
          }}
        />
      </Box>
      <Stack spacing={0.25} sx={{ minWidth: 0 }}>
        <Typography
          variant="body2"
          sx={{ color: "text.primary", fontWeight: 600 }}
        >
          {hint ?? ""}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          3 / 3
        </Typography>
      </Stack>
    </Stack>
  );
}

function BrandView({ brand }: { brand: string }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
      <Chip
        icon={<CheckCircleRoundedIcon sx={{ fontSize: 16 }} />}
        label={brand}
        size="small"
        sx={{
          bgcolor: "success.50",
          color: "success.dark",
          border: 1,
          borderColor: "success.100",
          fontWeight: 600,
          "& .MuiChip-icon": { color: "success.main" },
        }}
      />
      <Typography variant="caption" color="text.secondary">
        ブランド
      </Typography>
    </Stack>
  );
}

function ModelView({ model }: { model: string }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
      <Chip
        icon={<CheckCircleRoundedIcon sx={{ fontSize: 16 }} />}
        label={model}
        size="small"
        sx={{
          bgcolor: "success.50",
          color: "success.dark",
          border: 1,
          borderColor: "success.100",
          fontWeight: 600,
          "& .MuiChip-icon": { color: "success.main" },
        }}
      />
      <Typography variant="caption" color="text.secondary">
        モデル
      </Typography>
    </Stack>
  );
}

function ConditionView({ condition }: { condition: string }) {
  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
      <Chip
        icon={<CheckCircleRoundedIcon sx={{ fontSize: 16 }} />}
        label={`状態: ${condition}`}
        size="small"
        sx={{
          bgcolor: "success.50",
          color: "success.dark",
          border: 1,
          borderColor: "success.100",
          fontWeight: 600,
          "& .MuiChip-icon": { color: "success.main" },
        }}
      />
      <Typography variant="caption" color="text.secondary">
        コンディション
      </Typography>
    </Stack>
  );
}

function TitleView({ title }: { title: string }) {
  return (
    <Stack
      spacing={0.5}
      sx={{
        p: 1.25,
        borderRadius: 1.5,
        bgcolor: "grey.50",
        border: 1,
        borderColor: "divider",
        minWidth: 0,
      }}
    >
      <Typography
        variant="caption"
        sx={{
          color: "primary.main",
          fontWeight: 700,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        タイトル
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "text.primary",
          fontWeight: 600,
          lineHeight: 1.45,
          wordBreak: "break-word",
          overflowWrap: "anywhere",
        }}
      >
        {title}
      </Typography>
    </Stack>
  );
}

function DescriptionView({ description }: { description: string }) {
  return (
    <Stack
      spacing={0.5}
      sx={{
        p: 1.25,
        borderRadius: 1.5,
        bgcolor: "grey.50",
        border: 1,
        borderColor: "divider",
        minWidth: 0,
      }}
    >
      <Typography
        variant="caption"
        sx={{
          color: "primary.main",
          fontWeight: 700,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        説明
      </Typography>
      <Typography
        variant="body2"
        sx={{
          color: "text.primary",
          lineHeight: 1.55,
          wordBreak: "break-word",
          overflowWrap: "anywhere",
          display: "-webkit-box",
          WebkitLineClamp: 3,
          WebkitBoxOrient: "vertical",
          overflow: "hidden",
        }}
      >
        {description}
      </Typography>
    </Stack>
  );
}

function ReadyView({ hint }: { hint?: string }) {
  return (
    <Stack
      direction="row"
      spacing={1.25}
      sx={{
        alignItems: "center",
        p: 1.5,
        borderRadius: 1.5,
        bgcolor: "success.50",
        border: 1,
        borderColor: "success.100",
      }}
    >
      <Box
        aria-hidden
        sx={{
          width: 36,
          height: 36,
          borderRadius: "50%",
          bgcolor: "success.main",
          color: "common.white",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <CheckCircleRoundedIcon sx={{ fontSize: 22 }} />
      </Box>
      <Stack spacing={0.25} sx={{ minWidth: 0 }}>
        <Typography
          variant="body2"
          sx={{ color: "success.dark", fontWeight: 700 }}
        >
          出品準備完了
        </Typography>
        {hint ? (
          <Typography variant="caption" color="text.secondary">
            {hint}
          </Typography>
        ) : null}
      </Stack>
      <BoltRoundedIcon
        aria-hidden
        sx={{ color: "success.main", ml: "auto", fontSize: 18 }}
      />
    </Stack>
  );
}
