import type { AnalyzeResult } from "@/schemas/ai-analysis";
import type { ListingResult, Style } from "@/schemas/ai-generation";
import type { ProductFormData } from "@/schemas/product";

/**
 * Shape of the draft metadata persisted to localStorage. Images
 * are not included: Phase 2 keeps the File objects in React
 * state only. The user must re-upload after a reload.
 */
export interface PersistedDraft {
  version: 1;
  formData: ProductFormData;
  analysis: AnalyzeResult | null;
  listing: ListingResult | null;
  style: Style;
  language: string;
  marketplaceProfile: string;
  updatedAt: string;
}

export const DRAFT_STORAGE_KEY = "meruquick.generator.draft";

export function readDraft(): PersistedDraft | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(DRAFT_STORAGE_KEY);
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "version" in parsed &&
      (parsed as { version: unknown }).version === 1
    ) {
      return parsed as PersistedDraft;
    }
    return null;
  } catch {
    return null;
  }
}

export function writeDraft(draft: PersistedDraft): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Quota or private mode: ignore.
  }
}

export function clearDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch {
    // ignore
  }
}
