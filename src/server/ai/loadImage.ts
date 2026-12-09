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

export async function loadImageAsBase64(path: string): Promise<LoadedImage> {
  if (path.startsWith("data:")) {
    const comma = path.indexOf(",");
    if (comma === -1) {
      throw new Error(`loadImageAsBase64: malformed data URL`);
    }
    const header = path.slice(5, comma);
    const data = path.slice(comma + 1);
    const mimeMatch = header.match(/^([^;]+)/);
    const mimeType = mimeMatch?.[1] ?? "image/jpeg";
    return { mimeType, base64: data, bytes: approxBytesFromBase64(data) };
  }
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("blob:")
  ) {
    const response = await fetch(path);
    if (!response.ok) {
      throw new Error(
        `loadImageAsBase64: fetch failed (${response.status}) for ${path}`,
      );
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    const mimeType =
      response.headers.get("content-type")?.split(";")[0]?.trim() ??
      "image/jpeg";
    return {
      mimeType,
      base64: buffer.toString("base64"),
      bytes: buffer.byteLength,
    };
  }
  // Local file path (benchmark fixtures).
  const fs = await import("node:fs/promises");
  const path_ = await import("node:path");
  const resolved = path_.resolve(path);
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
