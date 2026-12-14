import type { ScrapedProduct } from "@/schemas/url-import";

export interface UrlValidationResult {
  ok: true;
  url: URL;
}

export interface UrlValidationError {
  ok: false;
  reason: string;
}

/**
 * Validates that a user-supplied URL is a public `http:` or `https:` URL
 * and blocks localhost, private LAN ranges, link-local metadata endpoints,
 * and credentials-in-URL to prevent SSRF attacks.
 */
export function validatePublicHttpUrl(
  rawUrl: string,
): UrlValidationResult | UrlValidationError {
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { ok: false, reason: "URL is empty" };
  }

  let parsed: URL;
  try {
    parsed = new URL(trimmed);
  } catch {
    return { ok: false, reason: "Invalid URL format" };
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { ok: false, reason: "Only http and https URLs are allowed" };
  }

  if (parsed.username || parsed.password) {
    return { ok: false, reason: "URLs with embedded credentials are not allowed" };
  }

  const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, "");
  if (!host) {
    return { ok: false, reason: "Missing hostname" };
  }

  if (isBlockedHost(host)) {
    return { ok: false, reason: "Private or local network addresses are not allowed" };
  }

  return { ok: true, url: parsed };
}

function isBlockedIpv4(a: number, b: number, c: number, d: number): boolean {
  if (a > 255 || b > 255 || c > 255 || d > 255) return true;
  if (a === 0 || a === 10 || a === 127) return true;
  if (a === 169 && b === 254) return true; // link-local / cloud metadata
  if (a === 172 && b >= 16 && b <= 31) return true; // RFC1918
  if (a === 192 && b === 168) return true; // RFC1918
  if (a === 100 && b >= 64 && b <= 127) return true; // CGNAT
  if (a === 192 && b === 0 && (c === 0 || c === 2)) return true; // IETF / TEST-NET-1
  if (a === 198 && (b === 18 || b === 19)) return true; // benchmarking
  if (a === 198 && b === 51 && c === 100) return true; // TEST-NET-2
  if (a === 203 && b === 0 && c === 113) return true; // TEST-NET-3
  if (a >= 224) return true; // multicast & reserved
  return false;
}

/**
 * Checks whether a resolved IPv4 or IPv6 address belongs to a private,
 * loopback, link-local, or otherwise non-public range.
 */
export function isBlockedIp(rawIp: string): boolean {
  const ip = rawIp.trim().toLowerCase().replace(/^\[|\]$/g, "");
  if (!ip) return true;

  const ipv4Match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip);
  if (ipv4Match) {
    return isBlockedIpv4(
      Number(ipv4Match[1]),
      Number(ipv4Match[2]),
      Number(ipv4Match[3]),
      Number(ipv4Match[4]),
    );
  }

  if (ip.includes(":")) {
    // Strip IPv6 zone index if present (e.g. fe80::1%eth0)
    const normalized = ip.split("%")[0] ?? ip;
    if (
      normalized === "::1" ||
      normalized === "::" ||
      normalized.startsWith("fc") ||
      normalized.startsWith("fd") ||
      /^fe[89ab][0-9a-f]/i.test(normalized) || // fe80::/10 link-local
      normalized.startsWith("ff") || // multicast
      normalized.startsWith("100::") || // discard-only
      normalized.startsWith("2001:db8:") // documentation
    ) {
      return true;
    }
    // IPv4-mapped IPv6 in dotted form (::ffff:127.0.0.1)
    const mappedDotted = /^::ffff:(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(
      normalized,
    );
    if (mappedDotted) {
      return isBlockedIpv4(
        Number(mappedDotted[1]),
        Number(mappedDotted[2]),
        Number(mappedDotted[3]),
        Number(mappedDotted[4]),
      );
    }
    // IPv4-mapped IPv6 in hex form normalized by URL parser (::ffff:7f00:1)
    const mappedHex = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(normalized);
    if (mappedHex) {
      const hi = Number.parseInt(mappedHex[1]!, 16);
      const lo = Number.parseInt(mappedHex[2]!, 16);
      return isBlockedIpv4((hi >> 8) & 0xff, hi & 0xff, (lo >> 8) & 0xff, lo & 0xff);
    }
    // Block any other ::ffff: prefix conservatively
    if (normalized.startsWith("::ffff:")) {
      return true;
    }
    return false;
  }

  return true;
}

function isBlockedHost(host: string): boolean {
  // Loopback / local domain names
  if (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host.endsWith(".local") ||
    host.endsWith(".internal") ||
    host === "0.0.0.0"
  ) {
    return true;
  }

  // IPv6 literal
  if (host.includes(":")) {
    return isBlockedIp(host);
  }

  // Block integer/hex/octal obfuscated IPs like http://2130706433 or 0x7f000001
  if (/^(0x[0-9a-f]+|\d+)$/i.test(host)) {
    return true;
  }

  // Standard IPv4 check
  if (/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.test(host)) {
    return isBlockedIp(host);
  }

  // Must contain a dot for a public domain
  if (!host.includes(".")) {
    return true;
  }

  return false;
}

function safeFromCodePoint(num: number): string {
  if (
    !Number.isInteger(num) ||
    num < 0 ||
    num > 0x10ffff ||
    (num >= 0xd800 && num <= 0xdfff)
  ) {
    return "";
  }
  return String.fromCodePoint(num);
}

function decodeHtmlEntities(input: string): string {
  return input
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&nbsp;/gi, " ")
    .replace(/&#(\d+);/g, (_, code) => safeFromCodePoint(Number.parseInt(code, 10)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => safeFromCodePoint(Number.parseInt(hex, 16)));
}

function cleanText(raw: string | null | undefined, maxLen: number): string | null {
  if (!raw) return null;
  const stripped = decodeHtmlEntities(raw)
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!stripped) return null;
  return stripped.length <= maxLen ? stripped : stripped.slice(0, maxLen).trim();
}

export function parsePriceJpy(raw: unknown): number | null {
  if (typeof raw === "number" && Number.isFinite(raw)) {
    const rounded = Math.round(raw);
    return rounded > 0 && rounded <= 10_000_000 ? rounded : null;
  }
  if (typeof raw !== "string") return null;
  const match = raw.replace(/[,，\s]/g, "").match(/(\d{2,8})/);
  if (!match?.[1]) return null;
  const num = Number.parseInt(match[1], 10);
  if (!Number.isFinite(num) || num <= 0 || num > 10_000_000) return null;
  return num;
}

interface JsonLdProductData {
  title: string | null;
  brand: string | null;
  model: string | null;
  description: string | null;
  priceJpy: number | null;
}

function isProductType(typeVal: unknown): boolean {
  if (typeof typeVal === "string") {
    return typeVal.toLowerCase() === "product";
  }
  if (Array.isArray(typeVal)) {
    return typeVal.some((t) => typeof t === "string" && t.toLowerCase() === "product");
  }
  return false;
}

function findProductNode(node: unknown): Record<string, unknown> | null {
  if (!node || typeof node !== "object") return null;
  if (Array.isArray(node)) {
    for (const item of node) {
      const found = findProductNode(item);
      if (found) return found;
    }
    return null;
  }
  const rec = node as Record<string, unknown>;
  if (isProductType(rec["@type"])) {
    return rec;
  }
  if (Array.isArray(rec["@graph"])) {
    return findProductNode(rec["@graph"]);
  }
  return null;
}

function extractBrand(raw: unknown): string | null {
  if (typeof raw === "string") return cleanText(raw, 120);
  if (raw && typeof raw === "object" && !Array.isArray(raw)) {
    const name = (raw as Record<string, unknown>).name;
    if (typeof name === "string") return cleanText(name, 120);
  }
  return null;
}

function extractPriceFromOffers(offers: unknown): number | null {
  if (!offers) return null;
  if (Array.isArray(offers)) {
    for (const offer of offers) {
      const price = extractPriceFromOffers(offer);
      if (price) return price;
    }
    return null;
  }
  if (typeof offers === "object") {
    const rec = offers as Record<string, unknown>;
    return (
      parsePriceJpy(rec.price) ??
      parsePriceJpy(rec.lowPrice) ??
      parsePriceJpy(rec.highPrice)
    );
  }
  return null;
}

function extractJsonLdProduct(html: string): JsonLdProductData | null {
  const scriptRegex =
    /<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match: RegExpExecArray | null;

  while ((match = scriptRegex.exec(html)) !== null) {
    const content = match[1]?.trim();
    if (!content) continue;
    try {
      const parsed: unknown = JSON.parse(content);
      const product = findProductNode(parsed);
      if (!product) continue;

      return {
        title: typeof product.name === "string" ? cleanText(product.name, 200) : null,
        brand: extractBrand(product.brand),
        model:
          cleanText(
            typeof product.model === "string"
              ? product.model
              : typeof product.mpn === "string"
                ? product.mpn
                : typeof product.sku === "string"
                  ? product.sku
                  : null,
            120,
          ),
        description:
          typeof product.description === "string"
            ? cleanText(product.description, 1000)
            : null,
        priceJpy: extractPriceFromOffers(product.offers),
      };
    } catch {
      // Ignore malformed JSON-LD blocks and continue scanning
    }
  }
  return null;
}

function extractMetaContent(html: string, key: string): string | null {
  const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const patterns = [
    new RegExp(
      `<meta[^>]+(?:property|name)=["']${escaped}["'][^>]+content=["']([^"']+)["']`,
      "i",
    ),
    new RegExp(
      `<meta[^>]+content=["']([^"']+)["'][^>]+(?:property|name)=["']${escaped}["']`,
      "i",
    ),
  ];
  for (const re of patterns) {
    const m = re.exec(html);
    if (m?.[1]) {
      return decodeHtmlEntities(m[1]).trim();
    }
  }
  return null;
}

function extractHtmlTitle(html: string): string | null {
  const match = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  return match?.[1] ? cleanText(match[1], 200) : null;
}

/**
 * Pure HTML metadata parser for product pages (Amazon JP, Rakuten, manufacturer pages).
 * Prioritizes JSON-LD Product, then OpenGraph meta tags, then standard HTML `<title>` / `<meta>`.
 */
export function parseProductHtml(html: string, rawUrl: string): ScrapedProduct {
  let sourceHost = "unknown";
  try {
    sourceHost = new URL(rawUrl).hostname.toLowerCase();
  } catch {
    sourceHost = "unknown";
  }

  const jsonLd = extractJsonLdProduct(html);
  const ogTitle = cleanText(extractMetaContent(html, "og:title"), 200);
  const ogDesc = cleanText(extractMetaContent(html, "og:description"), 1000);
  const ogBrand = cleanText(extractMetaContent(html, "product:brand"), 120);
  const ogPrice = parsePriceJpy(extractMetaContent(html, "product:price:amount"));
  const metaDesc = cleanText(extractMetaContent(html, "description"), 1000);
  const htmlTitle = extractHtmlTitle(html);

  const title = jsonLd?.title ?? ogTitle ?? htmlTitle;
  const brand = jsonLd?.brand ?? ogBrand ?? null;
  const model = jsonLd?.model ?? null;
  const description = jsonLd?.description ?? ogDesc ?? metaDesc;
  const estimatedPriceJpy = jsonLd?.priceJpy ?? ogPrice ?? null;

  const sourceType: ScrapedProduct["sourceType"] = jsonLd
    ? "json-ld"
    : ogTitle || ogDesc
      ? "opengraph"
      : "html-meta";

  const specs: string[] = [];
  if (brand) specs.push(`ブランド: ${brand}`);
  if (model) specs.push(`型番/SKU: ${model}`);
  if (estimatedPriceJpy) {
    specs.push(`参考価格: ¥${estimatedPriceJpy.toLocaleString("ja-JP")}`);
  }
  if (description) {
    const summary = description.length > 160 ? `${description.slice(0, 157)}...` : description;
    specs.push(summary);
  }

  return {
    url: rawUrl,
    sourceHost,
    title,
    brand,
    model,
    description,
    estimatedPriceJpy,
    specs: specs.slice(0, 8),
    sourceType,
  };
}
