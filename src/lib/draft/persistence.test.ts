import { beforeEach, describe, expect, it } from "vitest";

import {
  ACTIVE_DRAFT_STORAGE_KEY,
  DRAFT_STORAGE_KEY,
  clearActiveDraft,
  clearDraft,
  readActiveDraft,
  readDraft,
  writeActiveDraft,
  writeDraft,
} from "./persistence";

describe("draft persistence", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
  });

  it("returns null when nothing is stored", () => {
    expect(readDraft()).toBeNull();
  });

  it("round-trips a draft", () => {
    const draft = {
      version: 1 as const,
      formData: { name: "Camera", brand: "Canon" },
      analysis: null,
      listing: null,
      style: "standard" as const,
      language: "ja",
      marketplaceProfile: "mercari",
      updatedAt: new Date().toISOString(),
    };
    writeDraft(draft);
    expect(readDraft()).toEqual(draft);
    expect(window.localStorage.getItem(DRAFT_STORAGE_KEY)).not.toBeNull();
  });

  it("round-trips active work in sessionStorage", () => {
    const draft = {
      version: 1 as const,
      formData: { name: "Seiko watch" },
      analysis: null,
      listing: null,
      style: "standard" as const,
      language: "ja",
      marketplaceProfile: "generic",
      updatedAt: new Date().toISOString(),
    };
    writeActiveDraft(draft);
    expect(readActiveDraft()).toEqual(draft);
    expect(window.sessionStorage.getItem(ACTIVE_DRAFT_STORAGE_KEY)).not.toBeNull();
    expect(window.localStorage.getItem(DRAFT_STORAGE_KEY)).toBeNull();
  });

  it("does not auto-read the legacy localStorage draft as active work", () => {
    writeDraft({
      version: 1,
      formData: { name: "Legacy product" },
      analysis: null,
      listing: null,
      style: "standard",
      language: "ja",
      marketplaceProfile: "generic",
      updatedAt: new Date().toISOString(),
    });
    expect(readActiveDraft()).toBeNull();
    expect(readDraft()?.formData.name).toBe("Legacy product");
  });

  it("clears only active work and preserves legacy draft and locale", () => {
    window.localStorage.setItem("meruquick.locale", "es");
    writeDraft({
      version: 1,
      formData: { name: "Legacy product" },
      analysis: null,
      listing: null,
      style: "standard",
      language: "ja",
      marketplaceProfile: "generic",
      updatedAt: new Date().toISOString(),
    });
    writeActiveDraft({
      version: 1,
      formData: { name: "Active product" },
      analysis: null,
      listing: null,
      style: "standard",
      language: "ja",
      marketplaceProfile: "generic",
      updatedAt: new Date().toISOString(),
    });

    clearActiveDraft();

    expect(readActiveDraft()).toBeNull();
    expect(readDraft()?.formData.name).toBe("Legacy product");
    expect(window.localStorage.getItem("meruquick.locale")).toBe("es");
  });

  it("clears the stored draft", () => {
    writeDraft({
      version: 1,
      formData: {},
      analysis: null,
      listing: null,
      style: "standard",
      language: "ja",
      marketplaceProfile: "generic",
      updatedAt: new Date().toISOString(),
    });
    clearDraft();
    expect(readDraft()).toBeNull();
  });

  it("ignores malformed JSON", () => {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, "not json");
    expect(readDraft()).toBeNull();
  });

  it("ignores unknown versions", () => {
    window.localStorage.setItem(
      DRAFT_STORAGE_KEY,
      JSON.stringify({ version: 99, formData: {} }),
    );
    expect(readDraft()).toBeNull();
  });
});
