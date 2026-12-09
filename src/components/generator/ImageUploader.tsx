"use client";

import AddPhotoAlternateRoundedIcon from "@mui/icons-material/AddPhotoAlternateRounded";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import {
  Alert,
  Box,
  Button,
  Stack,
  Typography,
} from "@mui/material";
import { useRef, useState } from "react";

import { fontStacks, rw } from "@/styles/theme";
import { useLocale } from "@/lib/i18n";
import { compressImages, DEFAULT_COMPRESS_OPTIONS } from "@/lib/images/clientCompress";
import {
  DEFAULT_MAX_IMAGES_PER_BATCH,
  validateImageBatch,
  type ImageValidationError,
} from "@/lib/images/validate";

export interface UploadedImage {
  id: string;
  file: File;
  previewUrl: string;
  width?: number;
  height?: number;
  bytes: number;
}

interface ImageUploaderProps {
  images: UploadedImage[];
  maxImages?: number;
  onAdd: (images: UploadedImage[]) => void;
  disabled?: boolean;
}

let counter = 0;
function nextId(): string {
  counter += 1;
  return `img-${Date.now().toString(36)}-${counter}`;
}

export function ImageUploader({
  images,
  maxImages = DEFAULT_MAX_IMAGES_PER_BATCH,
  onAdd,
  disabled,
}: ImageUploaderProps) {
  const { messages } = useLocale();
  const inputRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<ImageValidationError[]>([]);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  const remaining = maxImages - images.length;
  const canAdd = !disabled && !busy && remaining > 0;

  const handleFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setBusy(true);
    setErrors([]);
    const files = Array.from(fileList);
    const validationErrors = validateImageBatch(files, {
      currentCount: images.length,
      maxCount: maxImages,
    });
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      setBusy(false);
      return;
    }
    try {
      const compressed = await compressImages(files, {
        maxWidthOrHeight: DEFAULT_COMPRESS_OPTIONS.maxWidthOrHeight,
        initialQuality: DEFAULT_COMPRESS_OPTIONS.initialQuality,
        fileType: DEFAULT_COMPRESS_OPTIONS.fileType,
      });
      const uploaded: UploadedImage[] = compressed.map((file) => ({
        id: nextId(),
        file,
        previewUrl: URL.createObjectURL(file),
        bytes: file.size,
      }));
      onAdd(uploaded);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Compression failed";
      setErrors([
        {
          code: "unsupported_type",
          message,
          fileName: files.map((f) => f.name).join(", "),
        },
      ]);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  return (
    <Stack spacing={2}>
      <Box
        role="button"
        tabIndex={canAdd ? 0 : -1}
        aria-label={messages.generator.uploadButton}
        onClick={() => canAdd && inputRef.current?.click()}
        onKeyDown={(e) => {
          if (!canAdd) return;
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          if (!canAdd) return;
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          if (!canAdd) return;
          handleFiles(e.dataTransfer.files);
        }}
        sx={{
          position: "relative",
          border: 1,
          borderStyle: "dashed",
          borderColor: dragOver ? rw.cyan : rw.hairlineStrong,
          borderRadius: 0,
          bgcolor: dragOver ? "#ECFBFF" : rw.canvas,
          transition: (theme) =>
            theme.transitions.create(["background-color", "border-color"], {
              duration: 150,
            }),
          cursor: canAdd ? "pointer" : "not-allowed",
          opacity: canAdd ? 1 : 0.6,
          minHeight: { xs: 280, sm: 320 },
          px: { xs: 2.5, sm: 4 },
          py: { xs: 5, sm: 6.5 },
          textAlign: "center",
          "&:hover": canAdd
            ? {
                borderColor: rw.ink,
                bgcolor: "#ECFBFF",
              }
            : undefined,
          "&:focus-visible": {
            outline: `2px solid ${rw.cyan}`,
            outlineOffset: 2,
          },
        }}
      >
        <Stack
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "center" }}
        >
          <Box
            aria-hidden
            sx={{
              width: { xs: 52, sm: 60 },
              height: { xs: 52, sm: 60 },
              borderRadius: 0,
              bgcolor: "#ECFBFF",
              color: rw.cyanText,
              border: "1px solid #B5EEFC",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CloudUploadOutlinedIcon sx={{ fontSize: { xs: 28, sm: 32 } }} />
          </Box>
          <Stack spacing={0.5} sx={{ alignItems: "center" }}>
            <Typography
              variant="body1"
              sx={{ fontSize: { xs: "1.125rem", sm: "1.25rem" }, lineHeight: 1.3, fontWeight: 500, color: rw.text }}
            >
              {messages.generator.uploadHint}
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: { xs: "0.9375rem", sm: "1rem" }, lineHeight: 1.55 }}>
              {messages.generator.uploadDragDrop}
            </Typography>
          </Stack>
          <Button
            component="span"
            variant="contained"
            color="primary"
            startIcon={<AddPhotoAlternateRoundedIcon />}
            disabled={!canAdd}
            sx={{ minHeight: 46, px: 3, mt: 0.5, borderRadius: 0, fontFamily: fontStacks.mono, fontSize: "0.75rem" }}
          >
            {messages.generator.uploadCta}
          </Button>
          <Typography
            color="text.secondary"
            sx={{ mt: 0.5, fontSize: "0.875rem", lineHeight: 1.5 }}
          >
            {messages.generator.maxImagesHint}
          </Typography>
        </Stack>
      </Box>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onClick={(e) => e.stopPropagation()}
        onChange={(e) => handleFiles(e.target.files)}
        style={{ display: "none" }}
      />

      {busy ? (
        <Typography sx={{ color: "text.secondary", fontSize: "1rem" }}>
          {messages.common.loading}
        </Typography>
      ) : null}

      {errors.length > 0 ? (
        <Stack spacing={1}>
          {errors.map((err, idx) => (
            <Alert key={`${err.code}-${idx}`} severity="error">
              {labelForError(err.code, messages)} ({err.fileName})
            </Alert>
          ))}
        </Stack>
      ) : null}
    </Stack>
  );
}

function labelForError(
  code: ImageValidationError["code"],
  messages: ReturnType<typeof useLocale>["messages"],
): string {
  switch (code) {
    case "unsupported_type":
      return messages.generator.uploadErrorType;
    case "too_large":
      return messages.generator.uploadErrorSize;
    case "empty_file":
      return messages.generator.uploadErrorEmpty;
    case "too_many":
      return messages.generator.uploadErrorCount;
  }
}
