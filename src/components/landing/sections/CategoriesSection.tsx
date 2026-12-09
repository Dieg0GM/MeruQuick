"use client";

import { Box, Stack, Typography } from "@mui/material";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";

import { Section } from "@/components/common/Section";
import { useLocale } from "@/lib/i18n";

const CATEGORIES: Array<{
  image: string;
  alt: string;
  titleKey:
    | "categoryTech"
    | "categoryFashion"
    | "categoryWearable"
    | "categoryLifestyle"
    | "categoryBooks"
    | "categoryCollectibles";
  descKey:
    | "categoryTechDesc"
    | "categoryFashionDesc"
    | "categoryWearableDesc"
    | "categoryLifestyleDesc"
    | "categoryBooksDesc"
    | "categoryCollectiblesDesc";
}> = [
  { image: "/products/iphone.webp", alt: "Tech", titleKey: "categoryTech", descKey: "categoryTechDesc" },
  { image: "/products/sneakers.webp", alt: "Fashion", titleKey: "categoryFashion", descKey: "categoryFashionDesc" },
  { image: "/products/watch.webp", alt: "Wearable", titleKey: "categoryWearable", descKey: "categoryWearableDesc" },
  { image: "/products/shirt.webp", alt: "Apparel", titleKey: "categoryFashion", descKey: "categoryFashionDesc" },
  { image: "/products/manga.webp", alt: "Books", titleKey: "categoryBooks", descKey: "categoryBooksDesc" },
  { image: "/products/switch.webp", alt: "Gaming", titleKey: "categoryTech", descKey: "categoryTechDesc" },
];

/**
 * 6 supported categories. The same content as the H3.4 grid,
 * kept here so the landing's section tree is self-contained.
 */
export function CategoriesSection() {
  const { messages } = useLocale();
  const reduce = useReducedMotion();
  return (
    <Section
      eyebrow={messages.home.categoriesEyebrow}
      title={messages.home.categoriesTitle}
      description={messages.home.categoriesDescription}
      density="spacious"
    >
      <Box
        sx={{
          display: "grid",
          gap: { xs: 2, sm: 3 },
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
          },
        }}
      >
        {CATEGORIES.map((c, i) => (
          <motion.div
            key={`${c.titleKey}-${i}`}
            initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-5%" }}
            transition={{ duration: 0.4, delay: i * 0.04 }}
          >
            <CategoryCard
              image={c.image}
              alt={c.alt}
              title={
                (messages.home as Record<string, string>)[c.titleKey] ?? ""
              }
              description={
                (messages.home as Record<string, string>)[c.descKey] ?? ""
              }
            />
          </motion.div>
        ))}
      </Box>
    </Section>
  );
}

interface CategoryCardProps {
  image: string;
  alt: string;
  title: string;
  description: string;
}

function CategoryCard({ image, alt, title, description }: CategoryCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      style={{ height: "100%" }}
    >
      <Stack
        spacing={1.5}
        sx={{
          p: 2,
          borderRadius: 3,
          border: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
          height: "100%",
          transition: "border-color 200ms, box-shadow 200ms",
          "&:hover": {
            borderColor: "primary.main",
            boxShadow: "0 12px 24px -12px rgba(79, 70, 229, 0.18)",
          },
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: "1 / 1",
            borderRadius: 2,
            overflow: "hidden",
            background: "background.paper",
          }}
        >
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 900px) 30vw, (min-width: 600px) 45vw, 90vw"
            style={{ objectFit: "cover" }}
          />
        </Box>
        <Typography variant="h3" sx={{ fontSize: "1.125rem", fontWeight: 600 }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      </Stack>
    </motion.div>
  );
}
