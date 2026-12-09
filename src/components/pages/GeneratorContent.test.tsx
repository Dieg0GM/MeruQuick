import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import {
  ACTIVE_DRAFT_STORAGE_KEY,
  DRAFT_STORAGE_KEY,
  type PersistedDraft,
} from "@/lib/draft/persistence";

import { GeneratorContent } from "./GeneratorContent";

vi.mock("@/components/common/ErrorState", () => ({
  ErrorState: ({ message, onRetry }: { message: string; onRetry: () => void }) => (
    <div><span>{message}</span><button onClick={onRetry}>retry</button></div>
  ),
}));
vi.mock("@/components/common/IconBadge", () => ({ IconBadge: ({ children }: { children: React.ReactNode }) => <>{children}</> }));
vi.mock("@/components/common/LoadingState", () => ({ LoadingState: ({ label }: { label: string }) => <div>{label}</div> }));
vi.mock("@/components/common/PageHeader", () => ({ PageHeader: ({ actions }: { actions: React.ReactNode }) => <header>{actions}</header> }));
vi.mock("@/components/common/Section", () => ({ Section: ({ children }: { children: React.ReactNode }) => <section>{children}</section> }));
vi.mock("@/components/layout/PageContainer", () => ({ PageContainer: ({ children }: { children: React.ReactNode }) => <main>{children}</main> }));

vi.mock("@/components/generator/ImageUploader", () => ({
  ImageUploader: ({ onAdd }: { onAdd: (images: Array<Record<string, unknown>>) => void }) => (
    <button onClick={() => onAdd([{ id: "new-image", file: new File(["watch"], "watch.jpg", { type: "image/jpeg" }), previewUrl: "blob:new" }])}>add-image</button>
  ),
}));
vi.mock("@/components/generator/ImageGallery", () => ({ ImageGallery: ({ images }: { images: unknown[] }) => <div>images:{images.length}</div> }));
vi.mock("@/components/generator/ProductForm", () => ({
  ProductForm: ({ defaultValues, analysis, resetVersion }: { defaultValues: { name?: string }; analysis?: { detectedProduct?: { brand?: string | null } } | null; resetVersion: number }) => (
    <div>
      <span>form:{defaultValues.name ?? "empty"}</span>
      <span>suggestion:{analysis?.detectedProduct?.brand ?? "none"}</span>
      <span>reset:{resetVersion}</span>
    </div>
  ),
}));
vi.mock("@/components/generator/DetectedProductEditor", () => ({ DetectedProductEditor: ({ value }: { value: { brand?: string | null } }) => <div>detected:{value.brand}</div> }));
vi.mock("@/components/generator/ListingPreview", () => ({ ListingPreview: () => <div>old-listing</div> }));
vi.mock("@/components/generator/LanguageSelector", () => ({ LanguageSelector: () => null }));
vi.mock("@/components/generator/MarketplaceProfileSelector", () => ({ MarketplaceProfileSelector: () => null }));
vi.mock("@/components/generator/StyleSelector", () => ({ StyleSelector: () => null }));
vi.mock("@/components/generator/WarningsPanel", () => ({ WarningsPanel: () => null }));

vi.mock("@/lib/images/readAsDataUrl", () => ({ readFileAsDataUrl: vi.fn(async () => "data:image/jpeg;base64,d2F0Y2g=") }));
vi.mock("@/lib/marketplaces/profiles", () => ({ isMarketplaceProfileId: () => true }));
vi.mock("@/lib/i18n", () => ({
  useLocale: () => ({
    messages: {
      nav: { generator: "Generator" },
      common: {},
      generator: new Proxy({
        newProduct: "Create new product",
        confirmNewProduct: "Discard the current work and create a new product?",
        newProductIrreversible: "This action cannot be undone.",
        restoreLegacyDraft: "Restore previous draft",
        analyzeButton: "Analyze",
        analyzing: "Analyzing",
        errorAnalyze: "Analysis failed",
      }, { get: (target, key: string) => target[key as keyof typeof target] ?? key }),
    },
  }),
}));

vi.mock("@/features/generator/useAnalyzeFlow", async () => {
  const React = await import("react");
  return {
    useAnalyzeFlow: () => {
      const [status, setStatus] = React.useState("idle");
      const [error, setError] = React.useState<string | null>(null);
      const reset = React.useCallback(() => { setStatus("idle"); setError(null); }, []);
      const run = React.useCallback(async () => {
        setStatus("loading");
        setError(null);
        await Promise.resolve();
        setStatus("error");
        setError("analysis failed");
        return null;
      }, []);
      return { status, error, data: null, reset, run };
    },
  };
});

vi.mock("@/features/generator/useGenerateFlow", async () => {
  const React = await import("react");
  return { useGenerateFlow: () => {
    const [status, setStatus] = React.useState("idle");
    const reset = React.useCallback(() => setStatus("idle"), []);
    return { status, error: null, data: null, reset, run: vi.fn() };
  } };
});
vi.mock("@/features/generator/useRegenerateFlow", async () => {
  const React = await import("react");
  return { useRegenerateFlow: () => {
    const [status, setStatus] = React.useState("idle");
    const reset = React.useCallback(() => setStatus("idle"), []);
    return { status, error: null, data: null, reset, run: vi.fn() };
  } };
});

const previousDraft: PersistedDraft = {
  version: 1,
  formData: { name: "Manual watch name" },
  analysis: {
    detectedProduct: {
      name: "Old phone",
      brand: "OldBrand",
      model: null,
      category: "phone",
      color: null,
      size: null,
      condition: "good",
      includedItems: [],
      visibleDefects: [],
    },
    confidence: { product: 0.9, brand: 0.9, model: 0.5, condition: 0.8 },
    warnings: [],
    missingInformation: [],
    recommendedPhotos: [],
  },
  listing: {
    title: "Old listing",
    description: "Old description",
    keywords: ["old"],
    style: "standard",
    language: "ja",
    marketplaceProfile: "generic",
  },
  style: "standard",
  language: "ja",
  marketplaceProfile: "generic",
  updatedAt: new Date().toISOString(),
};

describe("GeneratorContent active product state", () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    vi.spyOn(window, "confirm").mockReturnValue(true);
    Object.defineProperty(URL, "revokeObjectURL", { configurable: true, value: vi.fn() });
  });

  it("invalidates old analysis and listing when images change and keeps manual form after failure", async () => {
    window.sessionStorage.setItem(ACTIVE_DRAFT_STORAGE_KEY, JSON.stringify(previousDraft));
    render(<GeneratorContent />);

    expect(await screen.findByText("detected:OldBrand")).toBeInTheDocument();
    expect(screen.getByText("old-listing")).toBeInTheDocument();
    fireEvent.click(screen.getByText("add-image"));

    expect(screen.queryByText("detected:OldBrand")).not.toBeInTheDocument();
    expect(screen.queryByText("old-listing")).not.toBeInTheDocument();
    expect(screen.getByText("suggestion:none")).toBeInTheDocument();
    expect(screen.getByText("form:Manual watch name")).toBeInTheDocument();
    expect(screen.getByText("images:1")).toBeInTheDocument();

    fireEvent.click(screen.getByText("Analyze"));
    expect(await screen.findByText("analysis failed")).toBeInTheDocument();
    expect(screen.queryByText("detected:OldBrand")).not.toBeInTheDocument();
    expect(screen.queryByText("old-listing")).not.toBeInTheDocument();
    expect(screen.getByText("images:1")).toBeInTheDocument();
    expect(screen.getByText("form:Manual watch name")).toBeInTheDocument();
  });

  it("creates a clean product without deleting locale or the legacy draft", async () => {
    window.sessionStorage.setItem(ACTIVE_DRAFT_STORAGE_KEY, JSON.stringify(previousDraft));
    window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(previousDraft));
    window.localStorage.setItem("meruquick.locale", "es");
    render(<GeneratorContent />);

    expect(await screen.findByText("form:Manual watch name")).toBeInTheDocument();
    const resetBefore = screen.getByText(/^reset:/).textContent;
    fireEvent.click(screen.getByText("Create new product"));

    await waitFor(() => expect(screen.getByText("form:empty")).toBeInTheDocument());
    expect(screen.getByText(/^reset:/).textContent).not.toBe(resetBefore);
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    expect(window.sessionStorage.getItem(ACTIVE_DRAFT_STORAGE_KEY)).toBeNull();
    expect(window.localStorage.getItem(DRAFT_STORAGE_KEY)).toBe(JSON.stringify(previousDraft));
    expect(window.localStorage.getItem("meruquick.locale")).toBe("es");
  });
});
