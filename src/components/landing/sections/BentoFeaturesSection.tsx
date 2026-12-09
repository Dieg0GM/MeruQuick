"use client";

import { Box, Stack, Typography } from "@mui/material";

import { MeruQuickLogo } from "@/components/brand/MeruQuickLogo";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

const HUB_NODES = [
  { label: "MERCARI", x: "50%", y: "12%", delay: "0s" },
  { label: "GEMINI", x: "86%", y: "28%", delay: "0.5s" },
  { label: "RAKUMA", x: "86%", y: "72%", delay: "1s" },
  { label: "GENERIC", x: "50%", y: "88%", delay: "1.5s" },
  { label: "OPENROUTER", x: "14%", y: "72%", delay: "2s" },
  { label: "YAHOO!", x: "14%", y: "28%", delay: "2.5s" },
] as const;

/**
 * Section 5 — 6-column Rollway bento grid mapping MeruQuick's real workflow
 * features (before/after speed, templates, partial regen, fallback hub,
 * sessionStorage autosave, and platform character limits).
 */
export function BentoFeaturesSection() {
  const { messages } = useLocale();

  return (
    <FramedSection id="features-bento" theme="light" borderTop>
      <WordReveal
        text={messages.rollway.bentoTitle}
        sx={{
          fontSize: "clamp(30px, 3.2vw, 44px)",
          color: rw.text,
          maxWidth: 680,
          mb: { xs: 4, md: 6 },
        }}
      />

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(2, minmax(0, 1fr))",
            lg: "repeat(6, minmax(0, 1fr))",
          },
          gap: 1.5,
        }}
      >
        {/* Card 1 (3 cols): Dark Before vs After Speed */}
        <Stack
          spacing={3}
          sx={{
            gridColumn: { lg: "span 3" },
            bgcolor: rw.ink,
            color: "#FFFFFF",
            p: { xs: 3, sm: 3.5 },
            border: `1px solid ${rw.ink}`,
            justifyContent: "space-between",
          }}
        >
          <Stack spacing={1}>
            <Typography sx={{ fontSize: "1.125rem", fontWeight: 500 }}>
              {messages.rollway.bentoSpeedTitle}
            </Typography>
            <Typography sx={{ fontSize: "0.9375rem", color: rw.onDarkSecondary, lineHeight: 1.55 }}>
              {messages.rollway.bentoSpeedDesc}
            </Typography>
          </Stack>

          <Stack spacing={2}>
            <Box>
              <Stack direction="row" sx={{ justifyContent: "space-between", mb: 0.75 }}>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.lavender }}>
                  {messages.rollway.bentoSpeedManual}
                </Typography>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.onDarkMuted }}>
                  100%
                </Typography>
              </Stack>
              <Box sx={{ display: "grid", gridTemplateColumns: "repeat(16, 1fr)", gap: 0.5 }}>
                {Array.from({ length: 16 }).map((_, i) => (
                  <Box key={i} sx={{ height: 10, bgcolor: i < 14 ? rw.lavender : "rgba(255,255,255,0.12)" }} />
                ))}
              </Box>
            </Box>

            <Box>
              <Stack direction="row" sx={{ justifyContent: "space-between", mb: 0.75 }}>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.cyan }}>
                  {messages.rollway.bentoSpeedAuto}
                </Typography>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.cyan }}>
                  -92% TIME
                </Typography>
              </Stack>
              <Box sx={{ display: "grid", gridTemplateColumns: "repeat(16, 1fr)", gap: 0.5 }}>
                {Array.from({ length: 16 }).map((_, i) => (
                  <Box key={i} sx={{ height: 10, bgcolor: i < 2 ? rw.cyan : "rgba(255,255,255,0.08)" }} />
                ))}
              </Box>
            </Box>
          </Stack>
        </Stack>

        {/* Card 2 (3 cols): Electric Cyan Templates & Tone */}
        <Stack
          spacing={3}
          sx={{
            gridColumn: { lg: "span 3" },
            bgcolor: rw.cyan,
            color: rw.ink,
            p: { xs: 3, sm: 3.5 },
            border: `1px solid ${rw.cyan}`,
            justifyContent: "space-between",
          }}
        >
          <Stack spacing={1}>
            <Typography sx={{ fontSize: "1.125rem", fontWeight: 500 }}>
              {messages.rollway.bentoTemplatesTitle}
            </Typography>
            <Typography sx={{ fontSize: "0.9375rem", color: "rgba(6, 10, 20, 0.78)", lineHeight: 1.55 }}>
              {messages.rollway.bentoTemplatesDesc}
            </Typography>
          </Stack>

          <Stack spacing={1}>
            {[
              { label: messages.generator.styleStandard, active: false },
              { label: messages.generator.styleProfessional, active: true },
            ].map((row) => (
              <Stack
                key={row.label}
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  px: 1.5,
                  py: 1,
                  bgcolor: "rgba(255,255,255,0.68)",
                  border: `1px solid rgba(6,10,20,0.16)`,
                }}
              >
                <Typography sx={{ fontSize: "0.875rem", fontWeight: 500 }}>
                  {row.label}
                </Typography>
                <Box
                  aria-hidden
                  sx={{
                    width: 30,
                    height: 18,
                    bgcolor: rw.ink,
                    display: "flex",
                    alignItems: "center",
                    px: "3px",
                    justifyContent: row.active ? "flex-end" : "flex-start",
                  }}
                >
                  <Box sx={{ width: 10, height: 10, bgcolor: row.active ? rw.cyan : "rgba(255,255,255,0.4)" }} />
                </Box>
              </Stack>
            ))}
            <Box
              sx={{
                py: 1,
                textAlign: "center",
                bgcolor: rw.ink,
                color: rw.cyan,
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {messages.rollway.bentoTemplatesAction}
            </Box>
          </Stack>
        </Stack>

        {/* Card 3 (2 cols): White Stacked Partial Regeneration */}
        <Stack
          spacing={2.5}
          sx={{
            gridColumn: { lg: "span 2" },
            bgcolor: rw.paper,
            border: `1px solid ${rw.hairline}`,
            p: 3,
            justifyContent: "space-between",
          }}
        >
          <Stack spacing={1}>
            <Typography sx={{ fontSize: "1.0625rem", fontWeight: 500, color: rw.text }}>
              {messages.rollway.bentoRegenTitle}
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: rw.textSecondary, lineHeight: 1.55 }}>
              {messages.rollway.bentoRegenDesc}
            </Typography>
          </Stack>

          <Stack spacing={1}>
            {[
              { tag: "TITLE", text: "Apple iPhone 15 Pro 128GB", active: true },
              { tag: "DESC", text: "美品・動作確認済み…", active: false },
              { tag: "TAGS", text: "#Apple #SIMフリー", active: false },
            ].map((item) => (
              <Box
                key={item.tag}
                sx={{
                  p: 1.25,
                  border: `1px solid ${item.active ? rw.ink : rw.hairline}`,
                  bgcolor: item.active ? rw.paper : rw.canvas,
                  boxShadow: item.active ? `3px 3px 0 ${rw.ink}` : "none",
                }}
              >
                <Box
                  sx={{
                    display: "inline-block",
                    px: 0.75,
                    py: 0.125,
                    bgcolor: item.active ? rw.cyan : rw.hairline,
                    color: rw.ink,
                    fontFamily: fontStacks.mono,
                    fontSize: "0.625rem",
                    mb: 0.5,
                  }}
                >
                  {item.tag}
                </Box>
                <Typography sx={{ fontSize: "0.8125rem", color: rw.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {item.text}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Stack>

        {/* Card 4 (2 cols): Ice Cyan Hub & Spoke Diagram */}
        <Stack
          spacing={2.5}
          sx={{
            gridColumn: { lg: "span 2" },
            bgcolor: rw.ice,
            border: `1px solid #B5EEFC`,
            p: 3,
            justifyContent: "space-between",
          }}
        >
          <Stack spacing={1}>
            <Typography sx={{ fontSize: "1.0625rem", fontWeight: 500, color: rw.text }}>
              {messages.rollway.bentoHubTitle}
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: rw.textSecondary, lineHeight: 1.55 }}>
              {messages.rollway.bentoHubDesc}
            </Typography>
          </Stack>

          <Box
            aria-hidden
            sx={{
              position: "relative",
              height: 196,
              width: "100%",
              overflow: "hidden",
            }}
          >
            {/* Center logo hub */}
            <Box
              sx={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 2,
              }}
            >
              <MeruQuickLogo variant="icon" size={38} colorMode="dark" />
            </Box>

            {HUB_NODES.map((node) => (
              <Box key={node.label}>
                <Box
                  sx={{
                    position: "absolute",
                    left: node.x,
                    top: node.y,
                    transform: "translate(-50%, -50%)",
                    px: 0.875,
                    py: 0.375,
                    bgcolor: rw.paper,
                    border: `1px solid ${rw.hairlineStrong}`,
                    fontFamily: fontStacks.mono,
                    fontSize: "0.5625rem",
                    letterSpacing: "0.06em",
                    color: rw.text,
                    zIndex: 2,
                    whiteSpace: "nowrap",
                  }}
                >
                  {node.label}
                </Box>
                <Box
                  sx={{
                    position: "absolute",
                    width: 6,
                    height: 6,
                    bgcolor: rw.cyanText,
                    transform: "translate(-50%, -50%)",
                    zIndex: 1,
                    animation: `mq-spoke 3s linear ${node.delay} infinite`,
                    ["--x" as string]: node.x,
                    ["--y" as string]: node.y,
                  }}
                />
              </Box>
            ))}
          </Box>
        </Stack>

        {/* Card 5 (2 cols): Lavender Session Draft Safety */}
        <Stack
          spacing={2.5}
          sx={{
            gridColumn: { lg: "span 2" },
            bgcolor: rw.lavender,
            border: `1px solid #9988F7`,
            p: 3,
            justifyContent: "space-between",
          }}
        >
          <Stack spacing={1}>
            <Typography sx={{ fontSize: "1.0625rem", fontWeight: 500, color: rw.ink }}>
              {messages.rollway.bentoDraftTitle}
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: "rgba(6, 10, 20, 0.78)", lineHeight: 1.55 }}>
              {messages.rollway.bentoDraftDesc}
            </Typography>
          </Stack>

          <Stack spacing={0.875}>
            {[
              { k: "AUTOSAVE", v: "activeDraft", tag: "400ms" },
              { k: "MANUAL", v: "conditionDetail kept", tag: "SAFE" },
              { k: "RESET", v: "newProduct clear", tag: "CLEAN" },
            ].map((row) => (
              <Stack
                key={row.k}
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  px: 1.25,
                  py: 0.875,
                  bgcolor: "rgba(255,255,255,0.88)",
                  border: `1px solid rgba(6,10,20,0.12)`,
                }}
              >
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.ink, fontWeight: 600 }}>
                  {row.k}
                </Typography>
                <Typography sx={{ fontSize: "0.75rem", color: rw.textSecondary }}>
                  {row.v}
                </Typography>
                <Box
                  sx={{
                    px: 0.625,
                    py: 0.125,
                    bgcolor: rw.ink,
                    color: "#FFFFFF",
                    fontFamily: fontStacks.mono,
                    fontSize: "0.5625rem",
                  }}
                >
                  {row.tag}
                </Box>
              </Stack>
            ))}
          </Stack>
        </Stack>

        {/* Card 6 (6 cols full width): White Character-Limit Matrix */}
        <Box
          sx={{
            gridColumn: { md: "span 2", lg: "span 6" },
            bgcolor: rw.paper,
            border: `1px solid ${rw.hairline}`,
            p: { xs: 3, sm: 3.5 },
            display: "grid",
            gridTemplateColumns: { xs: "1fr", lg: "1fr 1.2fr" },
            gap: { xs: 3, lg: 5 },
            alignItems: "center",
          }}
        >
          <Stack spacing={1}>
            <Typography sx={{ fontSize: "1.125rem", fontWeight: 500, color: rw.text }}>
              {messages.rollway.bentoLimitsTitle}
            </Typography>
            <Typography sx={{ fontSize: "0.9375rem", color: rw.textSecondary, lineHeight: 1.55 }}>
              {messages.rollway.bentoLimitsDesc}
            </Typography>
          </Stack>

          <Stack spacing={1.25}>
            {[
              { name: "MERCARI", bars: "40 TITLE · 1,000 BODY · 10 KW", filled: 14, color: rw.cyan },
              { name: "GENERIC", bars: "80 TITLE · 2,000 BODY · 15 KW", filled: 22, color: rw.ink },
            ].map((prof) => (
              <Box key={prof.name}>
                <Stack direction="row" sx={{ justifyContent: "space-between", mb: 0.5 }}>
                  <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", fontWeight: 600, color: rw.text }}>
                    {prof.name}
                  </Typography>
                  <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.textMuted }}>
                    {prof.bars}
                  </Typography>
                </Stack>
                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(24, 1fr)", gap: 0.375 }}>
                  {Array.from({ length: 24 }).map((_, i) => (
                    <Box
                      key={i}
                      sx={{
                        height: 10,
                        bgcolor: i < prof.filled ? prof.color : rw.hairline,
                      }}
                    />
                  ))}
                </Box>
              </Box>
            ))}
            <Box
              sx={{
                alignSelf: "flex-start",
                px: 1,
                py: 0.25,
                bgcolor: "#ECFBFF",
                border: `1px solid #B5EEFC`,
                fontFamily: fontStacks.mono,
                fontSize: "0.625rem",
                letterSpacing: "0.08em",
                color: rw.cyanText,
              }}
            >
              {messages.rollway.bentoLimitsBadge}
            </Box>
          </Stack>
        </Box>
      </Box>
    </FramedSection>
  );
}
