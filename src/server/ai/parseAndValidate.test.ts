import { describe, expect, it, vi } from "vitest";
import { z } from "zod";

import { analyzeResultSchema } from "@/schemas/ai-analysis";

import {
  ParseAndValidateError,
  sanitizeRawPreview,
  parseAndValidate,
} from "./parseAndValidate";

const schema = z.object({
  title: z.string().min(1),
  count: z.number().int().nonnegative(),
});

const validAnalysis = {
  detectedProduct: {
    name: "Seiko watch",
    brand: "Seiko",
    model: null,
    category: "watch",
    color: "silver",
    size: null,
    condition: "good",
    includedItems: [],
    visibleDefects: [],
  },
  confidence: { product: 0.9, brand: 0.9, model: 0.5, condition: 0.7 },
  warnings: [],
  missingInformation: [],
  recommendedPhotos: [],
};

async function expectAnalysisIssue(
  mutate: (value: Record<string, unknown>) => void,
  expectedPath: string,
) {
  const value = structuredClone(validAnalysis) as unknown as Record<string, unknown>;
  mutate(value);
  try {
    await parseAndValidate(JSON.stringify(value), {
      schema: analyzeResultSchema,
      context: "OpenRouterProvider(analyze)",
    });
    expect.fail("should have thrown");
  } catch (error) {
    expect(error).toBeInstanceOf(ParseAndValidateError);
    if (!(error instanceof ParseAndValidateError)) return;
    expect(error.stage).toBe("validate");
    expect(error.issues.some(({ path }) => path === expectedPath)).toBe(true);
    expect(error.issues.every(({ message }) => message.length > 0)).toBe(true);
  }
}

describe("analysis schema diagnostics", () => {
  it("preserves the path for an invalid condition enum", async () => {
    await expectAnalysisIssue((value) => {
      (value.detectedProduct as Record<string, unknown>).condition = "used";
    }, "detectedProduct.condition");
  });

  it("preserves the path for a missing required field", async () => {
    await expectAnalysisIssue((value) => {
      delete (value.detectedProduct as Record<string, unknown>).brand;
    }, "detectedProduct.brand");
  });

  it("preserves the path when an array is null", async () => {
    await expectAnalysisIssue((value) => {
      (value.detectedProduct as Record<string, unknown>).includedItems = null;
    }, "detectedProduct.includedItems");
  });

  it("preserves the path when confidence is a string", async () => {
    await expectAnalysisIssue((value) => {
      (value.confidence as Record<string, unknown>).brand = "0.9";
    }, "confidence.brand");
  });

  it("preserves the path when confidence is outside 0-1", async () => {
    await expectAnalysisIssue((value) => {
      (value.confidence as Record<string, unknown>).condition = 1.2;
    }, "confidence.condition");
  });
});

describe("sanitizeRawPreview", () => {
  it("limits previews and removes base64 and secrets", () => {
    const preview = sanitizeRawPreview(
      JSON.stringify({
        apiKey: "super-secret-key",
        authorization: "Bearer another-secret",
        image: `data:image/jpeg;base64,${"a".repeat(2_000)}`,
        padding: "x".repeat(2_000),
      }),
    );
    expect(preview.length).toBeLessThanOrEqual(1_000);
    expect(preview).not.toContain("super-secret-key");
    expect(preview).not.toContain("another-secret");
    expect(preview).not.toContain("a".repeat(200));
    expect(preview).toContain("[base64 omitted]");
  });
});

describe("parseAndValidate", () => {
  it("returns the parsed value when given a valid object", async () => {
    const result = await parseAndValidate(
      { title: "ok", count: 3 },
      { schema, context: "test" },
    );
    expect(result).toEqual({ title: "ok", count: 3 });
  });

  it("parses a JSON string", async () => {
    const result = await parseAndValidate(
      '{"title":"ok","count":3}',
      { schema, context: "test" },
    );
    expect(result).toEqual({ title: "ok", count: 3 });
  });

  it("extracts JSON from a Markdown code fence", async () => {
    const result = await parseAndValidate(
      "```json\n{\"title\":\"ok\",\"count\":3}\n```",
      { schema, context: "test" },
    );
    expect(result).toEqual({ title: "ok", count: 3 });
  });

  it("extracts JSON surrounded by prose", async () => {
    const result = await parseAndValidate(
      'Sure! Here you go:\n{"title":"ok","count":3}\nLet me know!',
      { schema, context: "test" },
    );
    expect(result).toEqual({ title: "ok", count: 3 });
  });

  it("throws ParseAndValidateError on invalid JSON", async () => {
    await expect(
      parseAndValidate("not json", { schema, context: "analyze" }),
    ).rejects.toBeInstanceOf(ParseAndValidateError);
  });

  it("rejects empty input", async () => {
    await expect(
      parseAndValidate(null, { schema, context: "analyze" }),
    ).rejects.toBeInstanceOf(ParseAndValidateError);
    await expect(
      parseAndValidate("", { schema, context: "analyze" }),
    ).rejects.toBeInstanceOf(ParseAndValidateError);
  });

  it("rejects non-string non-object input", async () => {
    await expect(
      parseAndValidate(42, { schema, context: "analyze" }),
    ).rejects.toBeInstanceOf(ParseAndValidateError);
  });

  it("throws with structured issues when validation fails (no repair)", async () => {
    try {
      await parseAndValidate(
        { title: "", count: -1 },
        { schema, context: "analyze" },
      );
      expect.fail("should have thrown");
    } catch (err) {
      expect(err).toBeInstanceOf(ParseAndValidateError);
      if (!(err instanceof ParseAndValidateError)) return;
      expect(err.stage).toBe("validate");
      expect(err.context).toBe("analyze");
      expect(err.issues.length).toBeGreaterThan(0);
    }
  });

  it("calls repair once when first validation fails; returns repaired value", async () => {
    const repair = vi.fn(async () => ({ title: "fixed", count: 5 }));
    const result = await parseAndValidate(
      { title: "", count: 0 },
      { schema, context: "analyze", repair },
    );
    expect(repair).toHaveBeenCalledTimes(1);
    expect(result).toEqual({ title: "fixed", count: 5 });
  });

  it("throws if repair also returns invalid data", async () => {
    const repair = vi.fn(async () => ({ title: "still bad" }));
    try {
      await parseAndValidate(
        { title: "", count: 0 },
        { schema, context: "analyze", repair },
      );
      expect.fail("should have thrown");
    } catch (err) {
      expect(err).toBeInstanceOf(ParseAndValidateError);
      if (!(err instanceof ParseAndValidateError)) return;
      expect(err.stage).toBe("validate");
      expect(err.issues.length).toBeGreaterThan(0);
    }
  });

  it("throws if repair callback itself throws", async () => {
    const repair = vi.fn(async () => {
      throw new Error("upstream blew up");
    });
    try {
      await parseAndValidate(
        { title: "", count: 0 },
        { schema, context: "analyze", repair },
      );
      expect.fail("should have thrown");
    } catch (err) {
      expect(err).toBeInstanceOf(ParseAndValidateError);
      if (!(err instanceof ParseAndValidateError)) return;
      expect(err.stage).toBe("repair");
      expect(err.message).toMatch(/upstream blew up/);
    }
  });
});
