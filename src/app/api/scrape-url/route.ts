import { lookup } from "node:dns/promises";

import {
  isBlockedIp,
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
const MAX_REDIRECTS = 5;
const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

async function assertPublicDns(hostname: string): Promise<boolean> {
  try {
    const records = await lookup(hostname, { all: true, verbatim: true });
    if (records.length === 0) return false;
    return records.every((record) => !isBlockedIp(record.address));
  } catch {
    return false;
  }
}

async function readTextWithByteLimit(
  response: Response,
  maxBytes: number,
): Promise<string> {
  if (!response.body) {
    return (await response.text()).slice(0, maxBytes);
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8", { fatal: false });
  const chunks: string[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value) continue;
      const remaining = maxBytes - totalBytes;
      if (value.byteLength >= remaining) {
        chunks.push(decoder.decode(value.subarray(0, remaining), { stream: false }));
        await reader.cancel();
        break;
      }
      totalBytes += value.byteLength;
      chunks.push(decoder.decode(value, { stream: true }));
    }
    chunks.push(decoder.decode());
  } finally {
    reader.releaseLock();
  }
  return chunks.join("");
}

export async function POST(request: Request): Promise<Response> {
  const parsed = await parseJsonBody(request, scrapeUrlRequestSchema);
  if (!parsed.ok) return parsed.response;

  const initialCheck = validatePublicHttpUrl(parsed.data.url);
  if (!initialCheck.ok) {
    return jsonError(400, "INVALID_URL", initialCheck.reason);
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS);

  let currentUrl = initialCheck.url;
  let response: Response | null = null;

  try {
    for (let hop = 0; hop <= MAX_REDIRECTS; hop++) {
      const dnsOk = await assertPublicDns(
        currentUrl.hostname.replace(/^\[|\]$/g, ""),
      );
      if (!dnsOk) {
        clearTimeout(timer);
        return jsonError(
          400,
          hop === 0 ? "INVALID_URL" : "INVALID_REDIRECT",
          "Target hostname resolved to a restricted or unreachable address.",
        );
      }

      response = await fetch(currentUrl.toString(), {
        method: "GET",
        redirect: "manual",
        signal: controller.signal,
        headers: {
          "User-Agent": USER_AGENT,
          Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "Accept-Language": "ja-JP,ja;q=0.9,en-US;q=0.8,en;q=0.7",
        },
      });

      if (response.status >= 300 && response.status < 400) {
        const location = response.headers.get("location");
        if (!location) {
          clearTimeout(timer);
          return jsonError(502, "SCRAPE_HTTP_ERROR", "Target site returned an invalid redirect.");
        }
        if (hop === MAX_REDIRECTS) {
          clearTimeout(timer);
          return jsonError(502, "SCRAPE_TOO_MANY_REDIRECTS", "Too many redirects from target URL.");
        }
        let resolvedNext: string;
        try {
          resolvedNext = new URL(location, currentUrl).toString();
        } catch {
          clearTimeout(timer);
          return jsonError(400, "INVALID_REDIRECT", "Redirected to a malformed URL.");
        }
        const nextCheck = validatePublicHttpUrl(resolvedNext);
        if (!nextCheck.ok) {
          clearTimeout(timer);
          return jsonError(
            400,
            "INVALID_REDIRECT",
            "Redirected to a restricted network address.",
          );
        }
        currentUrl = nextCheck.url;
        continue;
      }

      break;
    }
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

  if (!response) {
    return jsonError(502, "SCRAPE_FETCH_FAILED", "Could not reach the target product URL.");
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
    html = await readTextWithByteLimit(response, MAX_HTML_BYTES);
  } catch {
    return jsonError(502, "SCRAPE_READ_FAILED", "Failed to read HTML response.");
  }

  let extracted;
  try {
    extracted = parseProductHtml(html, currentUrl.toString());
  } catch {
    return jsonError(502, "SCRAPE_PARSE_FAILED", "Failed to parse HTML metadata.");
  }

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
