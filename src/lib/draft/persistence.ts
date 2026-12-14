import type { ShippingMethodId } from "@/lib/pricing/mercariCalculator";
import type { AnalyzeResult } from "@/schemas/ai-analysis";
import type { ListingResult, Style } from "@/schemas/ai-generation";
import type { ProductFormData } from "@/schemas/product";

/**
 * Shape of the draft metadata persisted for an active session or
 * an explicitly saved legacy draft. Images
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
  /** Template state — optional for backward compatibility */
  selectedTemplateId?: string;
  templateAnswers?: Record<string, string>;
  /** Calculator state — optional for backward compatibility */
  shippingId?: ShippingMethodId;
  costPrice?: number;
}

export const DRAFT_STORAGE_KEY = "meruquick.generator.draft";
export const ACTIVE_DRAFT_STORAGE_KEY = "meruquick.generator.activeDraft";

function parseDraft(raw: string | null): PersistedDraft | null {
  if (!raw) return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "version" in parsed &&
      (parsed as { version: unknown }).version === 1
    ) {
      return parsed as PersistedDraft;
    }
  } catch {
    // Ignore malformed or inaccessible stored data.
  }
  return null;
}

export function readActiveDraft(): PersistedDraft | null {
  if (typeof window === "undefined") return null;
  try {
    return parseDraft(window.sessionStorage.getItem(ACTIVE_DRAFT_STORAGE_KEY));
  } catch {
    return null;
  }
}

export function writeActiveDraft(draft: PersistedDraft): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(ACTIVE_DRAFT_STORAGE_KEY, JSON.stringify(draft));
  } catch {
    // Quota or private mode: ignore.
  }
}

export function clearActiveDraft(): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(ACTIVE_DRAFT_STORAGE_KEY);
  } catch {
    // ignore
  }
}

/** Read the pre-sessionStorage draft without restoring it automatically. */
export function readDraft(): PersistedDraft | null {
  if (typeof window === "undefined") return null;
  try {
    return parseDraft(window.localStorage.getItem(DRAFT_STORAGE_KEY));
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
