import { describe, expect, it } from "vitest";

import { deepMerge } from "./deepMerge";

describe("deepMerge", () => {
  it("uses base values when override is empty", () => {
    const base = { a: 1, nested: { x: "x", y: "y" } };
    const result = deepMerge(base, {});
    expect(result).toEqual(base);
  });

  it("replaces top-level primitives from override", () => {
    const base = { a: 1, b: 2 };
    const result = deepMerge(base, { a: 10 });
    expect(result).toEqual({ a: 10, b: 2 });
  });

  it("merges nested objects recursively", () => {
    const base = { nav: { home: "ホーム", drafts: "下書き一覧" } };
    const override = { nav: { drafts: "Drafts" } };
    const result = deepMerge(base, override);
    expect(result).toEqual({ nav: { home: "ホーム", drafts: "Drafts" } });
  });

  it("falls back to base when override is missing a nested key", () => {
    const base = { nav: { home: "ホーム", drafts: "下書き一覧" } };
    const override = { nav: { drafts: "Drafts" } };
    const result = deepMerge(base, override);
    expect(result.nav.home).toBe("ホーム");
  });

  it("skips undefined values in override", () => {
    const base = { a: 1, b: 2 };
    const result = deepMerge(base, { a: undefined });
    expect(result.a).toBe(1);
  });

  it("replaces arrays entirely (no concat)", () => {
    const base = { tags: ["a", "b"] };
    const result = deepMerge(base, { tags: ["c"] });
    expect(result.tags).toEqual(["c"]);
  });
});
