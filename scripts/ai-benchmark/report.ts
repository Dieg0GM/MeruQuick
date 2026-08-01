/**
 * Generates `docs/benchmarks/ai-cost.md` from the results of
 * `runner.ts`. The Markdown is meant to be human-readable
 * and committed to the repo.
 */
import type { PublicationResult } from "./runner";

export function buildReport(
  results: PublicationResult[],
  generatedAt: string,
): string {
  const lines: string[] = [];
  lines.push("# AI Cost & Latency Benchmark");
  lines.push("");
  lines.push(
    `> Generated ${generatedAt} by \`scripts/ai-benchmark/index.ts\`.`,
  );
  lines.push("");
  lines.push("Scope: 1, 3, 5 and 8 images × each provider/model in the matrix.");
  lines.push("Each row reports one full publication (1 analyze + 1 generate).");
  lines.push("");

  const valid = results.filter((r) => r.bothZodValid);
  const failed = results.filter((r) => !r.bothZodValid);
  const totalCostJpy = valid.reduce((s, r) => s + r.totalCostJpy, 0);
  const totalLatencyMs = valid.reduce((s, r) => s + r.totalLatencyMs, 0);

  lines.push("## Summary");
  lines.push("");
  lines.push(`- Total combinations run: ${results.length}`);
  lines.push(`- Succeeded: ${valid.length}`);
  lines.push(`- Failed: ${failed.length}`);
  lines.push(
    `- Total cost (successful only): ¥${totalCostJpy.toFixed(2)} (≈ $${(totalCostJpy / 155).toFixed(3)} USD)`,
  );
  lines.push(
    `- Total wall-clock latency (sum, successful only): ${(totalLatencyMs / 1000).toFixed(1)} s`,
  );
  lines.push("");

  // Per-provider/model rollup.
  const byModel = new Map<string, PublicationResult[]>();
  for (const r of valid) {
    const key = `${r.provider}/${r.model}`;
    const list = byModel.get(key) ?? [];
    list.push(r);
    byModel.set(key, list);
  }

  lines.push("## Average cost per publication by provider/model");
  lines.push("");
  lines.push(
    "| Provider | Model | Runs | Avg latency (ms) | Avg cost (¥) | Min cost (¥) | Max cost (¥) |",
  );
  lines.push("|---|---|---|---|---|---|---|");
  const sortedKeys = Array.from(byModel.keys()).sort();
  for (const key of sortedKeys) {
    const list = byModel.get(key) ?? [];
    if (list.length === 0) continue;
    const [provider, model] = key.split("/", 2);
    const costs = list.map((r) => r.totalCostJpy);
    const lats = list.map((r) => r.totalLatencyMs);
    const avgCost = costs.reduce((s, c) => s + c, 0) / costs.length;
    const avgLat = lats.reduce((s, l) => s + l, 0) / lats.length;
    const minCost = Math.min(...costs);
    const maxCost = Math.max(...costs);
    lines.push(
      `| ${provider} | \`${model}\` | ${list.length} | ${avgLat.toFixed(0)} | ${avgCost.toFixed(3)} | ${minCost.toFixed(3)} | ${maxCost.toFixed(3)} |`,
    );
  }
  lines.push("");

  // Per-stage detail.
  lines.push("## Per-stage results");
  lines.push("");
  lines.push(
    "| Provider | Model | N | Stage | Latency (ms) | In tokens | Out tokens | Cost (¥) | Zod |",
  );
  lines.push("|---|---|---|---|---|---|---|---|---|");
  for (const r of results) {
    for (const stage of [r.analyze, r.generate]) {
      const zod = stage.zodValid ? "✓" : `✗ (${stage.error?.slice(0, 40) ?? "?"})`;
      lines.push(
        `| ${stage.provider} | \`${stage.model}\` | ${stage.imageCount} | ${stage.stage} | ${stage.latencyMs} | ${stage.inputTokens} | ${stage.outputTokens} | ${stage.costJpy.toFixed(3)} | ${zod} |`,
      );
    }
  }
  lines.push("");

  if (failed.length > 0) {
    lines.push("## Failures");
    lines.push("");
    for (const r of failed) {
      lines.push(
        `- **${r.provider}/${r.model} × ${r.imageCount}imgs**: ${r.analyze.error ?? r.generate.error ?? "unknown"}`,
      );
    }
    lines.push("");
  }

  lines.push("## How to reproduce");
  lines.push("");
  lines.push("```bash");
  lines.push("pnpm benchmark:fixtures   # only the first time");
  lines.push("pnpm benchmark            # full matrix");
  lines.push("```");
  lines.push("");
  lines.push(
    "Matrix is defined in `scripts/ai-benchmark/config.ts`. Edit there to add or remove candidates.",
  );
  lines.push("");
  return lines.join("\n");
}
