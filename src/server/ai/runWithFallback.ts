/**
 * Automatic PRIMARY → FALLBACK wrapper for the AI routes.
 *
 * H3.3 (D-042 continuation): the API routes never want to
 * surface an error to the end user when the fallback can still
 * answer. This module:
 *
 *   1. Calls the primary provider.
 *   2. On any failure (timeout, quota, 429, 5xx, schema
 *      mismatch, auth, model unavailable), it logs the
 *      transition and re-calls the fallback.
 *   3. Returns a combined result with metadata about which
 *      provider actually answered (decision) and the
 *      cumulative usage.
 *
 * The decision is also returned to the route which exposes it
 * via the `x-ai-decision` response header so the client (and
 * the validation harness) can see when a fallback occurred.
 *
 * For testing, `AI_FORCE_PRIMARY_FAIL=1` makes the primary
 * always throw, so the fallback is exercised on every call.
 */
import type { ProviderCallResult } from "./providerCallResult";

export type FallbackReason =
  | "timeout"
  | "rate_limit"
  | "quota"
  | "server_error"
  | "auth_error"
  | "model_unavailable"
  | "schema_mismatch"
  | "forced_test"
  | "primary_ok"
  | "unknown";

export interface FallbackDecision {
  attempted: "primary" | "fallback";
  reason: FallbackReason;
  primaryErrorMessage?: string;
  primary: { provider: string; model: string; latencyMs: number };
  fallback?: {
    provider: string;
    model: string;
    latencyMs: number;
  };
  tokens: {
    primaryIn: number;
    primaryOut: number;
    fallbackIn: number;
    fallbackOut: number;
  };
  costJpy: number;
}

export interface ProviderInfo {
  name: string;
  model: string;
}

export class FallbackExhaustedError extends Error {
  readonly primaryError: unknown;
  readonly fallbackError: unknown;
  readonly decision: FallbackDecision;
  constructor(args: {
    primaryError: unknown;
    fallbackError: unknown;
    decision: FallbackDecision;
  }) {
    const m1 = args.primaryError instanceof Error ? args.primaryError.message : String(args.primaryError);
    const m2 = args.fallbackError instanceof Error ? args.fallbackError.message : String(args.fallbackError);
    super(
      `Both primary (${args.decision.primary.provider}/${args.decision.primary.model}) and ` +
        `fallback (${args.decision.fallback?.provider ?? "?"}/${args.decision.fallback?.model ?? "?"}) ` +
        `failed. primary: ${m1.slice(0, 120)}; fallback: ${m2.slice(0, 120)}`,
    );
    this.name = "FallbackExhaustedError";
    this.primaryError = args.primaryError;
    this.fallbackError = args.fallbackError;
    this.decision = args.decision;
  }
}

const HTTP_PATTERNS: Array<[RegExp, FallbackReason]> = [
  [/timeout/i, "timeout"],
  [/quota/i, "quota"],
  [/(?:^|\s)http\s*429\b/i, "rate_limit"],
  [/(?:^|\s)http\s*402\b/i, "quota"],
  [/(?:^|\s)http\s*5\d\d\b/i, "server_error"],
  [/(?:^|\s)http\s*404\b/i, "model_unavailable"],
  [/(?:^|\s)http\s*401\b/i, "auth_error"],
  [/(?:^|\s)http\s*403\b/i, "auth_error"],
  [/no longer available/i, "model_unavailable"],
  [/not found for api version/i, "model_unavailable"],
  [/no endpoints found/i, "model_unavailable"],
  [/invalid api key|api key not valid|unauthorized/i, "auth_error"],
  [/did not match schema/i, "schema_mismatch"],
];

export function classifyError(err: unknown): FallbackReason {
  if (!(err instanceof Error)) return "unknown";
  for (const [pattern, reason] of HTTP_PATTERNS) {
    if (pattern.test(err.message)) return reason;
  }
  return "unknown";
}

function shouldForceFallback(): boolean {
  return process.env.AI_FORCE_PRIMARY_FAIL === "1";
}

function logTransition(args: {
  stage: string;
  decision: FallbackDecision;
}): void {
  const d = args.decision;
  const line =
    `[ai-fallback] ${args.stage}: attempted=${d.attempted} reason=${d.reason} ` +
    `primary=${d.primary.provider}/${d.primary.model} (${d.primary.latencyMs}ms, ` +
    `${d.tokens.primaryIn}in/${d.tokens.primaryOut}out)` +
    (d.fallback
      ? ` → fallback=${d.fallback.provider}/${d.fallback.model} (${d.fallback.latencyMs}ms, ` +
        `${d.tokens.fallbackIn}in/${d.tokens.fallbackOut}out, ¥${d.costJpy.toFixed(3)})`
      : ` (¥${d.costJpy.toFixed(3)})`);
  process.stdout.write(line + "\n");
}

export interface RunWithFallbackOptions<T> {
  stage: "analyze" | "generate" | "regenerate" | "translate";
  primary: ProviderInfo;
  fallback?: ProviderInfo;
  callPrimary: () => Promise<ProviderCallResult<T>>;
  callFallback: () => Promise<ProviderCallResult<T>>;
}

/**
 * Executes `callPrimary` and, on failure (or when forced by
 * `AI_FORCE_PRIMARY_FAIL=1`), retries with `callFallback`.
 *
 * Returns the successful result and a `FallbackDecision`
 * describing which provider actually answered and why.
 *
 * If both fail, throws `FallbackExhaustedError` so the route
 * can return a structured 502.
 */
export async function runWithFallback<T>(
  options: RunWithFallbackOptions<T>,
): Promise<{ result: ProviderCallResult<T>; decision: FallbackDecision }> {
  const forced = shouldForceFallback();
  const fallback = options.fallback;
  if (!fallback) {
    // No fallback configured: just call primary and let it
    // throw whatever it throws.
    const primaryStart = Date.now();
    const result = await options.callPrimary();
    const decision: FallbackDecision = {
      attempted: "primary",
      reason: "primary_ok",
      primary: {
        provider: options.primary.name,
        model: options.primary.model,
        latencyMs: Date.now() - primaryStart,
      },
      tokens: {
        primaryIn: result.metadata.inputTokens,
        primaryOut: result.metadata.outputTokens,
        fallbackIn: 0,
        fallbackOut: 0,
      },
      costJpy: result.metadata.costJpy,
    };
    return { result, decision };
  }

  const primaryStart = Date.now();
  let primaryError: unknown;
  if (!forced) {
    try {
      const result = await options.callPrimary();
      const decision: FallbackDecision = {
        attempted: "primary",
        reason: "primary_ok",
        primary: {
          provider: options.primary.name,
          model: options.primary.model,
          latencyMs: Date.now() - primaryStart,
        },
        tokens: {
          primaryIn: result.metadata.inputTokens,
          primaryOut: result.metadata.outputTokens,
          fallbackIn: 0,
          fallbackOut: 0,
        },
        costJpy: result.metadata.costJpy,
      };
      return { result, decision };
    } catch (err) {
      primaryError = err;
    }
  }
  const primaryLatencyMs = Date.now() - primaryStart;
  const reason: FallbackReason = forced
    ? "forced_test"
    : classifyError(primaryError);

  // Fall back.
  const fallbackStart = Date.now();
  let fallbackResult: ProviderCallResult<T>;
  try {
    fallbackResult = await options.callFallback();
  } catch (fallbackError) {
    const decision: FallbackDecision = {
      attempted: "fallback",
      reason: classifyError(fallbackError),
      primaryErrorMessage:
        primaryError instanceof Error
          ? primaryError.message
          : primaryError === undefined
            ? "forced (AI_FORCE_PRIMARY_FAIL=1)"
            : String(primaryError),
      primary: {
        provider: options.primary.name,
        model: options.primary.model,
        latencyMs: primaryLatencyMs,
      },
      fallback: {
        provider: fallback.name,
        model: fallback.model,
        latencyMs: Date.now() - fallbackStart,
      },
      tokens: { primaryIn: 0, primaryOut: 0, fallbackIn: 0, fallbackOut: 0 },
      costJpy: 0,
    };
    logTransition({ stage: options.stage, decision });
    throw new FallbackExhaustedError({
      primaryError,
      fallbackError,
      decision,
    });
  }
  const decision: FallbackDecision = {
    attempted: "fallback",
    reason,
    primaryErrorMessage:
      primaryError instanceof Error
        ? primaryError.message
        : primaryError === undefined
          ? "forced (AI_FORCE_PRIMARY_FAIL=1)"
          : String(primaryError),
    primary: {
      provider: options.primary.name,
      model: options.primary.model,
      latencyMs: primaryLatencyMs,
    },
    fallback: {
      provider: fallback.name,
      model: fallback.model,
      latencyMs: Date.now() - fallbackStart,
    },
    tokens: {
      primaryIn: 0,
      primaryOut: 0,
      fallbackIn: fallbackResult.metadata.inputTokens,
      fallbackOut: fallbackResult.metadata.outputTokens,
    },
    costJpy: fallbackResult.metadata.costJpy,
  };
  logTransition({ stage: options.stage, decision });
  return { result: fallbackResult, decision };
}

/**
 * Convenience: runs `runWithFallback` and throws
 * `FallbackExhaustedError` if both providers fail. Use in
 * routes that want to return a structured 502 with full
 * decision metadata.
 */
export async function runWithFallbackOrThrow<T>(
  options: RunWithFallbackOptions<T>,
): Promise<{ result: ProviderCallResult<T>; decision: FallbackDecision }> {
  try {
    return await runWithFallback(options);
  } catch (fallbackErr) {
    if (fallbackErr instanceof FallbackExhaustedError) throw fallbackErr;
    // Defensive wrapper for unexpected errors outside the normal
    // primary/fallback execution path.
    const decision: FallbackDecision = {
      attempted: "fallback",
      reason: classifyError(fallbackErr),
      primaryErrorMessage:
        fallbackErr instanceof Error ? fallbackErr.message : String(fallbackErr),
      primary: { provider: options.primary.name, model: options.primary.model, latencyMs: 0 },
      fallback: options.fallback
        ? { provider: options.fallback.name, model: options.fallback.model, latencyMs: 0 }
        : undefined,
      tokens: { primaryIn: 0, primaryOut: 0, fallbackIn: 0, fallbackOut: 0 },
      costJpy: 0,
    };
    throw new FallbackExhaustedError({
      primaryError: fallbackErr,
      fallbackError: fallbackErr,
      decision,
    });
  }
}
