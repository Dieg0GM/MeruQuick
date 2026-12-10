"use client";

import { Box, Stack, Typography } from "@mui/material";

import { MeruQuickLogo } from "@/components/brand/MeruQuickLogo";
import { FramedSection } from "@/components/landing/parts/FramedSection";
import {
  CountUpValue,
  StaggerContainer,
  StaggerItem,
} from "@/components/landing/parts/MotionPrimitives";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

const HUB_NODES = [
  { badge: "M", label: "Mercari", x: "50%", y: "10%", delay: "0s" },
  { badge: "✦", label: "Gemini", x: "86%", y: "28%", delay: "0.5s" },
  { badge: "R", label: "Rakuma", x: "86%", y: "72%", delay: "1s" },
  { badge: "8", label: "8 Langs", x: "50%", y: "90%", delay: "1.5s" },
  { badge: "⇄", label: "Fallback", x: "14%", y: "72%", delay: "2s" },
  { badge: "Y!", label: "Yahoo!", x: "14%", y: "28%", delay: "2.5s" },
] as const;

const EQUALIZER_BARS = [4, 7, 5, 8, 6, 7, 4, 3, 2, 0, 0, 0, 0, 0];

const HEATMAP_ROWS = [
  { label: "Mercari 40", activeFrom: 2, activeTo: 15, blocked: false },
  { label: "Body 1000", activeFrom: 4, activeTo: 16, blocked: false },
  { label: "Keywords", activeFrom: 5, activeTo: 15, blocked: false },
  { label: "Rakuma", activeFrom: 7, activeTo: 14, blocked: false },
  { label: "Guard", activeFrom: 0, activeTo: 0, blocked: true },
] as const;

/**
 * Section 5 — Dense 6-column Rollway bento grid mapping real MeruQuick
 * capabilities (speed equalizer, interactive template switches, stacked
 * partial-regen cards, radial hub, audit timeline, and platform heatmap).
 */
export function BentoFeaturesSection() {
  const { messages } = useLocale();

  return (
    <FramedSection id="features-bento" theme="light" borderTop>
      <WordReveal
        text={messages.rollway.bentoTitleLead}
        mutedText={messages.rollway.bentoTitleMuted}
        sx={{
          fontSize: "clamp(30px, 3.2vw, 44px)",
          maxWidth: 740,
          mb: { xs: 4, md: 6 },
        }}
      />

      <StaggerContainer
        stagger={0.08}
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
        {/* Card 1 (3 cols): Dark Speed Equalizer */}
        <StaggerItem hoverLift sx={{ gridColumn: { lg: "span 3" }, display: "flex" }}>
          <Stack
            spacing={3}
            sx={{
              width: "100%",
              bgcolor: rw.ink,
              color: "#FFFFFF",
              p: { xs: 3, sm: 3.5 },
              border: `1px solid ${rw.ink}`,
              justifyContent: "space-between",
              transition: `border-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
              "&:hover": {
                borderColor: rw.cyan,
                boxShadow: "0 16px 40px -18px rgba(31, 209, 249, 0.35)",
              },
            }}
          >
          <Typography sx={{ fontSize: "1.0625rem", lineHeight: 1.45 }}>
            <Box component="strong" sx={{ fontWeight: 600 }}>
              {messages.rollway.bentoSpeedTitle}
            </Box>{" "}
            <Box component="span" sx={{ color: rw.onDarkSecondary }}>
              {messages.rollway.bentoSpeedDesc}
            </Box>
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1.15fr" },
              gap: 3,
              alignItems: "end",
            }}
          >
            <Stack spacing={2}>
              <Stack direction="row" spacing={3}>
                <Box>
                  <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", mb: 0.5 }}>
                    <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: rw.lavender }} />
                    <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.onDarkMuted }}>
                      MANUAL
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: "2rem", fontWeight: 400, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums" }}>
                    <CountUpValue value="~12m" />
                  </Typography>
                </Box>
                <Box>
                  <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", mb: 0.5 }}>
                    <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: rw.cyan }} />
                    <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.onDarkMuted }}>
                      MERUQUICK
                    </Typography>
                  </Stack>
                  <Typography sx={{ fontSize: "2rem", fontWeight: 400, letterSpacing: "-0.03em", fontVariantNumeric: "tabular-nums", color: rw.cyan }}>
                    <CountUpValue value="38s" />
                  </Typography>
                </Box>
              </Stack>

              <Box
                sx={{
                  alignSelf: "flex-start",
                  px: 1.25,
                  py: 0.5,
                  bgcolor: "rgba(31, 209, 249, 0.12)",
                  border: "1px solid rgba(31, 209, 249, 0.35)",
                  fontFamily: fontStacks.mono,
                  fontSize: "0.625rem",
                  letterSpacing: "0.08em",
                  color: rw.cyan,
                }}
              >
                19× FASTER · LIMIT SAFE
              </Box>
            </Stack>

            {/* 14-column vertical dot equalizer */}
            <Box
              aria-hidden
              sx={{
                display: "grid",
                gridTemplateColumns: "repeat(14, 1fr)",
                gap: 0.5,
                alignItems: "end",
              }}
            >
              {EQUALIZER_BARS.map((height, col) => (
                <Stack key={col} spacing={0.5} sx={{ flexDirection: "column-reverse" }}>
                  {Array.from({ length: 10 }).map((_, row) => {
                    const active = row < height;
                    const color = active
                      ? row < Math.ceil(height / 2)
                        ? rw.cyan
                        : rw.lavender
                      : "rgba(255,255,255,0.10)";
                    return (
                      <Box
                        key={row}
                        sx={{
                          width: "100%",
                          aspectRatio: "1 / 1",
                          borderRadius: "50%",
                          bgcolor: color,
                          ...(active && {
                            animation: `mq-eq-pulse ${1.8 + (col % 4) * 0.35}s ease-in-out ${(col * 0.12 + row * 0.06).toFixed(2)}s infinite`,
                          }),
                        }}
                      />
                    );
                  })}
                </Stack>
              ))}
            </Box>
          </Box>
          </Stack>
        </StaggerItem>

        {/* Card 2 (3 cols): Electric Cyan Style & Template Switches */}
        <StaggerItem hoverLift sx={{ gridColumn: { lg: "span 3" }, display: "flex" }}>
          <Stack
            spacing={3}
            sx={{
              width: "100%",
              bgcolor: rw.cyan,
              color: rw.ink,
              p: { xs: 3, sm: 3.5 },
              border: `1px solid ${rw.cyan}`,
              justifyContent: "space-between",
              transition: `border-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
              "&:hover": {
                borderColor: rw.ink,
                boxShadow: "0 16px 40px -18px rgba(31, 209, 249, 0.45)",
              },
            }}
          >
          <Typography sx={{ fontSize: "1.0625rem", lineHeight: 1.45 }}>
            <Box component="strong" sx={{ fontWeight: 600 }}>
              {messages.rollway.bentoTemplatesTitle}
            </Box>{" "}
            <Box component="span" sx={{ color: "rgba(6, 10, 20, 0.72)" }}>
              {messages.rollway.bentoTemplatesDesc}
            </Box>
          </Typography>

          <Stack spacing={1}>
            {[
              { tag: "PRO", name: messages.generator.styleProfessional, sub: "Trusted tone · 1000 chars", on: true },
              { tag: "TPL", name: "Smartphone / Camera", sub: "SIM · Battery · Accessories", on: true },
            ].map((row) => (
              <Stack
                key={row.tag}
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  px: 1.5,
                  py: 1.125,
                  bgcolor: "rgba(255,255,255,0.56)",
                }}
              >
                <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      bgcolor: rw.ink,
                      color: rw.cyan,
                      display: "grid",
                      placeItems: "center",
                      fontFamily: fontStacks.mono,
                      fontSize: "0.625rem",
                      fontWeight: 700,
                    }}
                  >
                    {row.tag}
                  </Box>
                  <Stack>
                    <Typography sx={{ fontSize: "0.875rem", fontWeight: 600, color: rw.ink }}>
                      {row.name}
                    </Typography>
                    <Typography sx={{ fontSize: "0.75rem", color: "rgba(6,10,20,0.68)" }}>
                      {row.sub}
                    </Typography>
                  </Stack>
                </Stack>
                <Box
                  aria-hidden
                  sx={{
                    width: 34,
                    height: 20,
                    bgcolor: rw.ink,
                    display: "flex",
                    alignItems: "center",
                    px: "3px",
                    justifyContent: row.on ? "flex-end" : "flex-start",
                  }}
                >
                  <Box sx={{ width: 12, height: 12, bgcolor: rw.mint }} />
                </Box>
              </Stack>
            ))}
            <Box
              sx={{
                py: 1.25,
                textAlign: "center",
                bgcolor: rw.ink,
                color: "#FFFFFF",
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              {messages.rollway.bentoTemplatesAction}
            </Box>
          </Stack>
          </Stack>
        </StaggerItem>

        {/* Card 3 (2 cols): White Overlapping Stacked Cards */}
        <StaggerItem hoverLift sx={{ gridColumn: { lg: "span 2" }, display: "flex" }}>
          <Stack
            spacing={3}
            sx={{
              width: "100%",
              bgcolor: rw.paper,
              border: `1px solid ${rw.hairline}`,
              p: 3,
              justifyContent: "space-between",
              transition: `border-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
              "&:hover": {
                borderColor: rw.cyan,
                boxShadow: "0 14px 34px -18px rgba(31, 209, 249, 0.32)",
              },
            }}
          >
          <Typography sx={{ fontSize: "1rem", lineHeight: 1.45 }}>
            <Box component="strong" sx={{ fontWeight: 600, color: rw.text }}>
              {messages.rollway.bentoRegenTitle}
            </Box>{" "}
            <Box component="span" sx={{ color: rw.textMuted }}>
              {messages.rollway.bentoRegenDesc}
            </Box>
          </Typography>

          <Box sx={{ position: "relative", pt: 3.5 }}>
            {/* Back tilted card */}
            <Box
              sx={{
                mx: 1.5,
                p: 1.25,
                bgcolor: rw.canvas,
                border: `1px solid ${rw.hairline}`,
                transform: "rotate(-1.8deg) translateY(8px)",
                display: "flex",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Box sx={{ px: 0.625, py: 0.125, bgcolor: rw.hairline, fontFamily: fontStacks.mono, fontSize: "0.5625rem", color: rw.textMuted }}>
                TAGS
              </Box>
              <Typography sx={{ fontSize: "0.75rem", color: rw.textMuted, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                #Apple #iPhone15Pro #SIMフリー
              </Typography>
            </Box>

            {/* Middle card */}
            <Box
              sx={{
                mx: 0.75,
                p: 1.25,
                bgcolor: rw.paperAlt,
                border: `1px solid ${rw.hairline}`,
                transform: "rotate(0.8deg) translateY(3px)",
                display: "flex",
                gap: 1,
                alignItems: "center",
              }}
            >
              <Box sx={{ px: 0.625, py: 0.125, bgcolor: rw.hairline, fontFamily: fontStacks.mono, fontSize: "0.5625rem", color: rw.textMuted }}>
                DESC
              </Box>
              <Typography sx={{ fontSize: "0.75rem", color: rw.textSecondary, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                動作確認済み・バッテリー最大容量94%
              </Typography>
            </Box>

            {/* Foreground crisp dark-bordered active card */}
            <Box
              sx={{
                position: "relative",
                p: 1.75,
                bgcolor: rw.paper,
                border: `1px solid ${rw.ink}`,
                boxShadow: `0 8px 20px rgba(6, 10, 20, 0.08)`,
              }}
            >
              <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", mb: 1 }}>
                <Box sx={{ px: 0.75, py: 0.25, bgcolor: rw.cyan, color: rw.ink, fontFamily: fontStacks.mono, fontSize: "0.625rem", fontWeight: 700 }}>
                  TITLE
                </Box>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.textMuted }}>
                  38 / 40
                </Typography>
              </Stack>
              <Typography sx={{ fontSize: "0.875rem", fontWeight: 500, color: rw.text }}>
                Apple iPhone 15 Pro 128GB
                <Box
                  component="span"
                  sx={{
                    display: "inline-block",
                    width: "1.5px",
                    height: "1em",
                    bgcolor: rw.ink,
                    ml: 0.25,
                    verticalAlign: "text-bottom",
                    animation: "mq-blink 1s step-end infinite",
                  }}
                />
              </Typography>
            </Box>
          </Box>
          </Stack>
        </StaggerItem>

        {/* Card 4 (2 cols): Ice Cyan Radial Hub & Spoke Diagram */}
        <StaggerItem hoverLift sx={{ gridColumn: { lg: "span 2" }, display: "flex" }}>
          <Stack
            spacing={2}
            sx={{
              width: "100%",
              bgcolor: rw.ice,
              border: "1px solid #B5EEFC",
              p: 3,
              justifyContent: "space-between",
              transition: `border-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
              "&:hover": {
                borderColor: rw.cyan,
                boxShadow: "0 14px 34px -18px rgba(31, 209, 249, 0.36)",
              },
            }}
          >
          <Typography sx={{ fontSize: "1rem", lineHeight: 1.45 }}>
            <Box component="strong" sx={{ fontWeight: 600, color: rw.text }}>
              {messages.rollway.bentoHubTitle}
            </Box>{" "}
            <Box component="span" sx={{ color: rw.textSecondary }}>
              {messages.rollway.bentoHubDesc}
            </Box>
          </Typography>

          <Box
            aria-hidden
            sx={{
              position: "relative",
              height: 210,
              width: "100%",
              overflow: "hidden",
            }}
          >
            {/* Dashed circular orbit ring */}
            <Box
              sx={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: 150,
                height: 150,
                borderRadius: "50%",
                border: "1px dashed rgba(10, 166, 204, 0.35)",
                transform: "translate(-50%, -50%)",
              }}
            />

            {/* Radial hairline spokes */}
            <Box
              component="svg"
              viewBox="0 0 200 200"
              sx={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
            >
              {HUB_NODES.map((n) => (
                <line
                  key={n.label}
                  x1="100"
                  y1="100"
                  x2={n.x}
                  y2={n.y}
                  stroke="rgba(10, 17, 36, 0.14)"
                  strokeWidth="1"
                />
              ))}
            </Box>

            {/* Center hub */}
            <Box
              sx={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                zIndex: 2,
              }}
            >
              <MeruQuickLogo variant="icon" size={44} colorMode="dark" />
            </Box>

            {HUB_NODES.map((node) => (
              <Box key={node.label}>
                <Stack
                  sx={{
                    position: "absolute",
                    left: node.x,
                    top: node.y,
                    transform: "translate(-50%, -50%)",
                    width: 44,
                    height: 38,
                    bgcolor: rw.paper,
                    border: `1px solid ${rw.hairline}`,
                    alignItems: "center",
                    justifyContent: "center",
                    zIndex: 2,
                  }}
                >
                  <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.75rem", fontWeight: 700, color: rw.ink, lineHeight: 1 }}>
                    {node.badge}
                  </Typography>
                  <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.5rem", color: rw.textMuted, lineHeight: 1.1 }}>
                    {node.label}
                  </Typography>
                </Stack>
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
        </StaggerItem>

        {/* Card 5 (2 cols): Lavender Event Timeline */}
        <StaggerItem hoverLift sx={{ gridColumn: { lg: "span 2" }, display: "flex" }}>
          <Stack
            spacing={2.5}
            sx={{
              width: "100%",
              bgcolor: rw.lavender,
              border: "1px solid #9988F7",
              p: 3,
              justifyContent: "space-between",
              transition: `border-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
              "&:hover": {
                borderColor: rw.ink,
                boxShadow: "0 14px 34px -18px rgba(153, 136, 247, 0.42)",
              },
            }}
          >
          <Typography sx={{ fontSize: "1rem", lineHeight: 1.45 }}>
            <Box component="strong" sx={{ fontWeight: 600, color: rw.ink }}>
              {messages.rollway.bentoDraftTitle}
            </Box>{" "}
            <Box component="span" sx={{ color: "rgba(6, 10, 20, 0.72)" }}>
              {messages.rollway.bentoDraftDesc}
            </Box>
          </Typography>

          <Stack spacing={0.875}>
            {[
              { actor: "Session", action: "saved activeDraft locally", badge: "400MS", dark: false },
              { actor: "Guard", action: "flagged battery detail", badge: "CHECK", dark: true },
              { actor: "Regen", action: "updated Mercari title", badge: "38/40", dark: false },
              { actor: "Router", action: "OpenRouter ready", badge: "99.9%", dark: false },
            ].map((row, idx) => (
              <Stack
                key={row.actor}
                direction="row"
                sx={{
                  alignItems: "center",
                  justifyContent: "space-between",
                  px: 1.25,
                  py: 0.875,
                  bgcolor: idx === 1 ? "#FFFFFF" : "rgba(255,255,255,0.72)",
                  gap: 1,
                }}
              >
                <Stack direction="row" spacing={1} sx={{ alignItems: "center", minWidth: 0 }}>
                  <Typography
                    sx={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      color: idx === 1 ? rw.cyanText : rw.ink,
                      flexShrink: 0,
                    }}
                  >
                    {row.actor}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.75rem",
                      color: rw.textSecondary,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {row.action}
                  </Typography>
                </Stack>
                <Box
                  sx={{
                    px: 0.75,
                    py: 0.25,
                    bgcolor: row.dark ? rw.ink : "rgba(6,10,20,0.08)",
                    color: row.dark ? rw.cyan : rw.ink,
                    fontFamily: fontStacks.mono,
                    fontSize: "0.5625rem",
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  {row.badge}
                </Box>
              </Stack>
            ))}
          </Stack>
          </Stack>
        </StaggerItem>

        {/* Card 6 (6 cols full width): Platform Limit Heatmap Matrix */}
        <StaggerItem
          hoverLift
          sx={{ gridColumn: { md: "span 2", lg: "span 6" }, display: "flex" }}
        >
          <Box
            sx={{
              width: "100%",
              bgcolor: rw.paper,
              border: `1px solid ${rw.hairline}`,
              p: { xs: 3, sm: 3.5 },
              display: "grid",
              gridTemplateColumns: { xs: "1fr", lg: "0.9fr 1.3fr" },
              gap: { xs: 3, lg: 5 },
              alignItems: "center",
              transition: `border-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
              "&:hover": {
                borderColor: rw.cyan,
                boxShadow: "0 14px 34px -18px rgba(31, 209, 249, 0.28)",
              },
            }}
          >
          <Typography sx={{ fontSize: "1.0625rem", lineHeight: 1.5 }}>
            <Box component="strong" sx={{ fontWeight: 600, color: rw.text }}>
              {messages.rollway.bentoLimitsTitle}
            </Box>{" "}
            <Box component="span" sx={{ color: rw.textMuted }}>
              {messages.rollway.bentoLimitsDesc}
            </Box>
          </Typography>

          <Stack spacing={1}>
            {HEATMAP_ROWS.map((row) => (
              <Stack
                key={row.label}
                direction="row"
                spacing={1.5}
                sx={{ alignItems: "center" }}
              >
                <Typography
                  sx={{
                    width: 72,
                    flexShrink: 0,
                    fontFamily: fontStacks.mono,
                    fontSize: "0.6875rem",
                    color: rw.textMuted,
                  }}
                >
                  {row.label}
                </Typography>

                {row.blocked ? (
                  <Box
                    sx={{
                      flex: 1,
                      py: 0.5,
                      textAlign: "center",
                      bgcolor: rw.canvas,
                      backgroundImage:
                        "repeating-linear-gradient(-45deg, transparent, transparent 6px, rgba(10,17,36,0.04) 6px, rgba(10,17,36,0.04) 12px)",
                      fontFamily: fontStacks.mono,
                      fontSize: "0.625rem",
                      letterSpacing: "0.1em",
                      color: rw.textMuted,
                    }}
                  >
                    {messages.rollway.bentoLimitsBadge}
                  </Box>
                ) : (
                  <Box
                    sx={{
                      flex: 1,
                      display: "grid",
                      gridTemplateColumns: "repeat(18, 1fr)",
                      gap: 0.5,
                      alignItems: "center",
                    }}
                  >
                    {Array.from({ length: 18 }).map((_, c) => {
                      const inRange = c >= row.activeFrom && c <= row.activeTo;
                      const isPeak = inRange && c >= 6 && c <= 12;
                      return (
                        <Box
                          key={c}
                          sx={{
                            width: isPeak ? 8 : inRange ? 6 : 3,
                            height: isPeak ? 8 : inRange ? 6 : 3,
                            mx: "auto",
                            borderRadius: "50%",
                            bgcolor: isPeak ? rw.ink : inRange ? rw.cyanText : rw.hairlineStrong,
                          }}
                        />
                      );
                    })}
                  </Box>
                )}
              </Stack>
            ))}

            <Stack
              direction="row"
              sx={{
                pl: "84px",
                pt: 0.5,
                justifyContent: "space-between",
                fontFamily: fontStacks.mono,
                fontSize: "0.625rem",
                color: rw.textMuted,
              }}
            >
              <span>0</span>
              <span>40</span>
              <span>200</span>
              <span>1,000</span>
              <span>2,000</span>
            </Stack>
          </Stack>
          </Box>
        </StaggerItem>
      </StaggerContainer>
    </FramedSection>
  );
}
