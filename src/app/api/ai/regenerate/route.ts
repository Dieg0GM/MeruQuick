import {
  listingResultSchema,
  regenerateRequestSchema,
} from "@/schemas/ai-generation";
import { getAIProvider } from "@/server/ai/providerFactory";
import { jsonError, jsonOk, parseJsonBody } from "@/server/http/responses";

export const runtime = "nodejs";

export async function POST(request: Request): Promise<Response> {
  const parsed = await parseJsonBody(request, regenerateRequestSchema);
  if (!parsed.ok) return parsed.response;

  const provider = getAIProvider();
  try {
    const result = await provider.regenerateListing(parsed.data);
    const validation = listingResultSchema.safeParse(result);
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
