import { describe, expect, it } from "vitest";

import { listingResultSchema } from "./ai-generation";

describe("listingResultSchema", () => {
  it("accepts a valid listing", () => {
    const result = listingResultSchema.safeParse({
      title: "Canon AE-1 フィルムカメラ",
      description: "クラシックな Canon AE-1 です。",
      keywords: ["Canon", "AE-1", "フィルムカメラ"],
      style: "standard",
      language: "ja",
      marketplaceProfile: "generic",
    });
    expect(result.success).toBe(true);
  });

  it("rejects an empty title", () => {
    const result = listingResultSchema.safeParse({
      title: "",
      description: "d",
      keywords: ["a"],
      style: "standard",
      language: "ja",
      marketplaceProfile: "generic",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an unknown style", () => {
    const result = listingResultSchema.safeParse({
      title: "t",
      description: "d",
      keywords: ["a"],
      style: "shouty",
      language: "ja",
      marketplaceProfile: "generic",
    });
    expect(result.success).toBe(false);
  });

  it("rejects an empty keywords array", () => {
    const result = listingResultSchema.safeParse({
      title: "t",
      description: "d",
      keywords: [],
      style: "standard",
      language: "ja",
      marketplaceProfile: "generic",
    });
    expect(result.success).toBe(false);
  });
});
