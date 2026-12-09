/**
 * Phase 3 E2E validation harness.
 *
 * Spawns `pnpm dev` in a child process, waits for the server
 * to be ready, runs the validation tests against the real HTTP
 * routes, and tears the server down.
 */
import { spawn, spawnSync, type ChildProcess } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
  "..",
);

const PORT = process.env.VALIDATION_PORT ?? "3000";
const BASE_URL = `http://localhost:${PORT}`;

const env = { ...process.env, PORT };

const child: ChildProcess = spawn("pnpm", ["dev"], {
  cwd: ROOT,
  env,
  stdio: ["ignore", "pipe", "pipe"],
  shell: true,
  detached: true, // new process group on Unix; on Windows
                  // this lets taskkill /T walk the tree.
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
      // Hit the route. A 4xx response means the server is up
      // (Turbopack has compiled the route). The 90s timeout
      // here protects against the server never starting.
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 5_000);
      const r = await fetch(`${BASE_URL}/api/ai/analyze`, {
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
  throw new Error(`Server did not become ready in 90s on ${BASE_URL}`);
}

async function runValidation(): Promise<void> {
  const v = spawn(
    "pnpm",
    ["exec", "tsx", "scripts/ai-benchmark/validate-phase3.ts"],
    {
      cwd: ROOT,
      env: { ...process.env, VALIDATION_BASE_URL: BASE_URL },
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

async function main(): Promise<void> {
  let cleaned = false;
  const cleanup = (): void => {
    if (cleaned) return;
    cleaned = true;
    process.stdout.write(`[harness] cleanup: killing dev server tree (pid ${child.pid})...\n`);
    if (child.pid) {
      // On Windows, process.kill(-pid, "SIGTERM") is unreliable.
      // Use taskkill /T /F to terminate the entire process tree.
      if (process.platform === "win32") {
        try {
          spawnSync("taskkill", ["/T", "/F", "/PID", String(child.pid)], {
            stdio: "ignore",
            windowsHide: true,
          });
          process.stdout.write(`[harness] cleanup: taskkill issued.\n`);
        } catch {
          // ignore
        }
      } else {
        try {
          process.kill(-child.pid, "SIGTERM");
        } catch {
          try {
            if (child.pid) process.kill(child.pid, "SIGTERM");
          } catch {
            // ignore
          }
        }
      }
    }
  };
  process.on("SIGINT", () => {
    cleanup();
    process.exit(130);
  });
  process.on("SIGTERM", () => {
    cleanup();
    process.exit(143);
  });

  try {
    process.stdout.write(`[harness] phase 1/3: starting dev server on port ${PORT}...\n`);
    await waitForReady();
    process.stdout.write(`[harness] phase 2/3: dev server ready. Running validation.\n`);
    await runValidation();
    process.stdout.write(`[harness] phase 3/3: validation complete. Cleaning up.\n`);
  } finally {
    cleanup();
    // Force exit: children (next-server, turbopack workers) may
    // keep stdio handles open and prevent the event loop from
    // draining. On Windows, taskkill above is async, so we
    // give the OS a brief moment and then exit explicitly.
    setTimeout(() => {
      process.stdout.write(`[harness] DONE — exiting.\n`);
      process.exit(0);
    }, 1500).unref();
  }
}

main().catch((err) => {
  process.stderr.write(`Validation harness failed: ${String(err)}\n`);
  if (err instanceof Error && err.stack) {
    process.stderr.write(`${err.stack}\n`);
  }
  process.exit(1);
});
