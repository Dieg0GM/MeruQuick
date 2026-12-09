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
});
