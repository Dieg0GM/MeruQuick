import type { z } from "zod";

/**
 * Parse and validate a raw AI response against a Zod schema.
 *
 * Why this exists:
 *  - D-004: AI output is never trusted. The provider returns
 *    whatever the model wrote, including malformed JSON,
 *    missing fields, and hallucinated keys. This module
 *    enforces the contract.
 *  - D-003 / D-033: the same parsed shape drives both
 *    `analyze` and `regenerate` paths.
 *
 * Behaviour:
 *  1. If the input is a string, attempt to JSON.parse it
 *     (with a tolerant fallback that strips Markdown
 *     ```json fences and extracts the first top-level JSON
 *     object).
 *  2. Validate with the schema. If valid, return the parsed
 *     value.
 *  3. If invalid and a `repair` callback is provided, call
 *     `repair(raw)` once and re-validate. The repair function
 *     typically re-prompts the model with the parse error.
 *  4. If still invalid, throw `ParseAndValidateError` with
 *     a structured representation of the issues.
 */

export interface ParseAndValidateOptions<T> {
  schema: z.ZodType<T>;
  /**
   * Optional pre-validation sanitizer for parsed JSON (e.g. normalizing
   * LLM hashtags before strict schema checks).
   */
  normalize?: (parsed: unknown) => unknown;
  /**
   * Called once if the first validation fails. The function
   * is expected to return a (possibly) corrected value,
   * typically by re-prompting the model.
   */
  repair?: (raw: unknown) => Promise<unknown>;
  /**
   * Optional context string included in the error message
   * (e.g. "analyzeImages", "regenerateListing").
   */
  context?: string;
}

export class ParseAndValidateError extends Error {
  readonly issues: Array<{ path: string; message: string }>;
  readonly context: string;
  readonly stage: "parse" | "validate" | "repair";
  readonly rawLength: number;
  readonly rawPreview: string;

  constructor(args: {
    message: string;
    stage: "parse" | "validate" | "repair";
    context: string;
    issues?: Array<{ path: string; message: string }>;
    rawLength?: number;
    rawPreview?: string;
  }) {
    super(args.message);
    this.name = "ParseAndValidateError";
    this.issues = args.issues ?? [];
    this.context = args.context;
    this.stage = args.stage;
    this.rawLength = args.rawLength ?? 0;
    this.rawPreview = args.rawPreview ?? "";
  }
}

export async function parseAndValidate<T>(
  raw: unknown,
  options: ParseAndValidateOptions<T>,
): Promise<T> {
  const ctx = options.context ?? "parseAndValidate";
  const diagnostics = buildRawDiagnostics(raw);

  const rawParsed = await coerceToJson(raw, ctx);
  const parsed = options.normalize ? options.normalize(rawParsed) : rawParsed;
  const first = options.schema.safeParse(parsed);
  if (first.success) {
    return first.data;
  }
  if (!options.repair) {
    throw new ParseAndValidateError({
      message: `[${ctx}] AI output did not match schema.`,
      stage: "validate",
      context: ctx,
      issues: flattenIssues(first.error),
      ...diagnostics,
    });
  }

  let repaired: unknown;
  try {
    repaired = await options.repair(parsed);
  } catch (err) {
    throw new ParseAndValidateError({
      message: `[${ctx}] repair attempt threw: ${
        err instanceof Error ? err.message : String(err)
      }`,
      stage: "repair",
      context: ctx,
      ...diagnostics,
    });
  }
  const reparsed = await coerceToJson(repaired, ctx);
  const second = options.schema.safeParse(reparsed);
  if (second.success) {
    return second.data;
  }
  throw new ParseAndValidateError({
    message: `[${ctx}] AI output did not match schema after repair.`,
    stage: "validate",
    context: ctx,
    issues: flattenIssues(second.error),
    ...buildRawDiagnostics(repaired),
  });
}

async function coerceToJson(
  raw: unknown,
  ctx: string,
): Promise<unknown> {
  const diagnostics = buildRawDiagnostics(raw);
  if (raw === null || raw === undefined) {
    throw new ParseAndValidateError({
      message: `[${ctx}] AI returned empty response.`,
      stage: "parse",
      context: ctx,
      ...diagnostics,
    });
  }
  if (typeof raw === "object") {
    return raw;
  }
  if (typeof raw !== "string") {
    throw new ParseAndValidateError({
      message: `[${ctx}] AI returned non-string, non-object: ${typeof raw}.`,
      stage: "parse",
      context: ctx,
      ...diagnostics,
    });
  }
  // Try strict JSON first.
  try {
    return JSON.parse(raw);
  } catch {
    // Fall through to tolerant extraction.
  }
  const extracted = extractFirstJsonObject(raw);
  if (extracted === undefined) {
    throw new ParseAndValidateError({
      message: `[${ctx}] AI response was not valid JSON.`,
      stage: "parse",
      context: ctx,
      ...diagnostics,
    });
  }
  try {
    return JSON.parse(extracted);
  } catch (err) {
    throw new ParseAndValidateError({
      message: `[${ctx}] Extracted JSON failed to parse: ${
        err instanceof Error ? err.message : String(err)
      }.`,
      stage: "parse",
      context: ctx,
      ...diagnostics,
    });
  }
}

export function buildRawDiagnostics(raw: unknown): {
  rawLength: number;
  rawPreview: string;
} {
  let text: string;
  if (typeof raw === "string") {
    text = raw;
  } else {
    try {
      text = JSON.stringify(raw) ?? String(raw);
    } catch {
      text = String(raw);
    }
  }
  return {
    rawLength: text.length,
    rawPreview: sanitizeRawPreview(text),
  };
}

export function sanitizeRawPreview(raw: string): string {
  const sanitized = raw
    .replace(
      /data:[^;,\s]+;base64,[a-z0-9+/=]+/gi,
      "[base64 omitted]",
    )
    .replace(/[a-z0-9+/=]{200,}/gi, "[base64 omitted]")
    .replace(
      /("?(?:api[_-]?key|authorization|access[_-]?token|token|secret)"?\s*[:=]\s*")([^"]+)(")/gi,
      "$1[redacted]$3",
    )
    .replace(/\bBearer\s+[a-z0-9._~+/-]+=*/gi, "Bearer [redacted]");
  return sanitized.slice(0, 1_000);
}

function extractFirstJsonObject(input: string): string | undefined {
  // Strip Markdown code fences.
  let s = input.trim();
  s = s.replace(/^```(?:json)?\s*/i, "");
  s = s.replace(/\s*```$/, "");
  // Find the first balanced top-level object.
  const start = s.indexOf("{");
  if (start === -1) return undefined;
  let depth = 0;
  let inString = false;
  let escape = false;
  for (let i = start; i < s.length; i++) {
    const ch = s[i];
    if (escape) {
      escape = false;
      continue;
    }
    if (ch === "\\") {
      escape = true;
      continue;
    }
    if (ch === '"') {
      inString = !inString;
      continue;
    }
    if (inString) continue;
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return s.slice(start, i + 1);
    }
  }
  return undefined;
}

function flattenIssues(
  err: z.ZodError,
): Array<{ path: string; message: string }> {
  return err.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message,
  }));
}

/**
 * Normalizes optional `hashtags` from LLM listing output before strict Zod
 * validation: strips internal whitespace, ensures a leading `#`, deduplicates,
 * caps at 8 tags, and omits `hashtags` if fewer than 5 valid tags remain so
 * minor LLM formatting quirks never trigger a 502 schema failure.
 */
export function normalizeListingOutput(parsed: unknown): unknown {
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return parsed;
  }
  const rec = parsed as Record<string, unknown>;
  if (!("hashtags" in rec) || rec.hashtags === undefined) {
    return parsed;
  }
  if (!Array.isArray(rec.hashtags)) {
    const rest = { ...rec };
    delete rest.hashtags;
    return rest;
  }
  const seen = new Set<string>();
  const cleaned: string[] = [];
  for (const item of rec.hashtags) {
    if (typeof item !== "string") continue;
    const compact = item.replace(/\s+/g, "").replace(/^#+/, "");
    if (!compact) continue;
    const tag = `#${compact.replace(/#/g, "")}`;
    if (tag.length < 2 || tag.length > 40) continue;
    if (seen.has(tag)) continue;
    seen.add(tag);
    cleaned.push(tag);
    if (cleaned.length >= 8) break;
  }
  if (cleaned.length < 5) {
    const rest = { ...rec };
    delete rest.hashtags;
    return rest;
  }
  return { ...rec, hashtags: cleaned };
}
