"use client";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import Image from "next/image";
import NextLink from "next/link";
import { useRef } from "react";

import { FramedSection } from "@/components/landing/parts/FramedSection";
import {
  CountUpValue,
  StaggerContainer,
  StaggerItem,
} from "@/components/landing/parts/MotionPrimitives";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 7 — Wide split-story horizontal category carousel matching
 * Rollway Sec 7 (`step_14_shot_3_desktop_sec_7.png`).
 */
export function CategoryCarouselSection() {
  const { messages } = useLocale();
  const trackRef = useRef<HTMLDivElement | null>(null);

  const cards = [
    {
      id: "tech",
      title: messages.home.categoryTech,
      desc: messages.home.categoryTechDesc,
      image: "/showcase/iphone-pro.webp",
      kpi1: "38/40",
      kpi1Label: "Mercari title limit",
      kpi2: "42s",
      kpi2Label: "avg prep time",
      platform: "MERCARI · YAHOO!",
      bg: rw.cyan,
      fg: rw.ink,
      muted: "rgba(6, 10, 20, 0.72)",
      btnBg: rw.ink,
      btnFg: "#FFFFFF",
      border: rw.cyan,
    },
    {
      id: "fashion",
      title: messages.home.categoryFashion,
      desc: messages.home.categoryFashionDesc,
      image: "/showcase/jacket-vintage.webp",
      kpi1: "100%",
      kpi1Label: "care-tag details",
      kpi2: "10 tags",
      kpi2Label: "SEO keywords",
      platform: "MERCARI · RAKUMA",
      bg: rw.lavender,
      fg: rw.ink,
      muted: "rgba(6, 10, 20, 0.72)",
      btnBg: rw.ink,
      btnFg: "#FFFFFF",
      border: "#9988F7",
    },
    {
      id: "wearable",
      title: messages.home.categoryWearable,
      desc: messages.home.categoryWearableDesc,
      image: "/showcase/watch-chrono.webp",
      kpi1: "0",
      kpi1Label: "invented claims",
      kpi2: "PRO",
      kpi2Label: "template tone",
      platform: "YAHOO! · MERCARI",
      bg: rw.mint,
      fg: rw.ink,
      muted: "rgba(6, 10, 20, 0.72)",
      btnBg: rw.ink,
      btnFg: "#FFFFFF",
      border: "#46D6A3",
    },
    {
      id: "lifestyle",
      title: messages.home.categoryLifestyle,
      desc: messages.home.categoryLifestyleDesc,
      image: "/showcase/sneakers-retro.webp",
      kpi1: "+3",
      kpi1Label: "sole & box photo tips",
      kpi2: "8 langs",
      kpi2Label: "cross-border copy",
      platform: "MERCARI · RAKUMA",
      bg: rw.ink,
      fg: "#FFFFFF",
      muted: rw.onDarkSecondary,
      btnBg: rw.cyan,
      btnFg: rw.ink,
      border: rw.ink,
    },
    {
      id: "cameras",
      title: messages.home.categoryCollectibles,
      desc: messages.home.categoryCollectiblesDesc,
      image: "/showcase/camera-sony.webp",
      kpi1: "98%",
      kpi1Label: "model detection",
      kpi2: "¥218k",
      kpi2Label: "sample estimate",
      platform: "YAHOO! · MERCARI",
      bg: rw.ice,
      fg: rw.ink,
      muted: rw.textSecondary,
      btnBg: rw.ink,
      btnFg: "#FFFFFF",
      border: "#B5EEFC",
    },
    {
      id: "gaming",
      title: messages.home.categoryBooks,
      desc: messages.home.categoryBooksDesc,
      image: "/showcase/switch-oled.webp",
      kpi1: "820ms",
      kpi1Label: "output translation",
      kpi2: "1-click",
      kpi2Label: "copy all fields",
      platform: "MERCARI · GENERIC",
      bg: rw.paper,
      fg: rw.ink,
      muted: rw.textSecondary,
      btnBg: rw.ink,
      btnFg: "#FFFFFF",
      border: rw.hairline,
    },
  ];

  const scrollByCard = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 600, behavior: "smooth" });
  };

  return (
    <FramedSection id="categories" theme="light" borderTop>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "flex-end" },
          mb: { xs: 4, md: 5 },
        }}
      >
        <WordReveal
          text={messages.rollway.catTitleLead}
          mutedText={messages.rollway.catTitleMuted}
          sx={{
            fontSize: "clamp(30px, 3.2vw, 44px)",
            maxWidth: 700,
          }}
        />
        <Stack direction="row" spacing={1}>
          <IconButton
            aria-label={messages.rollway.categoriesPrev}
            onClick={() => scrollByCard(-1)}
            sx={{
              width: 44,
              height: 44,
              border: `1px solid ${rw.hairline}`,
              borderRadius: 0,
              color: rw.text,
              "&:hover": { borderColor: rw.ink, bgcolor: rw.paper },
            }}
          >
            <ArrowBackRoundedIcon fontSize="small" />
          </IconButton>
          <IconButton
            aria-label={messages.rollway.categoriesNext}
            onClick={() => scrollByCard(1)}
            sx={{
              width: 44,
              height: 44,
              border: `1px solid ${rw.hairline}`,
              borderRadius: 0,
              color: rw.text,
              "&:hover": { borderColor: rw.ink, bgcolor: rw.paper },
            }}
          >
            <ArrowForwardRoundedIcon fontSize="small" />
          </IconButton>
        </Stack>
      </Stack>

      <Box
        ref={trackRef}
        sx={{
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          pb: 1.5,
          scrollbarWidth: "thin",
        }}
      >
        <StaggerContainer
          stagger={0.08}
          sx={{
            display: "flex",
            gap: 2,
          }}
        >
        {cards.map((card) => (
          <StaggerItem
            key={card.id}
            hoverLift
            sx={{
              flex: "0 0 auto",
              width: { xs: 316, sm: 540, md: 620 },
              scrollSnapAlign: "start",
            }}
          >
            <Box
              sx={{
                height: "100%",
                display: "grid",
                gridTemplateColumns: { xs: "1fr", sm: "1.08fr 0.92fr" },
                bgcolor: card.bg,
                color: card.fg,
                border: `1px solid ${card.border}`,
                minHeight: { sm: 340 },
                transition: `border-color 200ms ${rw.easeCss}, box-shadow 200ms ${rw.easeCss}`,
                "&:hover": {
                  borderColor: rw.cyan,
                  boxShadow: "0 18px 38px -18px rgba(31, 209, 249, 0.36)",
                  "& .mq-cat-img": {
                    transform: "scale(1.06)",
                  },
                  "& .mq-cat-arrow": {
                    transform: "translateX(4px)",
                  },
                },
              }}
            >
            {/* Left colored KPI & copy panel */}
            <Stack spacing={3} sx={{ p: { xs: 2.5, sm: 3.5 }, justifyContent: "space-between" }}>
              <Stack spacing={1}>
                <Typography component="h3" sx={{ fontSize: "1.25rem", fontWeight: 500, lineHeight: 1.3 }}>
                  {card.title}
                </Typography>
                <Typography sx={{ fontSize: "0.875rem", color: card.muted, lineHeight: 1.5 }}>
                  {card.desc}
                </Typography>
              </Stack>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 2,
                }}
              >
                <Box>
                  <Typography sx={{ fontSize: "2rem", fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
                    <CountUpValue value={card.kpi1} />
                  </Typography>
                  <Typography sx={{ fontSize: "0.75rem", color: card.muted, mt: 0.5 }}>
                    {card.kpi1Label}
                  </Typography>
                </Box>
                <Box>
                  <Typography sx={{ fontSize: "2rem", fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
                    <CountUpValue value={card.kpi2} />
                  </Typography>
                  <Typography sx={{ fontSize: "0.75rem", color: card.muted, mt: 0.5 }}>
                    {card.kpi2Label}
                  </Typography>
                </Box>
              </Box>

              <Box>
                <Box
                  component={NextLink}
                  href="/generator"
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 1,
                    px: 2,
                    py: 1.25,
                    bgcolor: card.btnBg,
                    color: `${card.btnFg} !important`,
                    fontFamily: fontStacks.mono,
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    "&:hover": { opacity: 0.9 },
                  }}
                >
                  <span>{messages.rollway.categoriesCta}</span>
                  <ArrowForwardRoundedIcon
                    className="mq-cat-arrow"
                    sx={{
                      fontSize: 13,
                      transition: `transform 180ms ${rw.easeCss}`,
                    }}
                  />
                </Box>
              </Box>
            </Stack>

            {/* Right full-bleed studio product photo */}
            <Box
              sx={{
                position: "relative",
                minHeight: { xs: 200, sm: "100%" },
                bgcolor: rw.ink,
                overflow: "hidden",
              }}
            >
              <Box
                className="mq-cat-img"
                sx={{
                  position: "absolute",
                  inset: 0,
                  transition: `transform 420ms ${rw.easeCss}`,
                }}
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  loading="eager"
                  unoptimized
                  sizes="(max-width: 600px) 320px, 300px"
                  style={{ objectFit: "cover" }}
                />
              </Box>
              <Box
                aria-hidden
                sx={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(180deg, transparent 58%, rgba(6,10,20,0.72) 100%)",
                }}
              />
              <Typography
                sx={{
                  position: "absolute",
                  left: 14,
                  bottom: 12,
                  fontFamily: fontStacks.mono,
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  color: "#FFFFFF",
                }}
              >
                {card.platform}
              </Typography>
              </Box>
            </Box>
          </StaggerItem>
        ))}
        </StaggerContainer>
      </Box>
    </FramedSection>
  );
}
