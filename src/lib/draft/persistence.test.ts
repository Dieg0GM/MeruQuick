import { beforeEach, describe, expect, it } from "vitest";

import { clearDraft, DRAFT_STORAGE_KEY, readDraft, writeDraft } from "./persistence";

describe("draft persistence", () => {
  beforeEach(() => {
    window.localStorage.clear();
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
