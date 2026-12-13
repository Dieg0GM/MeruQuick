import { describe, expect, it } from "vitest";

import { analyzeResultSchema } from "./ai-analysis";

describe("analyzeResultSchema", () => {
  it("accepts a well-formed analyze result", () => {
    const result = analyzeResultSchema.safeParse({
      detectedProduct: {
        name: "Camera",
        brand: "Canon",
        model: "AE-1",
        category: "camera",
        color: "black",
        size: null,
        condition: "good",
        includedItems: ["strap"],
        visibleDefects: [],
      },
      confidence: {
        product: 0.9,
        brand: 0.8,
        model: 0.7,
        condition: 0.6,
      },
      warnings: [],
      missingInformation: ["Confirm accessories"],
      recommendedPhotos: ["Back of camera"],
    });
    expect(result.success).toBe(true);
  });

  it("rejects confidence values outside [0,1]", () => {
    const result = analyzeResultSchema.safeParse({
      detectedProduct: {
        name: null,
        brand: null,
        model: null,
        category: null,
        color: null,
        size: null,
        condition: null,
        includedItems: [],
        visibleDefects: [],
      },
      confidence: {
        product: 1.5,
        brand: 0,
        model: 0,
        condition: 0,
      },
      warnings: [],
      missingInformation: [],
      recommendedPhotos: [],
    });
    expect(result.success).toBe(false);
  });

  it("rejects non-string elements in visibleDefects", () => {
    const result = analyzeResultSchema.safeParse({
      detectedProduct: {
        name: null,
        brand: null,
        model: null,
        category: null,
        color: null,
        size: null,
        condition: null,
        includedItems: [],
        visibleDefects: [123 as unknown as string],
      },
      confidence: { product: 0, brand: 0, model: 0, condition: 0 },
      warnings: [],
      missingInformation: [],
      recommendedPhotos: [],
    });
    expect(result.success).toBe(false);
  });

  it("accepts optional detectedFlaws and policyAlerts arrays", () => {
    const result = analyzeResultSchema.safeParse({
      detectedProduct: {
        name: "iPhone 15 Pro",
        brand: "Apple",
        model: "A3101",
        category: "スマートフォン",
        color: "ブラック",
        size: null,
        condition: "good",
        includedItems: ["箱"],
        visibleDefects: ["背面に小傷あり"],
      },
      confidence: { product: 0.95, brand: 0.98, model: 0.9, condition: 0.85 },
      warnings: ["AIは真贋を判定できません。"],
      missingInformation: ["バッテリー最大容量"],
      recommendedPhotos: ["IMEI表示画面"],
      detectedFlaws: ["背面ガラスに細かなスレ傷", "充電ケーブル欠品"],
      policyAlerts: [
        "スマホ出品時はIMEIとネットワーク利用制限の確認が推奨されます。",
      ],
    });
    expect(result.success).toBe(true);
    if (!result.success) return;
    expect(result.data.detectedFlaws).toHaveLength(2);
    expect(result.data.policyAlerts).toHaveLength(1);
  });

  it("rejects non-string entries in detectedFlaws or policyAlerts", () => {
    const badFlaws = analyzeResultSchema.safeParse({
      detectedProduct: {
        name: null,
        brand: null,
        model: null,
        category: null,
        color: null,
        size: null,
        condition: null,
        includedItems: [],
        visibleDefects: [],
      },
      confidence: { product: 0, brand: 0, model: 0, condition: 0 },
      warnings: [],
      missingInformation: [],
      recommendedPhotos: [],
      detectedFlaws: [42 as unknown as string],
    });
    expect(badFlaws.success).toBe(false);
  });
});
