"use client";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import { Box, IconButton, Stack, Typography } from "@mui/material";
import Image from "next/image";
import NextLink from "next/link";
import { useRef } from "react";

import { FramedSection } from "@/components/landing/parts/FramedSection";
import { WordReveal } from "@/components/landing/parts/WordReveal";
import { useLocale } from "@/lib/i18n";
import { fontStacks, rw } from "@/styles/theme";

/**
 * Section 7 — Color-coded horizontal snap-scrolling category showcase
 * using the 6 real product images in `public/products/`.
 */
export function CategoryCarouselSection() {
  const { messages } = useLocale();
  const trackRef = useRef<HTMLDivElement | null>(null);

  const cards = [
    {
      id: "tech",
      title: messages.home.categoryTech,
      desc: messages.home.categoryTechDesc,
      image: "/products/iphone.webp",
      metric: "40 CHARS",
      spec: "SMARTPHONE · SIM FREE",
      bg: rw.cyan,
      fg: rw.ink,
      muted: "rgba(6, 10, 20, 0.72)",
      border: rw.cyan,
    },
    {
      id: "fashion",
      title: messages.home.categoryFashion,
      desc: messages.home.categoryFashionDesc,
      image: "/products/shirt.webp",
      metric: "8 TAGS",
      spec: "APPAREL · SIZE & MATERIAL",
      bg: rw.lavender,
      fg: rw.ink,
      muted: "rgba(6, 10, 20, 0.72)",
      border: "#9988F7",
    },
    {
      id: "wearable",
      title: messages.home.categoryWearable,
      desc: messages.home.categoryWearableDesc,
      image: "/products/watch.webp",
      metric: "PRO TONE",
      spec: "WATCHES · CONDITION CHECK",
      bg: rw.mint,
      fg: rw.ink,
      muted: "rgba(6, 10, 20, 0.72)",
      border: "#46D6A3",
    },
    {
      id: "lifestyle",
      title: messages.home.categoryLifestyle,
      desc: messages.home.categoryLifestyleDesc,
      image: "/products/sneakers.webp",
      metric: "SOLES + BOX",
      spec: "SNEAKERS · PHOTO GUIDE",
      bg: rw.ink,
      fg: "#FFFFFF",
      muted: rw.onDarkSecondary,
      border: rw.ink,
    },
    {
      id: "books",
      title: messages.home.categoryBooks,
      desc: messages.home.categoryBooksDesc,
      image: "/products/manga.webp",
      metric: "SET / VOL",
      spec: "MANGA & BOOKS · BUNDLE",
      bg: rw.ice,
      fg: rw.ink,
      muted: rw.textSecondary,
      border: "#B5EEFC",
    },
    {
      id: "collectibles",
      title: messages.home.categoryCollectibles,
      desc: messages.home.categoryCollectiblesDesc,
      image: "/products/switch.webp",
      metric: "TESTED",
      spec: "GAMING & COLLECTIBLES",
      bg: rw.paper,
      fg: rw.ink,
      muted: rw.textSecondary,
      border: rw.hairline,
    },
  ];

  const scrollByCard = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 340, behavior: "smooth" });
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
          text={messages.rollway.categoriesCarouselTitle}
          sx={{
            fontSize: "clamp(30px, 3.2vw, 44px)",
            color: rw.text,
            maxWidth: 680,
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
          display: "flex",
          gap: 2,
          overflowX: "auto",
          scrollSnapType: "x mandatory",
          pb: 1,
          scrollbarWidth: "thin",
        }}
      >
        {cards.map((card) => (
          <Stack
            key={card.id}
            spacing={2.5}
            sx={{
              flex: "0 0 auto",
              width: { xs: 290, sm: 330 },
              scrollSnapAlign: "start",
              bgcolor: card.bg,
              color: card.fg,
              border: `1px solid ${card.border}`,
              p: 2.5,
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                position: "relative",
                width: "100%",
                height: 170,
                border: `1px solid rgba(6,10,20,0.14)`,
                overflow: "hidden",
                bgcolor: rw.ink,
              }}
            >
              <Image
                src={card.image}
                alt={card.title}
                fill
                sizes="330px"
                style={{ objectFit: "cover" }}
              />
            </Box>

            <Stack spacing={1}>
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.625rem",
                  letterSpacing: "0.08em",
                  color: card.muted,
                }}
              >
                {card.spec}
              </Typography>
              <Typography sx={{ fontSize: "1.875rem", fontWeight: 400, letterSpacing: "-0.03em", lineHeight: 1 }}>
                {card.metric}
              </Typography>
              <Typography component="h3" sx={{ fontSize: "1.0625rem", fontWeight: 500, pt: 0.5 }}>
                {card.title}
              </Typography>
              <Typography sx={{ fontSize: "0.875rem", color: card.muted, lineHeight: 1.5 }}>
                {card.desc}
              </Typography>
            </Stack>

            <Box
              component={NextLink}
              href="/generator"
              sx={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "space-between",
                pt: 1.5,
                borderTop: `1px solid ${card.fg === "#FFFFFF" ? rw.hairlineDark : "rgba(6,10,20,0.14)"}`,
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: card.fg === "#FFFFFF" ? rw.cyan : card.fg,
                textDecoration: "none",
                "&:hover": { textDecoration: "underline" },
              }}
            >
              <span>{messages.rollway.categoriesCta}</span>
              <ArrowForwardRoundedIcon sx={{ fontSize: 14 }} />
            </Box>
          </Stack>
        ))}
      </Box>
    </FramedSection>
  );
}
