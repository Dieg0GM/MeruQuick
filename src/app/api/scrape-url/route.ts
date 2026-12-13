import {
  parseProductHtml,
  validatePublicHttpUrl,
} from "@/lib/scraper/parseProductHtml";
import {
  scrapedProductSchema,
  scrapeUrlRequestSchema,
} from "@/schemas/url-import";
import { jsonError, jsonOk, parseJsonBody } from "@/server/http/responses";

export const runtime = "nodejs";

const FETCH_TIMEOUT_MS = 8_000;
const MAX_HTML_BYTES = 1_500_000;
const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

export async function POST(request: Request): Promise<Response> {
  const parsed = await parseJsonBody(request, scrapeUrlRequestSchema);
  if (!parsed.ok) return parsed.response;

  const urlCheck = validatePublicHttpUrl(parsed.data.url);
  if (!urlCheck.ok) {
    return jsonError(400, "INVALID_URL", urlCheck.reason);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  let response: Response;
  try {
    response = await fetch(urlCheck.url.toString(), {
      method: "GET",
      redirect: "follow",
      signal: controller.signal,
      headers: {
        "User-Agent": USER_AGENT,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Accept-Language": "ja-JP,ja;q=0.9,en-US;q=0.8,en;q=0.7",
      },
    });
  } catch (err) {
    clearTimeout(timer);
    if (err instanceof Error && err.name === "AbortError") {
      return jsonError(
        504,
        "SCRAPE_TIMEOUT",
        "The target page took too long to respond (8s timeout).",
      );
    }
    return jsonError(
      502,
      "SCRAPE_FETCH_FAILED",
      "Could not reach the target product URL.",
    );
  }
  clearTimeout(timer);

  // Re-validate final URL after redirects to prevent SSRF redirect bypass
  if (response.url) {
    const finalCheck = validatePublicHttpUrl(response.url);
    if (!finalCheck.ok) {
      return jsonError(
        400,
        "INVALID_REDIRECT",
        "Redirected to a restricted network address.",
      );
    }
  }

  if (response.status === 401 || response.status === 403 || response.status === 429 || response.status === 503) {
    return jsonError(
      403,
      "SCRAPE_BLOCKED",
      "The target website blocked automated metadata retrieval. Please enter the details manually.",
    );
  }

  if (!response.ok) {
    return jsonError(
      502,
      "SCRAPE_HTTP_ERROR",
      `Target site returned HTTP ${response.status}.`,
    );
  }

  const contentType = response.headers.get("content-type") ?? "";
  if (contentType && !/(text\/html|application\/xhtml\+xml|text\/plain)/i.test(contentType)) {
    return jsonError(
      422,
      "UNSUPPORTED_CONTENT_TYPE",
      "The target URL does not appear to be an HTML product page.",
    );
  }

  let html: string;
  try {
    const text = await response.text();
    html = text.slice(0, MAX_HTML_BYTES);
  } catch {
    return jsonError(502, "SCRAPE_READ_FAILED", "Failed to read HTML response.");
  }

  const extracted = parseProductHtml(html, response.url || urlCheck.url.toString());
  if (!extracted.title && !extracted.description && !extracted.brand) {
    return jsonError(
      422,
      "SCRAPE_EMPTY",
      "No product metadata could be extracted from this URL (the site may require JavaScript or block bots).",
    );
  }

  const validated = scrapedProductSchema.safeParse(extracted);
  if (!validated.success) {
    return jsonError(502, "SCRAPE_SCHEMA_MISMATCH", "Extracted metadata failed validation.");
  }

  return jsonOk(validated.data);
}
