import { describe, expect, it } from "vitest";

import { getByDotKey } from "./dotKey";

describe("getByDotKey", () => {
  const source = {
    appName: "MeruQuick",
    nav: { home: "Home", drafts: { label: "Drafts" } },
  };

  it("reads top-level keys", () => {
    expect(getByDotKey(source, "appName")).toBe("MeruQuick");
  });

  it("reads nested keys", () => {
    expect(getByDotKey(source, "nav.home")).toBe("Home");
  });

  it("reads deeply nested keys", () => {
    expect(getByDotKey(source, "nav.drafts.label")).toBe("Drafts");
  });

  it("returns undefined for missing keys", () => {
    expect(getByDotKey(source, "nav.missing")).toBeUndefined();
  });

  it("returns undefined when a segment is not an object", () => {
    expect(getByDotKey(source, "appName.foo")).toBeUndefined();
  });

  it("returns undefined for empty path", () => {
    expect(getByDotKey(source, "")).toBeUndefined();
  });
});
