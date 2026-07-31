import { analyzeRequestSchema, analyzeResultSchema } from "@/schemas/ai-analysis";
import { getAIProvider } from "@/server/ai/providerFactory";
import { jsonError, jsonOk, parseJsonBody } from "@/server/http/responses";

export const runtime = "nodejs";

export async function POST(request: Request): Promise<Response> {
  const parsed = await parseJsonBody(request, analyzeRequestSchema);
  if (!parsed.ok) return parsed.response;

  const provider = getAIProvider();
  try {
    const result = await provider.analyzeImages(parsed.data);
    // Defense-in-depth: the route validates the provider's
    // output even though the mock and the real providers are
    // expected to comply. A mismatch is a 502.
    const validation = analyzeResultSchema.safeParse(result);
    if (!validation.success) {
      return jsonError(502, "AI_SCHEMA_MISMATCH", "AI response failed validation", {
        issues: validation.error.issues,
      });
    }
    return jsonOk(validation.data);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return jsonError(502, "AI_PROVIDER_ERROR", message);
  }
}
