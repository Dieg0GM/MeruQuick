import imageCompression from "browser-image-compression";

export interface CompressOptions {
  /** Target max width or height in pixels. Default 1600. */
  maxWidthOrHeight?: number;
  /** JPEG/WebP quality 0-100. Default 80. */
  initialQuality?: number;
  /** Output mime type. Default image/webp. */
  fileType?: string;
  /** Hard size cap in bytes. The compressor uses this as a guide. */
  maxSizeMB?: number;
}

export const DEFAULT_COMPRESS_OPTIONS: Required<CompressOptions> = {
  maxWidthOrHeight: 1600,
  initialQuality: 80,
  fileType: "image/webp",
  maxSizeMB: 1,
};

/**
 * Compresses a single image in the browser. Returns a `File` with
 * the requested output type and target dimensions.
 *
 * `browser-image-compression` is async because it uses
 * `createImageBitmap` + canvas. The output is a regular `File`
 * that can be uploaded directly to Storage.
 */
export async function compressImage(
  file: File,
  options: CompressOptions = {},
): Promise<File> {
  const merged = { ...DEFAULT_COMPRESS_OPTIONS, ...options };
  const compressed = await imageCompression(file, {
    maxWidthOrHeight: merged.maxWidthOrHeight,
    initialQuality: merged.initialQuality / 100,
    fileType: merged.fileType,
    maxSizeMB: merged.maxSizeMB,
    useWebWorker: true,
  });
  // The library returns a File with the right mime; the name may
  // include the original extension. Replace it to match the type.
  const baseName = file.name.replace(/\.[^.]+$/, "");
  return new File(
    [compressed],
    `${baseName}.${extensionFor(merged.fileType)}`,
    { type: merged.fileType, lastModified: Date.now() },
  );
}

export async function compressImages(
  files: readonly File[],
  options: CompressOptions = {},
): Promise<File[]> {
  const results: File[] = [];
  for (const file of files) {
    results.push(await compressImage(file, options));
  }
  return results;
}

function extensionFor(mime: string): string {
  switch (mime) {
    case "image/jpeg":
      return "jpg";
    case "image/png":
      return "png";
    case "image/webp":
      return "webp";
    case "image/heic":
    case "image/heif":
      return "heic";
    default:
      return "bin";
  }
}
