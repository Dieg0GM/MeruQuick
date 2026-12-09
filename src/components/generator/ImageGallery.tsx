"use client";

import ArrowBackIosNewRoundedIcon from "@mui/icons-material/ArrowBackIosNewRounded";
import ArrowForwardIosRoundedIcon from "@mui/icons-material/ArrowForwardIosRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import {
  Box,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";

import { fontStacks, rw } from "@/styles/theme";
import { useLocale } from "@/lib/i18n";

import type { UploadedImage } from "./ImageUploader";

interface ImageGalleryProps {
  images: UploadedImage[];
  onRemove: (id: string) => void;
  onMove: (id: string, direction: "up" | "down") => void;
}

export function ImageGallery({ images, onRemove, onMove }: ImageGalleryProps) {
  const { messages } = useLocale();

  if (images.length === 0) {
    return (
      <Typography
        color="text.secondary"
        sx={{ fontSize: "1rem", textAlign: "center", py: 2.5 }}
      >
        {messages.generator.noImages}
      </Typography>
    );
  }

  return (
    <Box
      sx={{
        display: "grid",
        gap: { xs: 1.75, sm: 2 },
        gridTemplateColumns: {
          xs: "repeat(2, minmax(0, 1fr))",
          sm: "repeat(3, minmax(0, 1fr))",
          md: "repeat(4, minmax(0, 1fr))",
        },
      }}
    >
      {images.map((img, index) => {
        const isFirst = index === 0;
        const isLast = index === images.length - 1;
        return (
          <Box
            key={img.id}
            sx={{
              position: "relative",
              border: 1,
              borderColor: rw.hairline,
              borderRadius: 0,
              overflow: "hidden",
              bgcolor: rw.canvas,
              boxShadow: "none",
              transition: (theme) =>
                theme.transitions.create(["border-color"], {
                  duration: 150,
                }),
              "&:hover": {
                borderColor: rw.ink,
                "& .gallery-actions": { opacity: 1 },
              },
              "&:focus-within": {
                borderColor: rw.cyanText,
              },
            }}
          >
            <Box
              sx={{
                aspectRatio: "1 / 1",
                backgroundImage: `url(${img.previewUrl})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                position: "relative",
              }}
              aria-label={`${messages.generator.imageAlt} ${index + 1}`}
              role="img"
            >
              <Box
                sx={{
                  position: "absolute",
                  top: 6,
                  left: 6,
                  bgcolor: rw.ink,
                  color: index === 0 ? rw.cyan : "#FFFFFF",
                  fontFamily: fontStacks.mono,
                  fontSize: "0.6875rem",
                  fontWeight: 600,
                  px: 1,
                  py: 0.375,
                  borderRadius: 0,
                  letterSpacing: "0.06em",
                }}
              >
                {`#${index + 1}`}
              </Box>
            </Box>
            <Stack
              direction="row"
              className="gallery-actions"
              sx={{
                position: "absolute",
                bottom: 8,
                right: 8,
                bgcolor: "rgba(6, 10, 20, 0.86)",
                border: "1px solid rgba(255, 255, 255, 0.16)",
                borderRadius: 0,
                opacity: { xs: 1, sm: 0 },
                transition: (theme) =>
                  theme.transitions.create("opacity", { duration: 150 }),
                backdropFilter: "blur(6px)",
              }}
            >
              <Tooltip title={messages.generator.reorder} arrow>
                <IconButton
                  size="small"
                  onClick={() => onMove(img.id, "up")}
                  disabled={isFirst}
                  aria-label="Move up"
                  sx={{ width: 36, height: 36, color: "common.white", "&:hover": { color: "common.white", bgcolor: "rgba(255,255,255,0.12)" } }}
                >
                  <ArrowBackIosNewRoundedIcon sx={{ fontSize: 17 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title={messages.generator.reorder} arrow>
                <IconButton
                  size="small"
                  onClick={() => onMove(img.id, "down")}
                  disabled={isLast}
                  aria-label="Move down"
                  sx={{ width: 36, height: 36, color: "common.white", "&:hover": { color: "common.white", bgcolor: "rgba(255,255,255,0.12)" } }}
                >
                  <ArrowForwardIosRoundedIcon sx={{ fontSize: 17 }} />
                </IconButton>
              </Tooltip>
              <Tooltip title={messages.generator.remove} arrow>
                <IconButton
                  size="small"
                  onClick={() => onRemove(img.id)}
                  aria-label="Remove"
                  sx={{ width: 36, height: 36, color: "common.white", "&:hover": { color: "common.white", bgcolor: "rgba(239,68,68,0.5)" } }}
                >
                  <DeleteOutlineRoundedIcon sx={{ fontSize: 20 }} />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>
        );
      })}
    </Box>
  );
}
