export const ACCEPTED_IMAGE_MIME_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
] as const;

export type AcceptedImageMimeType =
  (typeof ACCEPTED_IMAGE_MIME_TYPES)[number];

export const DEFAULT_MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
export const DEFAULT_MAX_IMAGES_PER_BATCH = 8;

export interface ImageValidationError {
  code:
    | "unsupported_type"
    | "too_large"
    | "too_many"
    | "empty_file";
  message: string;
  fileName: string;
}

export interface ImageValidationOptions {
  maxBytes?: number;
  maxCount?: number;
  currentCount?: number;
  acceptedTypes?: readonly string[];
}

/**
 * Validates a single file. Returns `null` when valid, an
 * `ImageValidationError` describing the failure otherwise.
 */
export function validateImageFile(
  file: File,
  options: Pick<ImageValidationOptions, "maxBytes" | "acceptedTypes"> = {},
): ImageValidationError | null {
  const maxBytes = options.maxBytes ?? DEFAULT_MAX_IMAGE_BYTES;
  const accepted =
    options.acceptedTypes ?? (ACCEPTED_IMAGE_MIME_TYPES as readonly string[]);

  if (file.size === 0) {
    return {
      code: "empty_file",
      message: "File is empty",
      fileName: file.name,
    };
  }

  if (file.size > maxBytes) {
    return {
      code: "too_large",
      message: `File exceeds ${formatBytes(maxBytes)}`,
      fileName: file.name,
    };
  }

  if (!accepted.includes(file.type)) {
    return {
      code: "unsupported_type",
      message: `Unsupported type: ${file.type || "unknown"}`,
      fileName: file.name,
    };
  }

  return null;
}

/**
 * Validates a batch of files. Returns the list of errors; the
 * caller decides whether to reject all, accept valid ones, or
 * surface errors individually.
 */
export function validateImageBatch(
  files: readonly File[],
  options: ImageValidationOptions = {},
): ImageValidationError[] {
  const maxCount = options.maxCount ?? DEFAULT_MAX_IMAGES_PER_BATCH;
  const current = options.currentCount ?? 0;
  const available = Math.max(0, maxCount - current);
  const errors: ImageValidationError[] = [];

  if (files.length > available) {
    errors.push({
      code: "too_many",
      message: `Only ${available} more image(s) allowed (max ${maxCount})`,
      fileName: `${files.length} files selected`,
    });
    // We still validate individual files so the user can see all
    // problems at once.
  }

  const individual = files.slice(0, available);
  for (const file of individual) {
    const err = validateImageFile(file, options);
    if (err) errors.push(err);
  }

  return errors;
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
