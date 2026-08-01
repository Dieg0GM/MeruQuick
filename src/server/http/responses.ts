import { NextResponse } from "next/server";
import { ZodError, type ZodSchema } from "zod";

/**
 * Parses and validates a JSON request body against a Zod schema.
 * Returns either `{ ok: true, data }` or `{ ok: false, response }`
 * where `response` is a ready-to-return NextResponse.
 */
export async function parseJsonBody<T>(
  request: Request,
  schema: ZodSchema<T>,
): Promise<{ ok: true; data: T } | { ok: false; response: NextResponse }> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return {
      ok: false,
      response: jsonError(400, "INVALID_JSON", "Request body is not valid JSON"),
    };
  }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      response: jsonError(400, "INVALID_BODY", "Invalid request body", {
        issues: parsed.error.issues,
      }),
    };
  }
  return { ok: true, data: parsed.data };
}

export function jsonError(
  status: number,
  code: string,
  message: string,
  extra?: Record<string, unknown>,
): NextResponse {
  return NextResponse.json(
    { error: { code, message, ...extra } },
    { status },
  );
}

export function jsonOk<T>(
  data: T,
  status = 200,
  extraHeaders: Record<string, string> = {},
): NextResponse {
  const response = NextResponse.json(data, { status });
  for (const [k, v] of Object.entries(extraHeaders)) {
    response.headers.set(k, v);
  }
  return response;
}

export function fromZodError(error: ZodError): { code: string; issues: unknown } {
  return { code: "SCHEMA_MISMATCH", issues: error.issues };
}
