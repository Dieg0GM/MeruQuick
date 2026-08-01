import { describe, expect, it } from "vitest";

import {
  estimateCost,
  getModelRate,
  MODEL_RATES,
  rateKey,
} from "./cost";

describe("rateKey", () => {
  it("lowercases provider and concatenates with model", () => {
    expect(rateKey("Gemini", "gemini-2.5-flash")).toBe(
      "gemini:gemini-2.5-flash",
    );
    expect(rateKey("OpenRouter", "anthropic/claude-sonnet-4.6")).toBe(
      "openrouter:anthropic/claude-sonnet-4.6",
    );
  });
});

describe("getModelRate", () => {
  it("returns the rate for a known (provider, model)", () => {
    const rate = getModelRate("gemini", "gemini-2.5-flash");
    expect(rate).toBeDefined();
    expect(rate?.inputPer1MUsd).toBe(MODEL_RATES["gemini:gemini-2.5-flash"]?.inputPer1MUsd);
  });

  it("returns undefined for an unknown model", () => {
    expect(getModelRate("gemini", "totally-fake-model")).toBeUndefined();
  });
});

describe("estimateCost", () => {
  it("computes USD and JPY for a Gemini call", () => {
    const estimate = estimateCost("gemini", "gemini-2.5-flash", 1000, 500);
    // 1k * 0.3 / 1M + 500 * 2.5 / 1M = 0.0003 + 0.00125 = 0.00155
    expect(estimate.costUsd).toBeCloseTo(0.00155, 6);
    // 0.00155 * 155 = 0.24025 → rounded to 0.24
    expect(estimate.costJpy).toBeCloseTo(0.24, 2);
    expect(estimate.inputTokens).toBe(1000);
    expect(estimate.outputTokens).toBe(500);
  });

  it("resolves gemini-flash-latest to the 2.5-flash rate", () => {
    const alias = estimateCost("gemini", "gemini-flash-latest", 1000, 500);
    const canonical = estimateCost("gemini", "gemini-2.5-flash", 1000, 500);
    expect(alias.costUsd).toBeCloseTo(canonical.costUsd, 6);
  });

  it("computes USD and JPY for an OpenRouter Claude call", () => {
    const estimate = estimateCost(
      "openrouter",
      "anthropic/claude-3-5-sonnet-20241022",
      2000,
      1000,
    );
    // 2k * 3 / 1M + 1k * 15 / 1M = 0.006 + 0.015 = 0.021 USD
    expect(estimate.costUsd).toBeCloseTo(0.021, 6);
    // 0.021 USD * 155 = 3.255 JPY (rounded to 2dp; due to
    // floating point the rounded value is 3.25 or 3.26).
    expect(estimate.costJpy).toBeGreaterThanOrEqual(3.25);
    expect(estimate.costJpy).toBeLessThanOrEqual(3.26);
  });

  it("returns zero cost for an unknown model (without throwing)", () => {
    const estimate = estimateCost("gemini", "unknown-model", 1000, 500);
    expect(estimate.costUsd).toBe(0);
    expect(estimate.costJpy).toBe(0);
    expect(estimate.inputTokens).toBe(1000);
    expect(estimate.outputTokens).toBe(500);
  });

  it("supports custom USD→JPY rate", () => {
    const estimate = estimateCost(
      "gemini",
      "gemini-2.5-flash",
      1000,
      500,
      { usdToJpy: 200 },
    );
    expect(estimate.costUsd).toBeCloseTo(0.00155, 6);
    // 0.00155 * 200 = 0.31
    expect(estimate.costJpy).toBeCloseTo(0.31, 2);
  });

  it("throws on negative input tokens", () => {
    expect(() => estimateCost("gemini", "gemini-2.5-flash", -1, 0)).toThrow(
      /inputTokens/,
    );
  });

  it("throws on negative output tokens", () => {
    expect(() => estimateCost("gemini", "gemini-2.5-flash", 0, -1)).toThrow(
      /outputTokens/,
    );
  });

  it("throws on non-finite values", () => {
    expect(() =>
      estimateCost("gemini", "gemini-2.5-flash", Number.NaN, 0),
    ).toThrow(/inputTokens/);
    expect(() =>
      estimateCost("gemini", "gemini-2.5-flash", 0, Number.POSITIVE_INFINITY),
    ).toThrow(/outputTokens/);
  });

  it("handles zero tokens (zero cost)", () => {
    const estimate = estimateCost("gemini", "gemini-2.5-flash", 0, 0);
    expect(estimate.costUsd).toBe(0);
    expect(estimate.costJpy).toBe(0);
  });
});
