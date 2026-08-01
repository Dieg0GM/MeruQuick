/**
 * Read a browser File as a data: URL (base64 inline).
 *
 * Used in Fase 3 (without Supabase Storage) to ship the
 * image bytes from the client to the server inside the
 * `storagePaths: string[]` JSON body. The server's
 * `loadImage` already handles `data:` URLs.
 *
 * This is a temporary workaround until Fase 4 (Supabase)
 * replaces the transport with a direct upload to Storage
 * (D-023, D-031). At that point this function is removed and
 * the client sends storage object paths, not data URLs.
 */
export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === "string") {
        resolve(result);
      } else {
        reject(new Error("readFileAsDataUrl: unexpected FileReader result type"));
      }
    };
    reader.onerror = () => {
      reject(reader.error ?? new Error("readFileAsDataUrl: FileReader error"));
    };
    reader.readAsDataURL(file);
  });
}
