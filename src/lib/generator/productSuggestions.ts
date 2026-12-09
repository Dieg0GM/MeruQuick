import type { AnalyzeResult } from "@/schemas/ai-analysis";
import type { Condition } from "@/schemas/product";

export type ProductSuggestion = {
  value: string;
  source: "ai" | "common" | "derived";
  estimated?: boolean;
};

export type SuggestionField =
  | "name"
  | "brand"
  | "model"
  | "category"
  | "color"
  | "size";

export type StandardConditionOption = ProductSuggestion & {
  condition: Condition;
  detail?: string;
};

const COMMON: Record<SuggestionField, string[]> = {
  name: ["スマートフォン", "タブレット", "ノートパソコン", "ゲーム機"],
  brand: ["Apple", "Samsung", "Google", "Sony", "Nintendo"],
  model: [],
  category: ["スマートフォン本体", "タブレット", "ノートPC", "ゲーム機本体"],
  color: ["ブラック", "ホワイト", "シルバー", "ゴールド", "ブルー", "ピンク"],
  size: ["64GB", "128GB", "256GB", "512GB", "1TB"],
};

export const INCLUDED_ITEM_OPTIONS = [
  "箱",
  "充電ケーブル",
  "ACアダプター",
  "SIMピン",
  "説明書",
  "イヤホン",
  "付属品なし",
] as const;

export const VISIBLE_DEFECT_OPTIONS = [
  "画面に小傷",
  "フレームに傷",
  "背面に擦れ",
  "カメラ周辺に傷",
  "目立つ傷なし",
  "汚れあり",
] as const;

export const STANDARD_CONDITION_OPTIONS: StandardConditionOption[] = [
  { value: "新品、未使用", condition: "new", source: "common" },
  { value: "未使用に近い", condition: "like_new", source: "common" },
  { value: "目立った傷や汚れなし", condition: "good", source: "common" },
  { value: "やや傷や汚れあり", condition: "fair", source: "common" },
  { value: "傷や汚れあり", condition: "poor", source: "common" },
  {
    value: "全体的に状態が悪い",
    condition: "poor",
    detail: "全体的に状態が悪い",
    source: "common",
  },
];

const FIELD_CONFIDENCE: Partial<
  Record<SuggestionField, keyof AnalyzeResult["confidence"]>
> = {
  name: "product",
  brand: "brand",
  model: "model",
  category: "product",
  color: "product",
  size: "product",
};

export function buildProductSuggestions(
  analysis: AnalyzeResult | null | undefined,
): Record<SuggestionField, ProductSuggestion[]> {
  const result = {} as Record<SuggestionField, ProductSuggestion[]>;
  const fields: SuggestionField[] = [
    "name",
    "brand",
    "model",
    "category",
    "color",
    "size",
  ];

  for (const field of fields) {
    const suggestions: ProductSuggestion[] = [];
    const detected = analysis?.detectedProduct[field];
    const confidenceKey = FIELD_CONFIDENCE[field];
    if (detected) {
      suggestions.push({
        value: detected,
        source: "ai",
        estimated:
          confidenceKey !== undefined &&
          (analysis?.confidence[confidenceKey] ?? 0) < 0.6,
      });
    }
    if (field === "name" && analysis) {
      const derived = deriveSafeName(analysis);
      if (derived) {
        suggestions.push({ value: derived, source: "derived", estimated: true });
      }
    }
    suggestions.push(
      ...COMMON[field].map((value) => ({
        value,
        source: "common" as const,
      })),
    );
    result[field] = dedupeSuggestions(suggestions);
  }
  return result;
}

export function buildMultipleSuggestions(
  detected: readonly string[] | undefined,
  common: readonly string[],
): ProductSuggestion[] {
  return dedupeSuggestions([
    ...(detected ?? []).map((value) => ({
      value,
      source: "ai" as const,
    })),
    ...common.map((value) => ({ value, source: "common" as const })),
  ]);
}

export function buildConditionSuggestions(
  analysis: AnalyzeResult | null | undefined,
): StandardConditionOption[] {
  const detected = analysis?.detectedProduct.condition;
  const base = STANDARD_CONDITION_OPTIONS.map((option) => ({ ...option }));
  if (!detected) return base;
  const match = base.find((option) => option.condition === detected);
  if (!match) return base;
  return [
    {
      ...match,
      source: "ai",
      estimated: (analysis?.confidence.condition ?? 0) < 0.6,
    },
    ...base.filter((option) => option.value !== match.value),
  ];
}

export function parseMultipleValue(value: string | undefined): string[] {
  if (!value) return [];
  return dedupeValues(value.split(/[、,\n]/));
}

export function serializeMultipleValue(values: readonly string[]): string | undefined {
  const normalized = dedupeValues(values);
  return normalized.length > 0 ? normalized.join("、") : undefined;
}

export function conditionLabel(condition: Condition | undefined): string {
  return (
    STANDARD_CONDITION_OPTIONS.find((option) => option.condition === condition)
      ?.value ?? ""
  );
}

function deriveSafeName(analysis: AnalyzeResult): string | null {
  const { brand, category } = analysis.detectedProduct;
  if (!brand || !category) return null;
  const smartphone = /スマートフォン|スマホ|iphone/i.test(category);
  if (brand.toLowerCase() === "apple" && smartphone) {
    return "Apple iPhone（モデル要確認）";
  }
  return `${brand} ${category}（詳細要確認）`;
}

function dedupeSuggestions(values: ProductSuggestion[]): ProductSuggestion[] {
  const seen = new Set<string>();
  return values.filter((option) => {
    const key = normalize(option.value);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function dedupeValues(values: readonly string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const raw of values) {
    const value = raw.trim();
    const key = normalize(value);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    result.push(value);
  }
  return result;
}

function normalize(value: string): string {
  return value.trim().toLocaleLowerCase("ja-JP");
}
