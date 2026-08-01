"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import ImageSearchRoundedIcon from "@mui/icons-material/ImageSearchRounded";
import PhotoLibraryRoundedIcon from "@mui/icons-material/PhotoLibraryRounded";
import {
  Box,
  Button,
  CircularProgress,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react";

import { ErrorState } from "@/components/common/ErrorState";
import { IconBadge } from "@/components/common/IconBadge";
import { LoadingState } from "@/components/common/LoadingState";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { DetectedProductEditor } from "@/components/generator/DetectedProductEditor";
import { ImageGallery } from "@/components/generator/ImageGallery";
import { ImageUploader, type UploadedImage } from "@/components/generator/ImageUploader";
import { LanguageSelector, type OutputLanguage } from "@/components/generator/LanguageSelector";
import { ListingPreview } from "@/components/generator/ListingPreview";
import { readFileAsDataUrl } from "@/lib/images/readAsDataUrl";
import { MarketplaceProfileSelector } from "@/components/generator/MarketplaceProfileSelector";
import { ProductForm } from "@/components/generator/ProductForm";
import { StyleSelector } from "@/components/generator/StyleSelector";
import { WarningsPanel } from "@/components/generator/WarningsPanel";
import { PageContainer } from "@/components/layout/PageContainer";
import { useAnalyzeFlow } from "@/features/generator/useAnalyzeFlow";
import { useGenerateFlow } from "@/features/generator/useGenerateFlow";
import { useRegenerateFlow } from "@/features/generator/useRegenerateFlow";
import {
  clearDraft,
  readDraft,
  writeDraft,
  type PersistedDraft,
} from "@/lib/draft/persistence";
import { useLocale } from "@/lib/i18n";
import { isMarketplaceProfileId } from "@/lib/marketplaces/profiles";
import type { AnalyzeResult } from "@/schemas/ai-analysis";
import type {
  ListingResult,
  Style,
} from "@/schemas/ai-generation";
import type { ProductFormData } from "@/schemas/product";

const DEFAULT_STYLE: Style = "standard";
const DEFAULT_LANGUAGE: OutputLanguage = "ja";
const DEFAULT_MARKETPLACE = "generic";

function buildDraftSnapshot(args: {
  formData: ProductFormData;
  analysis: AnalyzeResult | null;
  listing: ListingResult | null;
  style: Style;
  language: string;
  marketplaceProfile: string;
}): PersistedDraft {
  return {
    version: 1,
    formData: args.formData,
    analysis: args.analysis,
    listing: args.listing,
    style: args.style,
    language: args.language,
    marketplaceProfile: args.marketplaceProfile,
    updatedAt: new Date().toISOString(),
  };
}

export function GeneratorContent() {
  const { messages } = useLocale();
  const analyzeFlow = useAnalyzeFlow();
  const generateFlow = useGenerateFlow();
  const regenerateFlow = useRegenerateFlow();

  // ---- Image list (in-memory only, not persisted) ----
  const [images, setImages] = useState<UploadedImage[]>([]);
  // Release blob URLs when images are removed/unmounted.
  useEffect(() => {
    return () => {
      for (const img of images) URL.revokeObjectURL(img.previewUrl);
    };
    // We only want to revoke on unmount, not on every change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- Persisted draft state ----
  const [formData, setFormData] = useState<ProductFormData>({});
  const [analysis, setAnalysis] = useState<AnalyzeResult | null>(null);
  const [listing, setListing] = useState<ListingResult | null>(null);
  const [style, setStyle] = useState<Style>(DEFAULT_STYLE);
  const [language, setLanguage] = useState<string>(DEFAULT_LANGUAGE);
  const [marketplaceProfile, setMarketplaceProfile] = useState<string>(
    DEFAULT_MARKETPLACE,
  );
  const [regenTarget, setRegenTarget] = useState<
    "title" | "description" | "keywords" | null
  >(null);
  const [snackOpen, setSnackOpen] = useState(false);

  // ---- Restore from localStorage on mount ----
  useEffect(() => {
    const draft = readDraft();
    if (!draft) return;
    // Standard localStorage-restore pattern. Each setState is
    // necessary; the rule is overzealous for one-time hydration.
    /* eslint-disable react-hooks/set-state-in-effect */
    setFormData(draft.formData);
    setAnalysis(draft.analysis);
    setListing(draft.listing);
    setStyle(draft.style);
    setLanguage(draft.language);
    setMarketplaceProfile(
      isMarketplaceProfileId(draft.marketplaceProfile)
        ? draft.marketplaceProfile
        : DEFAULT_MARKETPLACE,
    );
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // ---- Auto-persist on any state change (debounced) ----
  useEffect(() => {
    const handle = window.setTimeout(() => {
      writeDraft(
        buildDraftSnapshot({
          formData,
          analysis,
          listing,
          style,
          language,
          marketplaceProfile,
        }),
      );
    }, 400);
    return () => window.clearTimeout(handle);
  }, [formData, analysis, listing, style, language, marketplaceProfile]);

  // ---- Image handlers ----
  const handleAddImages = useCallback((next: UploadedImage[]) => {
    setImages((prev) => [...prev, ...next]);
  }, []);

  const handleRemoveImage = useCallback((id: string) => {
    setImages((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  }, []);

  const handleMoveImage = useCallback(
    (id: string, direction: "up" | "down") => {
      setImages((prev) => {
        const idx = prev.findIndex((i) => i.id === id);
        if (idx === -1) return prev;
        const targetIdx = idx + (direction === "up" ? -1 : 1);
        if (targetIdx < 0 || targetIdx >= prev.length) return prev;
        const copy = prev.slice();
        const item = copy[idx];
        if (!item) return prev;
        copy.splice(idx, 1);
        copy.splice(targetIdx, 0, item);
        return copy;
      });
    },
    [],
  );

  // ---- Analyze ----
  const handleAnalyze = useCallback(async () => {
    if (images.length === 0) return;
    // Fase 3 (no Supabase): the server cannot read blob: URLs
    // because they are scoped to the browser that created them.
    // Convert each File to a data: URL so the server's
    // loadImage can resolve it. Replaced in Fase 4 by a direct
    // upload to Storage (D-023, D-031).
    const storagePaths = await Promise.all(
      images.map((i) => readFileAsDataUrl(i.file)),
    );
    const result = await analyzeFlow.run({
      storagePaths,
      formData,
      marketplaceProfile,
    });
    if (result) {
      setAnalysis(result);
      setListing(null);
    }
  }, [analyzeFlow, images, formData, marketplaceProfile]);

  // ---- Generate ----
  const handleGenerate = useCallback(async () => {
    if (!analysis) return;
    const result = await generateFlow.run({
      analysis,
      style,
      language,
      marketplaceProfile,
    });
    if (result) setListing(result);
  }, [analysis, generateFlow, style, language, marketplaceProfile]);

  // ---- Regenerate ----
  const handleRegenerate = useCallback(
    async (target: "title" | "description" | "keywords" | "all") => {
      if (!analysis || !listing) return;
      setRegenTarget(target === "all" ? null : target);
      const result = await regenerateFlow.run({
        analysis,
        currentListing: listing,
        target,
        style,
        language,
        marketplaceProfile,
      });
      if (result) setListing(result);
      setRegenTarget(null);
    },
    [analysis, listing, regenerateFlow, style, language, marketplaceProfile],
  );

  // ---- Clear all ----
  const handleClear = useCallback(() => {
    if (typeof window !== "undefined") {
      const ok = window.confirm(messages.generator.confirmClear);
      if (!ok) return;
    }
    for (const img of images) URL.revokeObjectURL(img.previewUrl);
    setImages([]);
    setFormData({});
    setAnalysis(null);
    setListing(null);
    setStyle(DEFAULT_STYLE);
    setLanguage(DEFAULT_LANGUAGE);
    setMarketplaceProfile(DEFAULT_MARKETPLACE);
    clearDraft();
  }, [images, messages.generator.confirmClear]);

  // ---- Save draft (manual trigger) ----
  const handleSaveDraft = useCallback(() => {
    writeDraft(
      buildDraftSnapshot({
        formData,
        analysis,
        listing,
        style,
        language,
        marketplaceProfile,
      }),
    );
    setSnackOpen(true);
  }, [formData, analysis, listing, style, language, marketplaceProfile]);

  const analyzing = analyzeFlow.status === "loading";
  const generating = generateFlow.status === "loading";
  const regenerating = regenerateFlow.status === "loading";
  const hasImages = images.length > 0;

  const canAnalyze = useMemo(
    () => hasImages && !analyzing && !generating,
    [hasImages, analyzing, generating],
  );
  const canGenerate = useMemo(
    () => analysis !== null && !analyzing && !generating,
    [analysis, analyzing, generating],
  );

  return (
    <PageContainer maxWidth="lg">
      <PageHeader
        eyebrow={messages.generator.pageEyebrow}
        title={messages.nav.generator}
        description={messages.generator.pageDescription}
        actions={
          <Button
            variant="outlined"
            color="primary"
            size="small"
            onClick={handleClear}
            disabled={analyzing || generating}
          >
            {messages.generator.clearAll}
          </Button>
        }
      />

      <Box
        sx={{
          display: "grid",
          gap: 3,
          gridTemplateColumns: { xs: "1fr", md: "minmax(0, 5fr) minmax(0, 7fr)" },
        }}
      >
        <Stack spacing={3}>
          <Section
            eyebrow={messages.generator.imagesEyebrow}
            title={messages.generator.imagesTitle}
            description={messages.generator.imagesDescription}
            actions={
              <IconBadge tone="primary" size="sm" shape="rounded">
                <PhotoLibraryRoundedIcon sx={{ fontSize: 16 }} />
              </IconBadge>
            }
          >
            <Stack spacing={2.5}>
              <ImageUploader
                images={images}
                onAdd={handleAddImages}
                disabled={analyzing || generating}
              />
              <ImageGallery
                images={images}
                onRemove={handleRemoveImage}
                onMove={handleMoveImage}
              />
              <Stack
                direction="row"
                spacing={1}
                sx={{ justifyContent: "flex-end" }}
              >
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={handleAnalyze}
                  disabled={!canAnalyze}
                  startIcon={
                    analyzing ? (
                      <CircularProgress
                        size={14}
                        thickness={5}
                        sx={{ color: "common.white" }}
                      />
                    ) : (
                      <ImageSearchRoundedIcon fontSize="small" />
                    )
                  }
                  sx={{ minWidth: 200 }}
                >
                  {analyzing
                    ? messages.generator.analyzing
                    : messages.generator.analyzeButton}
                </Button>
              </Stack>
              {analyzeFlow.error ? (
                <ErrorState
                  message={
                    analyzeFlow.error || messages.generator.errorAnalyze
                  }
                  onRetry={handleAnalyze}
                />
              ) : null}
            </Stack>
          </Section>

          <Section
            eyebrow={messages.generator.formEyebrow}
            title={messages.generator.formTitle}
            description={messages.generator.formDescription}
          >
            <ProductForm
              defaultValues={formData}
              onChange={setFormData}
              disabled={analyzing || generating}
            />
          </Section>
        </Stack>

        <Stack spacing={3}>
          <Section
            eyebrow={messages.generator.detectedEyebrow}
            title={messages.generator.detectedTitle}
            description={messages.generator.detectedDescription}
            actions={
              analysis ? (
                <IconBadge tone="success" size="sm">
                  <ImageSearchRoundedIcon sx={{ fontSize: 14 }} />
                </IconBadge>
              ) : null
            }
          >
            {analyzing ? (
              <LoadingState
                label={messages.generator.analyzing}
                size={28}
              />
            ) : analysis ? (
              <Stack spacing={2.5}>
                <DetectedProductEditor
                  value={analysis.detectedProduct}
                  onChange={(next) =>
                    setAnalysis({ ...analysis, detectedProduct: next })
                  }
                  disabled={generating}
                />
                <WarningsPanel result={analysis} />
              </Stack>
            ) : (
              <EmptyAnalysis messages={messages} />
            )}
          </Section>

          <Section
            eyebrow={messages.generator.listingEyebrow}
            title={messages.generator.listingTitle}
            description={messages.generator.listingDescription}
            actions={
              <Stack direction="row" spacing={1}>
                <StyleSelector
                  value={style}
                  onChange={setStyle}
                  disabled={analyzing || generating}
                />
                <MarketplaceProfileSelector
                  value={marketplaceProfile}
                  onChange={setMarketplaceProfile}
                  disabled={analyzing || generating}
                />
                <LanguageSelector
                  value={language as OutputLanguage}
                  onChange={(v) => setLanguage(v)}
                  disabled={analyzing || generating}
                />
              </Stack>
            }
          >
            <Stack spacing={2.5}>
              {generating ? (
                <LoadingState
                  label={messages.generator.generating}
                  size={28}
                />
              ) : listing ? (
                <ListingPreview
                  listing={listing}
                  onChange={setListing}
                  onRegenerateTitle={() => handleRegenerate("title")}
                  onRegenerateDescription={() => handleRegenerate("description")}
                  onRegenerateKeywords={() => handleRegenerate("keywords")}
                  regeneratingTarget={regenerating ? regenTarget : null}
                />
              ) : (
                <EmptyListing messages={messages} />
              )}

              {generateFlow.error ? (
                <ErrorState
                  message={
                    generateFlow.error || messages.generator.errorGenerate
                  }
                  onRetry={handleGenerate}
                />
              ) : null}
              {regenerateFlow.error ? (
                <ErrorState
                  message={
                    regenerateFlow.error || messages.generator.errorRegenerate
                  }
                  onRetry={() => listing && handleRegenerate("all")}
                />
              ) : null}

              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{
                  justifyContent: { xs: "stretch", sm: "flex-end" },
                  alignItems: { xs: "stretch", sm: "center" },
                }}
              >
                <Button
                  variant="outlined"
                  color="primary"
                  size="large"
                  onClick={handleSaveDraft}
                  disabled={analyzing || generating}
                >
                  {messages.generator.saveDraft}
                </Button>
                <Button
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={handleGenerate}
                  disabled={!canGenerate}
                  startIcon={
                    generating ? (
                      <CircularProgress
                        size={14}
                        thickness={5}
                        sx={{ color: "common.white" }}
                      />
                    ) : (
                      <AutoAwesomeRoundedIcon fontSize="small" />
                    )
                  }
                  sx={{ minWidth: 220 }}
                >
                  {generating
                    ? messages.generator.generating
                    : messages.generator.generateButton}
                </Button>
              </Stack>
            </Stack>
          </Section>
        </Stack>
      </Box>

      <Snackbar
        open={snackOpen}
        autoHideDuration={2400}
        onClose={() => setSnackOpen(false)}
        message={messages.generator.draftSaved}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </PageContainer>
  );
}

function EmptyAnalysis({
  messages,
}: {
  messages: ReturnType<typeof useLocale>["messages"];
}) {
  return (
    <Stack
      spacing={1.5}
      sx={{
        alignItems: "center",
        textAlign: "center",
        py: 4,
        color: "text.secondary",
      }}
    >
      <IconBadge tone="primary" size="lg" shape="circle">
        <ImageSearchRoundedIcon sx={{ fontSize: 22 }} />
      </IconBadge>
      <Stack spacing={0.5} sx={{ maxWidth: 360, alignItems: "center" }}>
        <Typography variant="body1" sx={{ fontWeight: 600, color: "text.primary" }}>
          {messages.generator.noAnalysisYet}
        </Typography>
        <Typography variant="body2">{messages.generator.noAnalysisDescription}</Typography>
      </Stack>
    </Stack>
  );
}

function EmptyListing({
  messages,
}: {
  messages: ReturnType<typeof useLocale>["messages"];
}) {
  return (
    <Stack
      spacing={1.5}
      sx={{
        alignItems: "center",
        textAlign: "center",
        py: 4,
        color: "text.secondary",
      }}
    >
      <IconBadge tone="violet" size="lg" shape="circle">
        <AutoAwesomeRoundedIcon sx={{ fontSize: 22 }} />
      </IconBadge>
      <Stack spacing={0.5} sx={{ maxWidth: 360, alignItems: "center" }}>
        <Typography variant="body1" sx={{ fontWeight: 600, color: "text.primary" }}>
          {messages.generator.noListingYet}
        </Typography>
        <Typography variant="body2">{messages.generator.noListingDescription}</Typography>
      </Stack>
    </Stack>
  );
}
