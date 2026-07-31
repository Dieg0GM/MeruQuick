import { describe, expect, it } from "vitest";

import { productFormSchema } from "./product";

describe("productFormSchema", () => {
  it("accepts an empty object", () => {
    const result = productFormSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it("accepts a fully populated valid form", () => {
    const result = productFormSchema.safeParse({
      name: "Vintage camera",
      brand: "Canon",
      model: "AE-1",
      category: "camera",
      color: "black",
      size: "M",
      condition: "good",
      includedItems: "strap, manual",
      visibleDefects: "minor scratches",
      desiredPriceJpy: 15000,
      notes: "Tested and working",
    });
    expect(result.success).toBe(true);
  });

  it("rejects an invalid condition", () => {
    const result = productFormSchema.safeParse({ condition: "perfect" });
    expect(result.success).toBe(false);
  });

  it("rejects a non-positive price", () => {
    const result = productFormSchema.safeParse({ desiredPriceJpy: 0 });
    expect(result.success).toBe(false);
  });

  it("rejects an overlong name", () => {
    const result = productFormSchema.safeParse({ name: "x".repeat(201) });
    expect(result.success).toBe(false);
  });
});
