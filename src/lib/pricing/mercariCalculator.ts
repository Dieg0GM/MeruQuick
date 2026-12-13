/**
 * Mercari JP Net Profit, Shipping Fee, Target Profit Reverse Calculation,
 * and Formatted Shipping Snippet Helper.
 *
 * Pure, deterministic functions — zero external dependencies, safe for both
 * client components and unit tests.
 */

export const MERCARI_FEE_RATE = 0.1;
export const MERCARI_MIN_PRICE_JPY = 300;

export type ShippingCarrierGroup = "rakuraku" | "yuyu" | "buyer_pays";

export type ShippingMethodId =
  | "rakuraku_nekopos"
  | "rakuraku_compact"
  | "rakuraku_60"
  | "rakuraku_80"
  | "rakuraku_100"
  | "yuyu_post_mini"
  | "yuyu_post"
  | "yuyu_plus"
  | "yuyu_60"
  | "yuyu_80"
  | "buyer_pays";

export interface ShippingOption {
  id: ShippingMethodId;
  group: ShippingCarrierGroup;
  carrierLabelJa: string;
  sizeLabelJa: string;
  displayLabelJa: string;
  priceJpy: number;
  anonymous: boolean;
  specNoteJa: string;
}

export const MERCARI_SHIPPING_OPTIONS: readonly ShippingOption[] = [
  // らくらくメルカリ便 (Yamato Transport)
  {
    id: "rakuraku_nekopos",
    group: "rakuraku",
    carrierLabelJa: "らくらくメルカリ便",
    sizeLabelJa: "ネコポス",
    displayLabelJa: "らくらくメルカリ便（ネコポス）",
    priceJpy: 210,
    anonymous: true,
    specNoteJa: "A4・厚さ3cm以内・1kg以内",
  },
  {
    id: "rakuraku_compact",
    group: "rakuraku",
    carrierLabelJa: "らくらくメルカリ便",
    sizeLabelJa: "宅急便コンパクト",
    displayLabelJa: "らくらくメルカリ便（宅急便コンパクト）",
    priceJpy: 520,
    anonymous: true,
    specNoteJa: "専用BOX代¥70込",
  },
  {
    id: "rakuraku_60",
    group: "rakuraku",
    carrierLabelJa: "らくらくメルカリ便",
    sizeLabelJa: "60サイズ",
    displayLabelJa: "らくらくメルカリ便（60サイズ）",
    priceJpy: 750,
    anonymous: true,
    specNoteJa: "3辺合計60cm・2kg以内",
  },
  {
    id: "rakuraku_80",
    group: "rakuraku",
    carrierLabelJa: "らくらくメルカリ便",
    sizeLabelJa: "80サイズ",
    displayLabelJa: "らくらくメルカリ便（80サイズ）",
    priceJpy: 850,
    anonymous: true,
    specNoteJa: "3辺合計80cm・5kg以内",
  },
  {
    id: "rakuraku_100",
    group: "rakuraku",
    carrierLabelJa: "らくらくメルカリ便",
    sizeLabelJa: "100サイズ",
    displayLabelJa: "らくらくメルカリ便（100サイズ）",
    priceJpy: 1050,
    anonymous: true,
    specNoteJa: "3辺合計100cm・10kg以内",
  },

  // ゆうゆうメルカリ便 (Japan Post)
  {
    id: "yuyu_post_mini",
    group: "yuyu",
    carrierLabelJa: "ゆうゆうメルカリ便",
    sizeLabelJa: "ゆうパケットポストmini",
    displayLabelJa: "ゆうゆうメルカリ便（ゆうパケットポストmini）",
    priceJpy: 180,
    anonymous: true,
    specNoteJa: "専用封筒代¥20込・ポスト投函",
  },
  {
    id: "yuyu_post",
    group: "yuyu",
    carrierLabelJa: "ゆうゆうメルカリ便",
    sizeLabelJa: "ゆうパケットポスト",
    displayLabelJa: "ゆうゆうメルカリ便（ゆうパケットポスト）",
    priceJpy: 215,
    anonymous: true,
    specNoteJa: "ポスト投函・2kg以内",
  },
  {
    id: "yuyu_plus",
    group: "yuyu",
    carrierLabelJa: "ゆうゆうメルカリ便",
    sizeLabelJa: "ゆうパケットプラス",
    displayLabelJa: "ゆうゆうメルカリ便（ゆうパケットプラス）",
    priceJpy: 520,
    anonymous: true,
    specNoteJa: "専用箱代¥65込・厚さ7cm以内",
  },
  {
    id: "yuyu_60",
    group: "yuyu",
    carrierLabelJa: "ゆうゆうメルカリ便",
    sizeLabelJa: "60サイズ",
    displayLabelJa: "ゆうゆうメルカリ便（60サイズ）",
    priceJpy: 750,
    anonymous: true,
    specNoteJa: "3辺合計60cm・25kg以内",
  },
  {
    id: "yuyu_80",
    group: "yuyu",
    carrierLabelJa: "ゆうゆうメルカリ便",
    sizeLabelJa: "80サイズ",
    displayLabelJa: "ゆうゆうメルカリ便（80サイズ）",
    priceJpy: 870,
    anonymous: true,
    specNoteJa: "3辺合計80cm・25kg以内",
  },

  // 購入者負担（着払い）
  {
    id: "buyer_pays",
    group: "buyer_pays",
    carrierLabelJa: "購入者負担（着払い）",
    sizeLabelJa: "着払い",
    displayLabelJa: "着払い（購入者負担）",
    priceJpy: 0,
    anonymous: false,
    specNoteJa: "出品者送料負担なし",
  },
] as const;

export type DispatchDays = "1~2日" | "2~3日" | "4~7日";

export const DISPATCH_DAY_OPTIONS: readonly DispatchDays[] = [
  "1~2日",
  "2~3日",
  "4~7日",
] as const;

export const JAPAN_PREFECTURES: readonly string[] = [
  "北海道",
  "青森県",
  "岩手県",
  "宮城県",
  "秋田県",
  "山形県",
  "福島県",
  "茨城県",
  "栃木県",
  "群馬県",
  "埼玉県",
  "千葉県",
  "東京都",
  "神奈川県",
  "新潟県",
  "富山県",
  "石川県",
  "福井県",
  "山梨県",
  "長野県",
  "岐阜県",
  "静岡県",
  "愛知県",
  "三重県",
  "滋賀県",
  "京都府",
  "大阪府",
  "兵庫県",
  "奈良県",
  "和歌山県",
  "鳥取県",
  "島根県",
  "岡山県",
  "広島県",
  "山口県",
  "徳島県",
  "香川県",
  "愛媛県",
  "高知県",
  "福岡県",
  "佐賀県",
  "長崎県",
  "熊本県",
  "大分県",
  "宮崎県",
  "鹿児島県",
  "沖縄県",
] as const;

export function getShippingOption(id: ShippingMethodId): ShippingOption {
  return (
    MERCARI_SHIPPING_OPTIONS.find((opt) => opt.id === id) ??
    MERCARI_SHIPPING_OPTIONS[0]!
  );
}

function sanitizeYen(value: number | undefined): number {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return 0;
  }
  return Math.floor(value);
}

export interface MercariProfitInput {
  sellingPrice: number;
  shippingId: ShippingMethodId;
  costPrice?: number;
}

export interface MercariProfitResult {
  sellingPrice: number;
  costPrice: number;
  mercariFee: number;
  shippingCost: number;
  /** Mercari proceeds before subtracting purchase cost (`sellingPrice - fee - shipping`). */
  salesProceeds: number;
  /** Final net profit (`salesProceeds - costPrice`). */
  netProfit: number;
  /** Net profit margin percentage relative to selling price, rounded to 1 decimal place. */
  profitMarginPct: number;
  isProfitable: boolean;
  belowMinPrice: boolean;
}

/**
 * Calculates Mercari JP 10% fee (`Math.floor(sellingPrice * 0.10)`),
 * shipping fee, sales proceeds, net profit, and margin %.
 */
export function calculateMercariProfit(
  input: MercariProfitInput,
): MercariProfitResult {
  const sellingPrice = sanitizeYen(input.sellingPrice);
  const costPrice = sanitizeYen(input.costPrice);
  const shippingCost = getShippingOption(input.shippingId).priceJpy;
  const mercariFee = Math.floor(sellingPrice * MERCARI_FEE_RATE);
  const salesProceeds = sellingPrice - mercariFee - shippingCost;
  const netProfit = salesProceeds - costPrice;
  const profitMarginPct =
    sellingPrice > 0 ? Math.round((netProfit / sellingPrice) * 1000) / 10 : 0;

  return {
    sellingPrice,
    costPrice,
    mercariFee,
    shippingCost,
    salesProceeds,
    netProfit,
    profitMarginPct,
    isProfitable: netProfit > 0,
    belowMinPrice: sellingPrice > 0 && sellingPrice < MERCARI_MIN_PRICE_JPY,
  };
}

export interface TargetProfitInput {
  targetProfit: number;
  shippingId: ShippingMethodId;
  costPrice?: number;
}

/**
 * Reverse calculation: returns the minimum integer selling price (JPY)
 * needed to achieve at least `targetProfit` after Mercari's 10% fee
 * (`Math.floor(price * 0.10)`), shipping cost, and optional `costPrice`.
 */
export function calculatePriceForTargetProfit(
  input: TargetProfitInput,
): number {
  const targetProfit = sanitizeYen(input.targetProfit);
  const costPrice = sanitizeYen(input.costPrice);
  const shippingCost = getShippingOption(input.shippingId).priceJpy;
  const requiredProceeds = targetProfit + shippingCost + costPrice;

  if (requiredProceeds <= 0) return 0;

  let candidate = Math.ceil(requiredProceeds / (1 - MERCARI_FEE_RATE));

  // Fine-tune downward if floor(price * 0.10) allows a 1-yen lower selling price
  while (
    candidate > 1 &&
    candidate - 1 - Math.floor((candidate - 1) * MERCARI_FEE_RATE) >=
      requiredProceeds
  ) {
    candidate -= 1;
  }

  // Fine-tune upward if needed
  while (
    candidate - Math.floor(candidate * MERCARI_FEE_RATE) <
    requiredProceeds
  ) {
    candidate += 1;
  }

  return candidate;
}

export interface ShippingBlockInput {
  shippingId: ShippingMethodId;
  dispatchDays: DispatchDays;
  prefecture: string;
}

/**
 * Formats a clean Japanese Mercari shipping details block ready to copy
 * or append to a listing description.
 */
export function formatShippingBlock(input: ShippingBlockInput): string {
  const option = getShippingOption(input.shippingId);
  const prefecture = input.prefecture.trim() || "東京都";
  const methodLine = option.anonymous
    ? `・発送方法：${option.displayLabelJa}（匿名配送・追跡あり）`
    : `・発送方法：${option.displayLabelJa}`;

  return [
    "【発送について】",
    methodLine,
    `・発送の目安：${input.dispatchDays}で発送`,
    `・発送元の地域：${prefecture}`,
    "・水濡れ防止のうえ丁寧に梱包して発送いたします。",
  ].join("\n");
}

export function formatJpy(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString("ja-JP");
  return amount < 0 ? `-¥${abs}` : `¥${abs}`;
}
