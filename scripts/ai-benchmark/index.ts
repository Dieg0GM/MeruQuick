/**
 * CLI entry for the H3.1 benchmark.
 *
 * Usage:
 *   pnpm benchmark                 # full matrix
 *   pnpm benchmark -- --dry-run    # print plan, no API calls
 *   pnpm benchmark -- --output path/to/file.md
 *
 * Loads `.env.local` and `.env` automatically (loadEnv.ts).
 * Writes Markdown to `docs/benchmarks/ai-cost.md` by default.
 */
import path from "node:path";
import { fileURLToPath } from "node:url";

import { DEFAULT_CONFIG } from "./config";
import { loadBenchmarkEnv } from "./loadEnv";
import { buildReport } from "./report";
import { runMatrix } from "./runner";

interface CliArgs {
  dryRun: boolean;
  output: string;
}

function parseArgs(argv: string[]): CliArgs {
  const out: CliArgs = {
    dryRun: false,
    output: path.resolve(
      path.dirname(fileURLToPath(import.meta.url)),
      "..",
      "..",
      "docs",
      "benchmarks",
      "ai-cost.md",
    ),
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--dry-run") out.dryRun = true;
    else if (a === "--output") {
      const next = argv[i + 1];
      if (next) {
        out.output = path.resolve(next);
        i++;
      }
    }
  }
  return out;
}

function printPlan(): void {
  const total =
    Object.values(DEFAULT_CONFIG.providers).reduce(
      (s, ms) => s + ms.length,
      0,
    ) * DEFAULT_CONFIG.imageCounts.length;
  process.stdout.write("Benchmark plan:\n");
  for (const [name, models] of Object.entries(DEFAULT_CONFIG.providers)) {
    process.stdout.write(`  ${name}: ${models.join(", ")}\n`);
  }
  process.stdout.write(
    `Image counts: ${DEFAULT_CONFIG.imageCounts.join(", ")}\n`,
  );
  process.stdout.write(
    `Profile: ${DEFAULT_CONFIG.marketplaceProfile}, style: ${DEFAULT_CONFIG.style}\n`,
  );
  process.stdout.write(`Total (provider × model × N) combinations: ${total}\n`);
  process.stdout.write(
    `Total API calls (× 2 stages): ${total * 2}\n`,
  );
}

async function main(): Promise<void> {
  loadBenchmarkEnv();
  const args = parseArgs(process.argv.slice(2));

  if (args.dryRun) {
    printPlan();
    return;
  }

  if (!process.env.GEMINI_API_KEY && !process.env.OPENROUTER_API_KEY) {
    process.stderr.write(
      "Error: neither GEMINI_API_KEY nor OPENROUTER_API_KEY is set in .env.local.\n",
    );
    process.exit(2);
  }

  process.stdout.write("Running benchmark. This will hit real APIs and incur cost.\n");
  const startedAt = new Date();
  const results = await runMatrix(DEFAULT_CONFIG, (msg) =>
    process.stdout.write(`  ${msg}\n`),
  );
  const endedAt = new Date();

  const report = buildReport(results, startedAt.toISOString());
  const fs = await import("node:fs/promises");
  await fs.mkdir(path.dirname(args.output), { recursive: true });
  await fs.writeFile(args.output, report, "utf8");

  const ok = results.filter((r) => r.bothZodValid).length;
  const ko = results.length - ok;
  const totalCost = results
    .filter((r) => r.bothZodValid)
    .reduce((s, r) => s + r.totalCostJpy, 0);
  process.stdout.write(`\nDone in ${((+endedAt - +startedAt) / 1000).toFixed(1)}s.\n`);
  process.stdout.write(
    `Successful: ${ok}/${results.length}. Failed: ${ko}. Total cost: ¥${totalCost.toFixed(2)}.\n`,
  );
  process.stdout.write(`Report written to: ${args.output}\n`);
}

main().catch((err) => {
  process.stderr.write(`Benchmark failed: ${String(err)}\n`);
  if (err instanceof Error && err.stack) {
    process.stderr.write(`${err.stack}\n`);
  }
  process.exit(1);
});
