/**
 * Run Lighthouse against the dev server for two routes
 * (home, generator) in two form factors (desktop, mobile).
 * Emits a Markdown table summary.
 */
import { spawn, type ChildProcess } from "node:child_process";
import { promises as fs } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);

const PORT = process.env.LIGHTHOUSE_PORT ?? "3200";
const BASE = `http://localhost:${PORT}`;
const CHROME_PATH =
  process.env.CHROME_PATH ??
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const CHROME_PORT = 9222;
const CHROME_USER_DATA = path.join(
  process.env.TEMP ?? "C:\\Users\\diego\\AppData\\Local\\Temp",
  "lighthouse-chrome",
);

interface LighthouseResult {
  url: string;
  formFactor: "desktop" | "mobile";
  performance: number;
  accessibility: number;
  bestPractices: number;
  seo: number;
  metrics: {
    lcpMs: number;
    cls: number;
    tbtMs: number;
    fcpMs: number;
    siMs: number;
  };
  audits: Array<{ id: string; title: string; score: number | null; displayValue?: string }>;
}

type LighthouseAudit = {
  id: string;
  title: string;
  score: number | null;
  displayValue?: string;
  numericValue?: number;
};

type LighthouseLhr = {
  categories: Record<string, { score: number | null }>;
  audits: Record<string, LighthouseAudit>;
};

type LighthouseRunner = (
  url: string,
  opts: Record<string, unknown>,
) => Promise<{ lhr: LighthouseLhr } | null>;

async function runLighthouse(url: string, formFactor: "desktop" | "mobile"): Promise<LighthouseResult> {
  const lighthouseModule = (await import("lighthouse")) as {
    default: LighthouseRunner;
  };
  const lighthouse = lighthouseModule.default;
  const result = await lighthouse(url, {
    output: "json",
    logLevel: "error",
    onlyCategories: [
      "performance",
      "accessibility",
      "best-practices",
      "seo",
    ],
    formFactor,
    screenEmulation:
      formFactor === "mobile"
        ? {
            mobile: true,
            width: 412,
            height: 823,
            deviceScaleFactor: 1.75,
            disabled: false,
          }
        : {
            mobile: false,
            width: 1350,
            height: 940,
            deviceScaleFactor: 1,
            disabled: false,
          },
    throttling:
      formFactor === "mobile"
        ? {
            rttMs: 150,
            throughputKbps: 1638.4,
            cpuSlowdownMultiplier: 4,
            requestLatencyMs: 562.5,
            downloadThroughputKbps: 1474.5600000000002,
            uploadThroughputKbps: 675,
          }
        : {
            rttMs: 40,
            throughputKbps: 10240,
            cpuSlowdownMultiplier: 1,
            requestLatencyMs: 0,
            downloadThroughputKbps: 0,
            uploadThroughputKbps: 0,
          },
    chromePath: CHROME_PATH,
    port: 9222,
  });
  if (!result) throw new Error(`Lighthouse returned null for ${url}`);
  const lhr = result.lhr;
  const c = (id: string): number => Math.round((lhr.categories[id]?.score ?? 0) * 100);
  const m = {
    lcpMs: Number(lhr.audits["largest-contentful-paint"]?.numericValue ?? 0),
    cls: Number(lhr.audits["cumulative-layout-shift"]?.numericValue ?? 0),
    tbtMs: Number(lhr.audits["total-blocking-time"]?.numericValue ?? 0),
    fcpMs: Number(lhr.audits["first-contentful-paint"]?.numericValue ?? 0),
    siMs: Number(lhr.audits["speed-index"]?.numericValue ?? 0),
  };
  return {
    url,
    formFactor,
    performance: c("performance"),
    accessibility: c("accessibility"),
    bestPractices: c("best-practices"),
    seo: c("seo"),
    metrics: m,
    audits: Object.values(lhr.audits)
      .filter((a) => a.score !== null && a.score < 1)
      .map((a) => ({
        id: a.id,
        title: a.title,
        score: a.score,
        displayValue: a.displayValue,
      })),
  };
}

function mdTable(rows: LighthouseResult[]): string {
  const headers = [
    "URL",
    "Form factor",
    "Perf",
    "A11y",
    "BP",
    "SEO",
    "LCP (ms)",
    "CLS",
    "TBT (ms)",
    "FCP (ms)",
  ];
  const lines: string[] = [];
  lines.push(`| ${headers.join(" | ")} |`);
  lines.push(`| ${headers.map(() => "---").join(" | ")} |`);
  for (const r of rows) {
    lines.push(
      `| ${r.url} | ${r.formFactor} | ${r.performance} | ${r.accessibility} | ${r.bestPractices} | ${r.seo} | ${Math.round(r.metrics.lcpMs)} | ${r.metrics.cls.toFixed(3)} | ${Math.round(r.metrics.tbtMs)} | ${Math.round(r.metrics.fcpMs)} |`,
    );
  }
  return lines.join("\n");
}

function mdAuditsTable(rows: LighthouseResult[]): string {
  const lines: string[] = [];
  for (const r of rows) {
    if (r.audits.length === 0) continue;
    lines.push(`### ${r.url} (${r.formFactor})`);
    lines.push("");
    lines.push("| Audit | Score | Display |");
    lines.push("|---|---|---|");
    for (const a of r.audits.slice(0, 30)) {
      const score = a.score === null ? "n/a" : a.score < 0.5 ? "❌" : a.score < 0.9 ? "⚠️" : "✓";
      lines.push(
        `| \`${a.id}\` — ${a.title.replace(/\|/g, "\\|")} | ${score} | ${a.displayValue ?? ""} |`,
      );
    }
    lines.push("");
  }
  return lines.join("\n");
}

async function main(): Promise<void> {
  // Launch Chrome with remote debugging.
  process.stdout.write(`[chrome] launching ${CHROME_PATH} on :${CHROME_PORT}...\n`);
  const chrome: ChildProcess = spawn(
    CHROME_PATH,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-sandbox",
      "--disable-dev-shm-usage",
      `--remote-debugging-port=${CHROME_PORT}`,
      `--user-data-dir=${CHROME_USER_DATA}`,
      "about:blank",
    ],
    { stdio: "ignore", windowsHide: true },
  );
  // Wait for Chrome to be ready
  const chromeDeadline = Date.now() + 30_000;
  let chromeReady = false;
  while (Date.now() < chromeDeadline) {
    try {
      const r = await fetch(`http://127.0.0.1:${CHROME_PORT}/json/version`);
      if (r.ok) {
        chromeReady = true;
        break;
      }
    } catch {
      /* not yet */
    }
    await new Promise((res) => setTimeout(res, 500));
  }
  if (!chromeReady) {
    try {
      chrome.kill();
    } catch {
      /* ignore */
    }
    throw new Error(`Chrome did not start in 30s on :${CHROME_PORT}`);
  }
  process.stdout.write(`[chrome] ready.\n`);

  process.stdout.write(`[lighthouse] starting production server on :${PORT}...\n`);
  // Run the production server (`next start`) for realistic
  // Lighthouse scores. Dev mode (Turbopack) inflates LCP and
  // TBT to unusable levels.
  const child: ChildProcess = spawn("pnpm", ["start"], {
    cwd: ROOT,
    env: { ...process.env, PORT },
    stdio: ["ignore", "pipe", "pipe"],
    shell: true,
    detached: true,
  });
  child.stdout?.on("data", () => {
    /* discard */
  });
  child.stderr?.on("data", () => {
    /* discard */
  });
  // Wait for server
  const deadline = Date.now() + 60_000;
  let ready = false;
  while (Date.now() < deadline) {
    try {
      const r = await fetch(BASE);
      if (r.status > 0) {
        ready = true;
        break;
      }
    } catch {
      /* not yet */
    }
    await new Promise((res) => setTimeout(res, 1500));
  }
  if (!ready) throw new Error("Server did not become ready in 60s");

  const targets: Array<{ url: string; formFactor: "desktop" | "mobile" }> = [
    { url: `${BASE}/`, formFactor: "desktop" },
    { url: `${BASE}/`, formFactor: "mobile" },
    { url: `${BASE}/generator`, formFactor: "desktop" },
    { url: `${BASE}/generator`, formFactor: "mobile" },
  ];
  const results: LighthouseResult[] = [];
  for (const t of targets) {
    process.stdout.write(`[lighthouse] running ${t.url} (${t.formFactor})...\n`);
    try {
      const r = await runLighthouse(t.url, t.formFactor);
      results.push(r);
      process.stdout.write(
        `  → Perf=${r.performance} A11y=${r.accessibility} BP=${r.bestPractices} SEO=${r.seo}\n`,
      );
    } catch (err) {
      process.stderr.write(`  ! ${err instanceof Error ? err.message : String(err)}\n`);
    }
  }

  // Stop the dev server and Chrome.
  try {
    if (process.platform === "win32") {
      const { spawnSync } = await import("node:child_process");
      spawnSync("taskkill", ["/T", "/F", "/PID", String(child.pid)], {
        stdio: "ignore",
        windowsHide: true,
      });
      spawnSync("taskkill", ["/T", "/F", "/PID", String(chrome.pid)], {
        stdio: "ignore",
        windowsHide: true,
      });
    } else {
      process.kill(-(child.pid ?? 0), "SIGTERM");
      process.kill(-(chrome.pid ?? 0), "SIGTERM");
    }
  } catch {
    /* ignore */
  }

  // Write report.
  const reportPath = path.resolve(
    path.dirname(fileURLToPath(import.meta.url)),
    "..",
    "..",
    "docs",
    "LIGHTHOUSE.md",
  );
  const md = [
    "# Lighthouse Audit",
    "",
    `Generated ${new Date().toISOString()} by \`scripts/ai-benchmark/lighthouse.ts\`.`,
    "",
    "Targets:",
    "",
    mdTable(results),
    "",
    "## Failing audits (score < 1.0)",
    "",
    mdAuditsTable(results),
    "",
  ].join("\n");
  await fs.mkdir(path.dirname(reportPath), { recursive: true });
  await fs.writeFile(reportPath, md, "utf8");
  process.stdout.write(`\n[lighthouse] report written to: ${reportPath}\n`);
  process.exit(0);
}

main().catch((err) => {
  process.stderr.write(`Lighthouse failed: ${String(err)}\n`);
  process.exit(1);
});
