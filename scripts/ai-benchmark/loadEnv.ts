/**
 * Loads `.env.local` into `process.env` and returns a
 * sanitised view of the variables the benchmark needs. Used
 * by the benchmark CLI; the rest of the app reads env through
 * Next.js's loader.
 *
 * `loadEnvFile` is a built-in Node 20.6+ helper. The
 * benchmark script targets Node ≥20, which is also what
 * Next.js 16 requires.
 */
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const ENV_FILES = [".env.local", ".env"];

export function loadBenchmarkEnv(): void {
  for (const file of ENV_FILES) {
    const path = resolve(process.cwd(), file);
    if (existsSync(path)) {
      // Node 20.6+: loadEnvFile is sync-ish but reads async.
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (process as any).loadEnvFile?.(path);
    }
  }
}
