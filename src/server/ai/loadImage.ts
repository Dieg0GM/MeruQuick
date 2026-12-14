/**
 * Loads an image from a local path, http(s) URL, blob URL or
 * data URL and returns it as a base64 payload + mime type.
 *
 * Used by:
 *  - The benchmark (local file paths in `scripts/ai-benchmark/
 *    fixtures/images/`).
 *  - The provider stub in development (blob URLs from the
 *    client).
 *  - In Phase 4, the production code path will pass signed
 *    URLs from Supabase Storage; `fetch` handles that case
 *    without changes.
 *
 * D-031: the byte payload is small because the client already
 * compressed to WebP/JPEG at `IMAGE_TARGET_WIDTH` (1600 px
 * by default). For the benchmark we feed similarly small
 * JPEGs.
 */

export interface LoadedImage {
  mimeType: string;
  base64: string;
  bytes: number;
}

import { validatePublicHttpUrl } from "@/lib/scraper/parseProductHtml";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const IMAGE_FETCH_TIMEOUT_MS = 10_000;

export async function loadImageAsBase64(path: string): Promise<LoadedImage> {
  if (path.startsWith("data:")) {
    const comma = path.indexOf(",");
    if (comma === -1) {
      throw new Error(`loadImageAsBase64: malformed data URL`);
    }
    const header = path.slice(5, comma);
    const data = path.slice(comma + 1);
    const mimeMatch = header.match(/^([^;]+)/);
    const mimeType = mimeMatch?.[1]?.toLowerCase() ?? "image/jpeg";
    if (!mimeType.startsWith("image/")) {
      throw new Error(`loadImageAsBase64: unsupported data URL mime type`);
    }
    const bytes = approxBytesFromBase64(data);
    if (bytes > MAX_IMAGE_BYTES) {
      throw new Error(`loadImageAsBase64: image exceeds size limit`);
    }
    return { mimeType, base64: data, bytes };
  }
  if (path.startsWith("http://") || path.startsWith("https://")) {
    const check = validatePublicHttpUrl(path);
    if (!check.ok) {
      throw new Error(`loadImageAsBase64: blocked image URL (${check.reason})`);
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), IMAGE_FETCH_TIMEOUT_MS);
    let response: Response;
    try {
      response = await fetch(check.url.toString(), {
        redirect: "error",
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timer);
    }
    if (!response.ok) {
      throw new Error(
        `loadImageAsBase64: fetch failed (${response.status})`,
      );
    }
    const mimeType =
      response.headers.get("content-type")?.split(";")[0]?.trim().toLowerCase() ??
      "image/jpeg";
    if (!mimeType.startsWith("image/")) {
      throw new Error(`loadImageAsBase64: remote URL did not return an image`);
    }
    const arrayBuffer = await response.arrayBuffer();
    if (arrayBuffer.byteLength > MAX_IMAGE_BYTES) {
      throw new Error(`loadImageAsBase64: remote image exceeds size limit`);
    }
    const buffer = Buffer.from(arrayBuffer);
    return {
      mimeType,
      base64: buffer.toString("base64"),
      bytes: buffer.byteLength,
    };
  }
  // Local file paths are restricted to non-production benchmark fixtures inside the repo.
  if (process.env.NODE_ENV === "production") {
    throw new Error(`loadImageAsBase64: local file paths are not allowed in production`);
  }
  const fs = await import("node:fs/promises");
  const path_ = await import("node:path");
  const fixturesRoot = path_.resolve(process.cwd(), "scripts/ai-benchmark/fixtures");
  const resolved = path_.resolve(path);
  if (!resolved.startsWith(fixturesRoot + path_.sep)) {
    throw new Error(`loadImageAsBase64: local file path outside benchmark fixtures is not allowed`);
  }
  const buffer = await fs.readFile(resolved);
  const ext = resolved.toLowerCase().split(".").pop() ?? "jpg";
  const mimeType =
    ext === "png"
      ? "image/png"
      : ext === "webp"
        ? "image/webp"
        : ext === "heic" || ext === "heif"
          ? "image/heic"
          : "image/jpeg";
  return {
    mimeType,
    base64: buffer.toString("base64"),
    bytes: buffer.byteLength,
  };
}

function approxBytesFromBase64(b64: string): number {
  // Each base64 char encodes 6 bits, padded to a multiple of 4.
  return Math.floor((b64.length * 3) / 4);
}
