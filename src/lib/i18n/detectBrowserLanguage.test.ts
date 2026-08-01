import { describe, expect, it } from "vitest";

import { detectBrowserLanguage } from "./detectBrowserLanguage";

describe("detectBrowserLanguage", () => {
  it("returns the matching supported locale", () => {
    expect(detectBrowserLanguage("ja-JP")).toBe("ja");
    expect(detectBrowserLanguage("en-US")).toBe("en");
    expect(detectBrowserLanguage("es-ES")).toBe("es");
  });

  it("handles bare language tags", () => {
    expect(detectBrowserLanguage("ja")).toBe("ja");
    expect(detectBrowserLanguage("es")).toBe("es");
  });

  it("uses the first match from a priority list", () => {
    expect(detectBrowserLanguage(["fr-FR", "en-GB", "ja"])).toBe("en");
  });

  it("returns null for unsupported languages", () => {
    expect(detectBrowserLanguage("fr-FR")).toBeNull();
    expect(detectBrowserLanguage("de")).toBeNull();
  });

  it("returns null for null / undefined / empty", () => {
    expect(detectBrowserLanguage(null)).toBeNull();
    expect(detectBrowserLanguage(undefined)).toBeNull();
    expect(detectBrowserLanguage("")).toBeNull();
    expect(detectBrowserLanguage([])).toBeNull();
  });

  it("ignores invalid entries and falls back to the next one", () => {
    expect(detectBrowserLanguage([null as unknown as string, "es-MX"])).toBe(
      "es",
    );
  });
});
