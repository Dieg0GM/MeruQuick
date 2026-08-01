import { describe, expect, it, vi } from "vitest";
import { z } from "zod";

import {
  ParseAndValidateError,
  parseAndValidate,
} from "./parseAndValidate";

const schema = z.object({
  title: z.string().min(1),
  count: z.number().int().nonnegative(),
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
