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

  it("accepts valid optional hashtags (5 to 8 tags starting with #)", () => {
    const result = listingResultSchema.safeParse({
      title: "SONY α7C II ミラーレス一眼",
      description: "美品のソニーミラーレスカメラです。",
      keywords: ["SONY", "ミラーレス"],
      hashtags: ["#ソニー", "#α7CII", "#美品", "#匿名配送", "#即購入OK"],
      style: "standard",
      language: "ja",
      marketplaceProfile: "mercari",
    });
    expect(result.success).toBe(true);
  });

  it("rejects hashtags missing leading # or containing spaces", () => {
    const missingHash = listingResultSchema.safeParse({
      title: "t",
      description: "d",
      keywords: ["a"],
      hashtags: ["ソニー", "#美品", "#匿名配送", "#即購入OK", "#送料無料"],
      style: "standard",
      language: "ja",
      marketplaceProfile: "mercari",
    });
    expect(missingHash.success).toBe(false);

    const withSpace = listingResultSchema.safeParse({
      title: "t",
      description: "d",
      keywords: ["a"],
      hashtags: ["#ソニー カメラ", "#美品", "#匿名配送", "#即購入OK", "#送料無料"],
      style: "standard",
      language: "ja",
      marketplaceProfile: "mercari",
    });
    expect(withSpace.success).toBe(false);
  });

  it("rejects hashtags arrays outside 5 to 8 items", () => {
    const tooFew = listingResultSchema.safeParse({
      title: "t",
      description: "d",
      keywords: ["a"],
      hashtags: ["#ソニー", "#美品", "#匿名配送", "#即購入OK"],
      style: "standard",
      language: "ja",
      marketplaceProfile: "mercari",
    });
    expect(tooFew.success).toBe(false);

    const tooMany = listingResultSchema.safeParse({
      title: "t",
      description: "d",
      keywords: ["a"],
      hashtags: [
        "#タグ1",
        "#タグ2",
        "#タグ3",
        "#タグ4",
        "#タグ5",
        "#タグ6",
        "#タグ7",
        "#タグ8",
        "#タグ9",
      ],
      style: "standard",
      language: "ja",
      marketplaceProfile: "mercari",
    });
    expect(tooMany.success).toBe(false);
  });
});
