/**
 * Diagnostic probe: hits the dev server with a single analyze
 * call and prints the exact lifecycle.
 */
process.loadEnvFile(".env.local");

async function main(): Promise<void> {
  const BASE_URL = process.env.VALIDATION_BASE_URL ?? "http://localhost:3100";
  const url = `${BASE_URL}/api/ai/analyze`;
  const fixturePath =
    "C:/MeruQuick/scripts/ai-benchmark/fixtures/images/product-1.jpg";
  const body = {
    storagePaths: [fixturePath],
    formData: { category: "audio", condition: "good" },
    marketplaceProfile: "mercari",
  };

  const ts = (): string => new Date().toISOString().slice(11, 19);
  const log = (msg: string): void => {
    process.stdout.write(`[${ts()}] ${msg}\n`);
  };

  log(`probe: starting`);
  log(`probe: target URL = ${url}`);
  log(`probe: target fixture = ${fixturePath}`);
  log(`probe: timeout = 30s`);

  const controller = new AbortController();
  const timer = setTimeout(() => {
    log(`probe: TIMEOUT fired after 30s — calling controller.abort()`);
    controller.abort();
  }, 30_000);

  const t0 = Date.now();
  log(`probe: calling fetch() (instant t0)`);
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    log(`probe: fetch() resolved after ${Date.now() - t0}ms — status=${res.status}`);
    log(`probe: reading response body...`);
    const text = await res.text();
    log(
      `probe: response body received — ${text.length} chars (after ${Date.now() - t0}ms total)`,
    );
    clearTimeout(timer);
    log(`probe: DONE`);
    process.exit(0);
  } catch (err) {
    clearTimeout(timer);
    const msg = err instanceof Error ? err.message : String(err);
    log(`probe: ERROR after ${Date.now() - t0}ms — ${msg}`);
    process.exit(1);
  }
}

main();
