import { getMarketplaceProfile } from "@/lib/marketplaces/profiles";
import type {
  AnalyzeRequest,
  AnalyzeResult,
} from "@/schemas/ai-analysis";
import type {
  GenerateRequest,
  ListingResult,
  RegenerateRequest,
  Style,
} from "@/schemas/ai-generation";

import type { AIProvider } from "./AIProvider";

/**
 * Phase 2 provider. Returns deterministic, schema-valid
 * responses so the full UI flow can be exercised end-to-end
 * without a real model.
 *
 * The MockProvider also acts as the contract reference for
 * future providers: if the mock passes Zod, the route
 * pipeline is sound.
 */
export class MockProvider implements AIProvider {
  readonly name = "mock";
  readonly model = "mock-deterministic-v1";

  async analyzeImages(request: AnalyzeRequest): Promise<AnalyzeResult> {
    const profile = getMarketplaceProfile(request.marketplaceProfile);
    // The mock only cares about the number of images and the
    // form data; it never fetches bytes.
    const imageCount = request.storagePaths.length;

    const visibleDefects = splitCsv(request.formData.visibleDefects);
    const detectedFlaws = buildMockDetectedFlaws(
      visibleDefects,
      request.formData.condition,
    );
    const policyAlerts = buildMockPolicyAlerts(request.formData);

    return {
      detectedProduct: {
        name: request.formData.name ?? mockName(request.formData.category),
        brand: request.formData.brand ?? null,
        model: request.formData.model ?? null,
        category: request.formData.category ?? null,
        color: request.formData.color ?? null,
        size: request.formData.size ?? null,
        condition: request.formData.condition ?? null,
        includedItems: splitCsv(request.formData.includedItems),
        visibleDefects,
      },
      confidence: {
        product: request.formData.name ? 0.95 : 0.7,
        brand: request.formData.brand ? 0.95 : 0.4,
        model: request.formData.model ? 0.95 : 0.3,
        condition: request.formData.condition ? 0.95 : 0.5,
      },
      warnings: [
        "AIは真贋を判定できません。出品前に状態を確認してください。",
        ...(imageCount < 3
          ? ["写真が少ないため、一部の項目を推測しています。"]
          : []),
      ],
      missingInformation: [
        "動作確認は取れていますか？",
        "付属品の欠品はありませんか？",
      ],
      recommendedPhotos: [
        "商品の裏側",
        "シリアル番号やタグ",
        "付属品の全体像",
      ].slice(0, profile.maxKeywords > 5 ? 3 : 2),
      detectedFlaws,
      policyAlerts,
    };
  }

  async generateListing(
    request: GenerateRequest,
  ): Promise<ListingResult> {
    return buildListing({
      analysis: request.analysis,
      style: request.style,
      language: request.language,
      marketplaceProfile: request.marketplaceProfile,
    });
  }

  async regenerateListing(
    request: RegenerateRequest,
  ): Promise<ListingResult> {
    const profile = getMarketplaceProfile(request.marketplaceProfile);
    const fresh = buildListing({
      analysis: request.analysis,
      style: request.style,
      language: request.language,
      marketplaceProfile: request.marketplaceProfile,
    });

    // Keep each field from the current listing unless the
    // target explicitly asks to regenerate it (or "all").
    const out: ListingResult = {
      title:
        request.target === "title" || request.target === "all"
          ? fresh.title
          : request.currentListing.title,
      description:
        request.target === "description" || request.target === "all"
          ? fresh.description
          : request.currentListing.description,
      keywords:
        request.target === "keywords" || request.target === "all"
          ? fresh.keywords
          : request.currentListing.keywords,
      hashtags:
        request.target === "keywords" || request.target === "all"
          ? fresh.hashtags
          : (request.currentListing.hashtags ?? fresh.hashtags),
      style: fresh.style,
      language: fresh.language,
      marketplaceProfile: fresh.marketplaceProfile,
    };

    // Enforce profile limits defensively (the mock is already
    // compliant; this guards against future provider changes).
    out.title = out.title.slice(0, profile.maxTitleChars);
    out.description = out.description.slice(0, profile.maxDescriptionChars);
    out.keywords = out.keywords.slice(0, profile.maxKeywords);
    return out;
  }
}

function buildListing(args: {
  analysis: AnalyzeResult;
  style: Style;
  language: string;
  marketplaceProfile: string;
}): ListingResult {
  const profile = getMarketplaceProfile(args.marketplaceProfile);
  const p = args.analysis.detectedProduct;

  const name = p.name ?? "商品";
  const brand = p.brand ? `${p.brand} ` : "";
  const titleCore = `${brand}${name}`.trim();

  const title = applyStyleTitle(titleCore, args.style, profile.maxTitleChars);

  const description = applyStyleDescription(
    p,
    args.style,
    profile.maxDescriptionChars,
  );

  const keywords = buildKeywords(p, profile.maxKeywords);
  const hashtags = buildHashtags(p);

  return {
    title,
    description,
    keywords,
    hashtags,
    style: args.style,
    language: args.language,
    marketplaceProfile: profile.id,
  };
}

function applyStyleTitle(core: string, style: Style, max: number): string {
  const suffix =
    style === "professional"
      ? " 【美品】"
      : style === "friendly"
        ? " おすすめです♪"
        : "";
  const candidate = `${core}${suffix}`;
  return candidate.length <= max ? candidate : candidate.slice(0, max);
}

function applyStyleDescription(
  p: AnalyzeResult["detectedProduct"],
  style: Style,
  max: number,
): string {
  const lines: string[] = [];
  lines.push(
    style === "professional"
      ? "高品质なお品物です。状態は写真をご確認ください。"
      : style === "friendly"
        ? "可愛らしい一品です♪ ぜひご検討ください。"
        : "ご覧いただきありがとうございます。",
  );
  if (p.brand) lines.push(`ブランド: ${p.brand}`);
  if (p.model) lines.push(`モデル: ${p.model}`);
  if (p.condition) lines.push(`状態: ${conditionLabel(p.condition)}`);
  if (p.includedItems.length > 0) {
    lines.push(`付属品: ${p.includedItems.join("、")}`);
  }
  if (p.visibleDefects.length > 0) {
    lines.push(`※ ${p.visibleDefects.join("、")}`);
  }
  lines.push("");
  lines.push("AIは真贋を判定できません。状態は写真でご確認ください。");
  const text = lines.join("\n");
  return text.length <= max ? text : text.slice(0, max);
}

function buildKeywords(
  p: AnalyzeResult["detectedProduct"],
  max: number,
): string[] {
  const seeds: Array<string | null> = [
    p.brand,
    p.model,
    p.category,
    p.color,
    p.size,
  ];
  const out: string[] = [];
  for (const seed of seeds) {
    if (seed && !out.includes(seed)) out.push(seed);
    if (out.length >= max) break;
  }
  if (out.length < max) {
    out.push("美品");
  }
  return out.slice(0, max);
}

function toHashtag(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const cleaned = raw.replace(/[#\s\u3000]+/g, "").slice(0, 39);
  if (!cleaned) return null;
  return `#${cleaned}`;
}

function conditionHashtag(
  c: AnalyzeResult["detectedProduct"]["condition"],
): string | null {
  switch (c) {
    case "new":
      return "#新品未使用";
    case "like_new":
      return "#未使用に近い";
    case "good":
      return "#美品";
    case "fair":
      return "#良品";
    case "poor":
      return "#訳あり";
    default:
      return null;
  }
}

function buildHashtags(p: AnalyzeResult["detectedProduct"]): string[] {
  const candidates: Array<string | null> = [
    toHashtag(p.brand),
    toHashtag(p.model),
    toHashtag(p.category),
    toHashtag(p.color),
    conditionHashtag(p.condition),
    "#即購入OK",
    "#匿名配送",
    "#送料無料",
    "#メルカリ出品",
    "#早い者勝ち",
  ];

  const out: string[] = [];
  for (const tag of candidates) {
    if (tag && !out.includes(tag)) {
      out.push(tag);
    }
    if (out.length >= 8) break;
  }
  return out;
}

function conditionLabel(c: NonNullable<AnalyzeResult["detectedProduct"]["condition"]>): string {
  switch (c) {
    case "new":
      return "新品";
    case "like_new":
      return "ほぼ新品";
    case "good":
      return "良品";
    case "fair":
      return "使用感あり";
    case "poor":
      return "ダメージあり";
  }
}

function splitCsv(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .split(/[、,\n]/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function mockName(category: string | undefined): string | null {
  if (!category) return null;
  return `${category} の商品`;
}

function buildMockDetectedFlaws(
  visibleDefects: string[],
  condition: AnalyzeRequest["formData"]["condition"],
): string[] {
  if (visibleDefects.length > 0) {
    return visibleDefects;
  }
  if (condition === "fair") {
    return ["全体に使用感・細かなスレが見られます"];
  }
  if (condition === "poor") {
    return ["目立つ傷・ダメージが見られるため、写真で状態をご確認ください"];
  }
  return [];
}

function buildMockPolicyAlerts(
  formData: AnalyzeRequest["formData"],
): string[] {
  const haystack = [
    formData.name,
    formData.brand,
    formData.model,
    formData.category,
    formData.notes,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  const alerts: string[] = [];

  if (/(iphone|smartphone|スマホ|ipad|galaxy|pixel|android|携帯)/.test(haystack)) {
    alerts.push(
      "スマホ・タブレット出品時はIMEI（製造番号）およびネットワーク利用制限（○/△）の確認・記載が推奨されます。",
    );
  }
  if (/(battery|バッテリー|camera|カメラ|switch|laptop|pc|パソコン|ワイヤレス|イヤホン|sony|canon)/.test(haystack)) {
    alerts.push(
      "リチウムイオン電池内蔵機器はメルカリ便発送時に陸送扱いとなる場合があり、モバイルバッテリーはPSEマークの写真掲載が必要です。",
    );
  }
  if (/(cosmetic|コスメ|香水|化粧|リップ|クリーム|perfume)/.test(haystack)) {
    alerts.push(
      "開封済みの化粧品・香水は残量と購入時期を明記し、メルカリの出品禁止物（小分け・手作り等）に該当しないかご確認ください。",
    );
  }

  return alerts;
}
