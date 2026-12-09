/**
 * Real fallback validation harness.
 *
 * Phase A: run the 10 main tests with the normal env.
 * Phase B: restart the dev server with `AI_FORCE_PRIMARY_FAIL=1`
 *          so the primary (Gemini) is forced to throw on every
 *          call. Run 2-3 tests and verify the response comes
 *          from the fallback (Gemma 4) via the `x-ai-decision`
 *          header.
 * Phase C: tear everything down.
 *
 * The fallback test is REAL: it hits the actual route, the
 * actual server, and the actual AI providers. It is not a
 * unit test.
 */
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);

function getPort(): string {
  return process.env.VALIDATION_PORT ?? "3100";
}

function getBaseUrl(): string {
  return `http://localhost:${getPort()}`;
}

const child: ChildProcess = spawn("pnpm", ["dev"], {
  cwd: ROOT,
  env: { ...process.env, PORT: getPort() },
  stdio: ["ignore", "pipe", "pipe"],
  shell: true,
  detached: true,
});

child.stdout?.on("data", (b: Buffer) => {
  process.stdout.write(`[dev:out] ${b.toString()}`);
});
child.stderr?.on("data", (b: Buffer) => {
  process.stderr.write(`[dev:err] ${b.toString()}`);
});

async function waitForReady(): Promise<void> {
  const deadline = Date.now() + 90_000;
  let attempt = 0;
  while (Date.now() < deadline) {
    attempt++;
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5_000);
      const r = await fetch(`${getBaseUrl()}/api/ai/analyze`, {
        method: "POST",
        body: "{}",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
      });
      clearTimeout(timer);
      if (r.status > 0) {
        process.stdout.write(`[harness] dev server responded (HTTP ${r.status}) on attempt ${attempt}\n`);
        return;
      }
    } catch {
      // not ready
    }
    await new Promise((res) => setTimeout(res, 1500));
  }
  throw new Error(`Server did not become ready in 90s on ${getBaseUrl()}`);
}

async function runValidation(extraEnv: Record<string, string> = {}): Promise<void> {
  const v = spawn(
    "pnpm",
    ["exec", "tsx", "scripts/ai-benchmark/validate-phase3.ts"],
    {
      cwd: ROOT,
      env: { ...process.env, ...extraEnv, VALIDATION_BASE_URL: getBaseUrl() },
      stdio: "inherit",
      shell: true,
    },
  );
  const code: number = await new Promise((res) => {
    v.on("exit", (c) => res(c ?? 0));
  });
  if (code !== 0) {
    throw new Error(`Validation exited with code ${code}`);
  }
}

function killDev(): void {
  if (!child.pid) return;
  if (process.platform === "win32") {
    spawnSync("taskkill", ["/T", "/F", "/PID", String(child.pid)], {
      stdio: "ignore",
      windowsHide: true,
    });
  } else {
    try {
      process.kill(-child.pid, "SIGTERM");
    } catch {
      // ignore
    }
  }
}

async function main(): Promise<void> {
  process.stdout.write(`[harness] phase A: starting dev server on port ${getPort()} (normal env)\n`);
  await waitForReady();
  process.stdout.write(`[harness] phase A: running main 10 tests.\n`);
  await runValidation();
  process.stdout.write(`[harness] phase A: done. Restarting with AI_FORCE_PRIMARY_FAIL=1.\n`);
  killDev();
  // Give the OS a moment to release the port.
  await new Promise((res) => setTimeout(res, 2_000));
  process.env.AI_FORCE_PRIMARY_FAIL = "1";
  // Replace the env on the running child: we need a new spawn
  // because env is set at start.
  const newChild: ChildProcess = spawn("pnpm", ["dev"], {
    cwd: ROOT,
    env: { ...process.env, PORT: getPort(), AI_FORCE_PRIMARY_FAIL: "1" },
    stdio: ["ignore", "pipe", "pipe"],
    shell: true,
    detached: true,
  });
  newChild.stdout?.on("data", (b: Buffer) => {
    process.stdout.write(`[dev-fallback:out] ${b.toString()}`);
  });
  newChild.stderr?.on("data", (b: Buffer) => {
    process.stderr.write(`[dev-fallback:err] ${b.toString()}`);
  });
  // Override global child for cleanup.
  Object.assign(child, { pid: newChild.pid });
  await waitForReady();
  process.stdout.write(`[harness] phase B: dev server up with AI_FORCE_PRIMARY_FAIL=1. Running fallback test.\n`);
  await runValidation({ AI_FORCE_PRIMARY_FAIL: "1" });
  process.stdout.write(`[harness] phase B: fallback test done.\n`);
  killDev();
  setTimeout(() => process.exit(0), 1_000).unref();
}

main().catch((err) => {
  process.stderr.write(`Validation harness failed: ${String(err)}\n`);
  if (err instanceof Error && err.stack) {
    process.stderr.write(`${err.stack}\n`);
  }
  killDev();
  setTimeout(() => process.exit(1), 1_000).unref();
});
