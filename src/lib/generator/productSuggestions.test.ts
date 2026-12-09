import { describe, expect, it } from "vitest";

import type { AnalyzeResult } from "@/schemas/ai-analysis";

import {
  STANDARD_CONDITION_OPTIONS,
  buildProductSuggestions,
  parseMultipleValue,
  serializeMultipleValue,
} from "./productSuggestions";

function analysis(overrides: Partial<AnalyzeResult["detectedProduct"]> = {}): AnalyzeResult {
  return {
    detectedProduct: {
      name: "iPhone",
      brand: "Apple",
      model: null,
      category: "スマートフォン",
      color: null,
      size: null,
      condition: null,
      includedItems: [],
      visibleDefects: [],
      ...overrides,
    },
    confidence: {
      product: 0.9,
      brand: 0.9,
      model: 0.9,
      condition: 0.9,
    },
    warnings: [],
    missingInformation: [],
    recommendedPhotos: [],
  };
}

describe("parseMultipleValue", () => {
  it("parses Japanese commas, commas, newlines, spaces, duplicates, and empty values", () => {
    expect(
      parseMultipleValue(" 箱、充電ケーブル, 箱\nACアダプター、、 , \n"),
    ).toEqual(["箱", "充電ケーブル", "ACアダプター"]);
  });
});

describe("serializeMultipleValue", () => {
  it("joins normalized unique values with Japanese commas", () => {
    expect(serializeMultipleValue([" 箱 ", "充電ケーブル", "箱"])).toBe(
      "箱、充電ケーブル",
    );
  });

  it("returns undefined for an empty list", () => {
    expect(serializeMultipleValue([])).toBeUndefined();
  });
});

describe("buildProductSuggestions", () => {
  it("deduplicates suggestions and keeps AI, derived, common order", () => {
    const suggestions = buildProductSuggestions(analysis());

    expect(suggestions.name.slice(0, 3)).toEqual([
      { value: "iPhone", source: "ai", estimated: false },
      {
        value: "Apple iPhone（モデル要確認）",
        source: "derived",
        estimated: true,
      },
      { value: "スマートフォン", source: "common" },
    ]);
    expect(
      buildProductSuggestions(analysis({ brand: "apple" })).brand.filter(
        ({ value }) => value.toLowerCase() === "apple",
      ),
    ).toHaveLength(1);
  });

  it("derives a cautious name without inventing a model", () => {
    const [derived] = buildProductSuggestions(
      analysis({ name: null, model: null }),
    ).name;

    expect(derived).toEqual({
      value: "Apple iPhone（モデル要確認）",
      source: "derived",
      estimated: true,
    });
    expect(derived?.value).not.toMatch(/iPhone\s+\d+/i);
  });
});

describe("standard condition options", () => {
  it("maps all six labels, including the detailed poor option", () => {
    expect(STANDARD_CONDITION_OPTIONS).toEqual([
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
    ]);
  });
});
