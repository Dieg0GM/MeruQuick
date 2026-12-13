"use client";

import AutoAwesomeRoundedIcon from "@mui/icons-material/AutoAwesomeRounded";
import CalculateRoundedIcon from "@mui/icons-material/CalculateRounded";
import ImageSearchRoundedIcon from "@mui/icons-material/ImageSearchRounded";
import PhotoLibraryRoundedIcon from "@mui/icons-material/PhotoLibraryRounded";
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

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
import { MercariProfitCalculator } from "@/components/generator/MercariProfitCalculator";
import { buildDescription, type TemplateId } from "@/lib/generator/descriptionTemplates";
import { getUserPlan } from "@/lib/generator/userPlan";
import { readFileAsDataUrl } from "@/lib/images/readAsDataUrl";
import { MarketplaceProfileSelector } from "@/components/generator/MarketplaceProfileSelector";
import { ProductForm } from "@/components/generator/ProductForm";
import { StyleSelector } from "@/components/generator/StyleSelector";
import { UrlReferenceImporter } from "@/components/generator/UrlReferenceImporter";
import { WarningsPanel } from "@/components/generator/WarningsPanel";
import { PageContainer } from "@/components/layout/PageContainer";
import { useAnalyzeFlow } from "@/features/generator/useAnalyzeFlow";
import { useGenerateFlow } from "@/features/generator/useGenerateFlow";
import { useRegenerateFlow } from "@/features/generator/useRegenerateFlow";
import {
  clearActiveDraft,
  readActiveDraft,
  readDraft,
  writeActiveDraft,
  writeDraft,
  type PersistedDraft,
} from "@/lib/draft/persistence";
import { rw } from "@/styles/theme";
import { useLocale } from "@/lib/i18n";
import { getByDotKey } from "@/lib/i18n/dotKey";
import { getMarketplaceProfile, isMarketplaceProfileId } from "@/lib/marketplaces/profiles";
import type { AnalyzeResult } from "@/schemas/ai-analysis";
import type {
  ListingResult,
  Style,
} from "@/schemas/ai-generation";
import type { ProductFormData } from "@/schemas/product";
import type { ScrapedProduct } from "@/schemas/url-import";

const DEFAULT_STYLE: Style = "standard";
const DEFAULT_LANGUAGE: OutputLanguage = "ja";
const DEFAULT_MARKETPLACE = "generic";

const TEMPLATE_FREE_SESSION_KEY = "meruquick.template.free.used";

function withConditionDetail(
  analysis: AnalyzeResult,
  conditionDetail: string | undefined,
) {
  return {
    ...analysis,
    detectedProduct: {
      ...analysis.detectedProduct,
      conditionDetail,
    },
  };
}

function buildDraftSnapshot(args: {
  formData: ProductFormData;
  analysis: AnalyzeResult | null;
  listing: ListingResult | null;
  style: Style;
  language: string;
  marketplaceProfile: string;
  selectedTemplateId?: string;
  templateAnswers?: Record<string, string>;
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
    selectedTemplateId: args.selectedTemplateId,
    templateAnswers: args.templateAnswers,
  };
}

function hasMeaningfulWork(
  formData: ProductFormData,
  analysis: AnalyzeResult | null,
  listing: ListingResult | null,
): boolean {
  return Object.keys(formData).length > 0 || analysis !== null || listing !== null;
}

export function GeneratorContent() {
  const { messages } = useLocale();
  const analyzeFlow = useAnalyzeFlow();
  const generateFlow = useGenerateFlow();
  const regenerateFlow = useRegenerateFlow();

  const [images, setImages] = useState<UploadedImage[]>([]);
  useEffect(() => {
    return () => {
      for (const img of images) URL.revokeObjectURL(img.previewUrl);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
  const [snackMessage, setSnackMessage] = useState<string | null>(null);
  const [formResetVersion, setFormResetVersion] = useState(0);
  const [hasLegacyDraft, setHasLegacyDraft] = useState(false);
  const skipNextActivePersistRef = useRef(false);

  const [selectedTemplateId, setSelectedTemplateId] = useState<TemplateId | null>(null);
  const [templateAnswers, setTemplateAnswers] = useState<Record<string, string>>({});
  const [templatePreview, setTemplatePreview] = useState<string | null>(null);
  const [templateFreeUsed, setTemplateFreeUsed] = useState<boolean>(false);
  const [templateConfirmOpen, setTemplateConfirmOpen] = useState(false);

  const userPlan = useMemo(() => getUserPlan(), []);

  const canUseTemplate = userPlan === "standard" || !templateFreeUsed;

  useEffect(() => {
    const draft = readActiveDraft();
    /* eslint-disable react-hooks/set-state-in-effect */
    setHasLegacyDraft(readDraft() !== null);
    /* eslint-enable react-hooks/set-state-in-effect */
    if (!draft) return;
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
    if (draft.selectedTemplateId) {
      setSelectedTemplateId(draft.selectedTemplateId as TemplateId);
    }
    if (draft.templateAnswers) {
      setTemplateAnswers(draft.templateAnswers);
    }
    setFormResetVersion((version) => version + 1);
  }, []);

  useEffect(() => {
    const handle = window.setTimeout(() => {
      if (skipNextActivePersistRef.current) {
        skipNextActivePersistRef.current = false;
        clearActiveDraft();
        return;
      }
      const snapshot = buildDraftSnapshot({
        formData,
        analysis,
        listing,
        style,
        language,
        marketplaceProfile,
        selectedTemplateId: selectedTemplateId ?? undefined,
        templateAnswers,
      });
      writeActiveDraft(snapshot);
    }, 400);
    return () => window.clearTimeout(handle);
  }, [formData, analysis, listing, style, language, marketplaceProfile, selectedTemplateId, templateAnswers, formResetVersion]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const stored = localStorage.getItem(TEMPLATE_FREE_SESSION_KEY);
    /* eslint-disable react-hooks/set-state-in-effect */
    if (stored === "1") setTemplateFreeUsed(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  const updateTemplatePreview = useCallback(
    (templateId: TemplateId, answers: Record<string, string>, product: AnalyzeResult["detectedProduct"], fd: ProductFormData) => {
      const profile = getMarketplaceProfile(marketplaceProfile);
      const preview = buildDescription(templateId, {
        product,
        formData: fd,
        answers,
        profile,
      });
      setTemplatePreview(preview);
    },
    [marketplaceProfile],
  );

  // Recalculate template preview when relevant state changes after restoring from draft
  useEffect(() => {
    if (selectedTemplateId && analysis) {
      /* eslint-disable react-hooks/set-state-in-effect */
      updateTemplatePreview(selectedTemplateId, templateAnswers, analysis.detectedProduct, formData);
      /* eslint-enable react-hooks/set-state-in-effect */
    }
  }, [selectedTemplateId, templateAnswers, analysis, formData, updateTemplatePreview]);

  const applyTemplate = useCallback(
    (generatedDescription: string) => {
      if (!listing) return;
      setListing({
        ...listing,
        description: generatedDescription,
      } as ListingResult);
      setSelectedTemplateId(null);
      setTemplateAnswers({});
      setTemplatePreview(null);
      if (userPlan === "free" && !templateFreeUsed) {
        setTemplateFreeUsed(true);
        if (typeof window !== "undefined") {
          localStorage.setItem(TEMPLATE_FREE_SESSION_KEY, "1");
        }
      }
      setTemplateConfirmOpen(false);
    },
    [listing, userPlan, templateFreeUsed],
  );

  const handleTemplateChange = useCallback(
    (id: TemplateId | null) => {
      setSelectedTemplateId(id);
      setTemplateAnswers({});
      setTemplatePreview(null);
      if (id && analysis) {
        updateTemplatePreview(id, {}, analysis.detectedProduct, formData);
      }
    },
    [analysis, formData, updateTemplatePreview],
  );

  const handleTemplateAnswerChange = useCallback(
    (questionId: string, value: string) => {
      const next = { ...templateAnswers, [questionId]: value };
      setTemplateAnswers(next);
      if (selectedTemplateId && analysis) {
        updateTemplatePreview(selectedTemplateId, next, analysis.detectedProduct, formData);
      }
    },
    [templateAnswers, selectedTemplateId, analysis, formData, updateTemplatePreview],
  );

  const handleApplyTemplate = useCallback(() => {
    if (!selectedTemplateId || !listing || !analysis) return;
    if (!canUseTemplate) return;

    const profile = getMarketplaceProfile(marketplaceProfile);
    const generated = templatePreview ?? buildDescription(selectedTemplateId, {
      product: analysis.detectedProduct,
      formData,
      answers: templateAnswers,
      profile,
    });

    const edited = listing.description.trim().length > 0;

    if (edited) {
      setTemplateConfirmOpen(true);
      return;
    }

    applyTemplate(generated);
  }, [selectedTemplateId, listing, analysis, canUseTemplate, templatePreview, formData, templateAnswers, marketplaceProfile, applyTemplate]);

  const handleTemplateConfirmYes = useCallback(() => {
    if (!selectedTemplateId || !listing || !analysis) return;
    const profile = getMarketplaceProfile(marketplaceProfile);
    const generated = templatePreview ?? buildDescription(selectedTemplateId, {
      product: analysis.detectedProduct,
      formData,
      answers: templateAnswers,
      profile,
    });
    applyTemplate(generated);
  }, [selectedTemplateId, listing, analysis, templatePreview, formData, templateAnswers, marketplaceProfile, applyTemplate]);

  const handleAddImages = useCallback((next: UploadedImage[]) => {
    setAnalysis(null);
    setListing(null);
    analyzeFlow.reset();
    generateFlow.reset();
    regenerateFlow.reset();
    setImages((prev) => [...prev, ...next]);
  }, [analyzeFlow, generateFlow, regenerateFlow]);

  const handleRemoveImage = useCallback((id: string) => {
    setAnalysis(null);
    setListing(null);
    analyzeFlow.reset();
    generateFlow.reset();
    regenerateFlow.reset();
    setImages((prev) => {
      const target = prev.find((i) => i.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.id !== id);
    });
  }, [analyzeFlow, generateFlow, regenerateFlow]);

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

  const handleAnalyze = useCallback(async () => {
    if (images.length === 0) return;
    setAnalysis(null);
    setListing(null);
    analyzeFlow.reset();
    generateFlow.reset();
    regenerateFlow.reset();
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
  }, [analyzeFlow, generateFlow, images, formData, marketplaceProfile, regenerateFlow]);

  const handleGenerate = useCallback(async () => {
    if (!analysis) return;
    const result = await generateFlow.run({
      analysis: withConditionDetail(analysis, formData.conditionDetail),
      style,
      language,
      marketplaceProfile,
    });
    if (result) setListing(result);
  }, [analysis, formData.conditionDetail, generateFlow, style, language, marketplaceProfile]);

  const handleRegenerate = useCallback(
    async (target: "title" | "description" | "keywords" | "all") => {
      if (!analysis || !listing) return;
      setRegenTarget(target === "all" ? null : target);
      const result = await regenerateFlow.run({
        analysis: withConditionDetail(analysis, formData.conditionDetail),
        currentListing: listing,
        target,
        style,
        language,
        marketplaceProfile,
      });
      if (result) setListing(result);
      setRegenTarget(null);
    },
    [analysis, formData.conditionDetail, listing, regenerateFlow, style, language, marketplaceProfile],
  );

  const handleNewProduct = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      (images.length > 0 || hasMeaningfulWork(formData, analysis, listing))
    ) {
      const ok = window.confirm(
        `${messages.generator.confirmNewProduct}\n${messages.generator.newProductIrreversible}`,
      );
      if (!ok) return;
    }
    for (const img of images) URL.revokeObjectURL(img.previewUrl);
    setImages([]);
    setFormData({});
    setAnalysis(null);
    setListing(null);
    setSelectedTemplateId(null);
    setTemplateAnswers({});
    setTemplatePreview(null);
    analyzeFlow.reset();
    generateFlow.reset();
    regenerateFlow.reset();
    skipNextActivePersistRef.current = true;
    setFormResetVersion((version) => version + 1);
    clearActiveDraft();
  }, [analysis, analyzeFlow, formData, generateFlow, images, listing, messages.generator.confirmNewProduct, messages.generator.newProductIrreversible, regenerateFlow]);

  const handleRestoreLegacyDraft = useCallback(() => {
    const draft = readDraft();
    if (!draft) {
      setHasLegacyDraft(false);
      return;
    }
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
    if (draft.selectedTemplateId) {
      setSelectedTemplateId(draft.selectedTemplateId as TemplateId);
    }
    if (draft.templateAnswers) {
      setTemplateAnswers(draft.templateAnswers);
    }
    analyzeFlow.reset();
    generateFlow.reset();
    regenerateFlow.reset();
    setFormResetVersion((version) => version + 1);
    writeActiveDraft(draft);
  }, [analyzeFlow, generateFlow, regenerateFlow]);

  const handleSaveDraft = useCallback(() => {
    writeDraft(
      buildDraftSnapshot({
        formData,
        analysis,
        listing,
        style,
        language,
        marketplaceProfile,
        selectedTemplateId: selectedTemplateId ?? undefined,
        templateAnswers,
      }),
    );
    setSnackMessage(messages.generator.draftSaved);
    setSnackOpen(true);
  }, [formData, analysis, listing, style, language, marketplaceProfile, selectedTemplateId, templateAnswers, messages.generator.draftSaved]);

  const handleCalculatorPriceChange = useCallback((price: number | undefined) => {
    setFormData((prev) => {
      if (prev.desiredPriceJpy === price) return prev;
      return { ...prev, desiredPriceJpy: price };
    });
    setFormResetVersion((version) => version + 1);
  }, []);

  const handleAppendShippingBlock = useCallback(
    (block: string) => {
      if (listing) {
        setListing((prev) => {
          if (!prev) return prev;
          if (prev.description.includes(block)) return prev;
          const nextDesc = prev.description.trim()
            ? `${prev.description.trim()}\n\n${block}`
            : block;
          return { ...prev, description: nextDesc };
        });
      } else {
        setFormData((prev) => {
          const existing = prev.notes ?? "";
          if (existing.includes(block)) return prev;
          const nextNotes = existing.trim() ? `${existing.trim()}\n\n${block}` : block;
          return { ...prev, notes: nextNotes };
        });
        setFormResetVersion((version) => version + 1);
      }
      setSnackMessage(messages.profitCalculator?.appendedNotice ?? "発送情報を追記しました");
      setSnackOpen(true);
    },
    [listing, messages.profitCalculator?.appendedNotice],
  );

  const handleInsertFlaws = useCallback(
    (flawsBlock: string) => {
      if (listing) {
        setListing((prev) => {
          if (!prev) return prev;
          if (prev.description.includes(flawsBlock)) return prev;
          const nextDesc = prev.description.trim()
            ? `${prev.description.trim()}\n\n${flawsBlock}`
            : flawsBlock;
          return { ...prev, description: nextDesc };
        });
      } else {
        setFormData((prev) => {
          const existing = prev.notes ?? "";
          if (existing.includes(flawsBlock)) return prev;
          const nextNotes = existing.trim() ? `${existing.trim()}\n\n${flawsBlock}` : flawsBlock;
          return { ...prev, notes: nextNotes };
        });
        setFormResetVersion((version) => version + 1);
      }
      setSnackMessage(messages.generator.flawsInsertedNotice ?? "状態・キズ確認事項を追記しました");
      setSnackOpen(true);
    },
    [listing, messages.generator.flawsInsertedNotice],
  );

  const handleImportUrlProduct = useCallback(
    (imported: ScrapedProduct) => {
      setFormData((prev) => {
        const specBlock =
          imported.specs.length > 0
            ? `[URL参照: ${imported.sourceHost}]\n${imported.specs.join("\n")}`
            : "";
        const existingNotes = prev.notes?.trim() ?? "";
        const nextNotes =
          specBlock && !existingNotes.includes(imported.sourceHost)
            ? existingNotes
              ? `${existingNotes}\n\n${specBlock}`
              : specBlock
            : prev.notes;

        return {
          ...prev,
          name: prev.name?.trim() ? prev.name : (imported.title ?? prev.name),
          brand: prev.brand?.trim() ? prev.brand : (imported.brand ?? prev.brand),
          model: prev.model?.trim() ? prev.model : (imported.model ?? prev.model),
          desiredPriceJpy:
            prev.desiredPriceJpy ?? imported.estimatedPriceJpy ?? undefined,
          notes: nextNotes,
        };
      });
      setFormResetVersion((version) => version + 1);
      setSnackMessage(
        messages.urlImporter?.importedNotice ?? "URLから商品仕様を読み込みました",
      );
      setSnackOpen(true);
    },
    [messages.urlImporter?.importedNotice],
  );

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
    <PageContainer size="wide">
      <PageHeader
        scale="large"
        eyebrow={messages.generator.pageEyebrow}
        title={messages.nav.generator}
        description={messages.generator.pageDescription}
        actions={
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            {hasLegacyDraft ? (
              <Button
                variant="text"
                color="primary"
                size="small"
                onClick={handleRestoreLegacyDraft}
                disabled={analyzing || generating}
              >
                {messages.generator.restoreLegacyDraft}
              </Button>
            ) : null}
            <Button
              variant="outlined"
              color="primary"
              size="small"
              onClick={handleNewProduct}
              disabled={analyzing || generating}
            >
              {messages.generator.newProduct}
            </Button>
          </Stack>
        }
      />

      <Box
        sx={{
          display: "grid",
          gap: { xs: 2.5, lg: 3 },
          gridTemplateColumns: { xs: "minmax(0, 1fr)", lg: "minmax(0, 0.9fr) minmax(0, 1.1fr)" },
        }}
      >
        <Stack spacing={3} sx={{ minWidth: 0 }}>
          <Section
            scale="large"
            eyebrow={messages.generator.imagesEyebrow}
            title={messages.generator.imagesTitle}
            description={messages.generator.imagesDescription}
            actions={
              <IconBadge tone="primary" size="md" shape="rounded">
                <PhotoLibraryRoundedIcon sx={{ fontSize: 20 }} />
              </IconBadge>
            }
          >
            <Stack spacing={3}>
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
                        sx={{ color: rw.ink }}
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
                    (getByDotKey(messages.generator, analyzeFlow.error) as string | undefined)
                    ?? analyzeFlow.error
                    ?? messages.generator.errorAnalyze
                  }
                  onRetry={handleAnalyze}
                />
              ) : null}
            </Stack>
          </Section>

          <Section
            scale="large"
            eyebrow={messages.generator.formEyebrow}
            title={messages.generator.formTitle}
            description={messages.generator.formDescription}
          >
            <Stack spacing={2.5}>
              <UrlReferenceImporter
                onImport={handleImportUrlProduct}
                disabled={analyzing || generating}
              />
              <ProductForm
                defaultValues={formData}
                onChange={setFormData}
                disabled={analyzing || generating}
                analysis={analysis}
                resetVersion={formResetVersion}
              />
            </Stack>
          </Section>
        </Stack>

        <Stack spacing={3} sx={{ minWidth: 0 }}>
          <Section
            scale="large"
            eyebrow={messages.generator.detectedEyebrow}
            title={messages.generator.detectedTitle}
            description={messages.generator.detectedDescription}
            actions={
              analysis ? (
                <IconBadge tone="success" size="md">
                  <ImageSearchRoundedIcon sx={{ fontSize: 20 }} />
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
              <Stack spacing={3}>
                <DetectedProductEditor
                  value={analysis.detectedProduct}
                  onChange={(next) =>
                    setAnalysis({ ...analysis, detectedProduct: next })
                  }
                  disabled={generating}
                />
                <WarningsPanel
                  result={analysis}
                  onInsertFlaws={handleInsertFlaws}
                  hasListing={listing !== null}
                />
              </Stack>
            ) : (
              <EmptyAnalysis messages={messages} />
            )}
          </Section>

          <Section
            scale="large"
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
            <Stack spacing={3}>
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
                  selectedTemplateId={selectedTemplateId}
                  templateAnswers={templateAnswers}
                  templatePreview={templatePreview}
                  onTemplateChange={handleTemplateChange}
                  onTemplateAnswerChange={handleTemplateAnswerChange}
                  onApplyTemplate={handleApplyTemplate}
                  templateDisabled={!canUseTemplate}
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
                        sx={{ color: rw.ink }}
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

          <Section
            scale="large"
            eyebrow={messages.profitCalculator?.eyebrow ?? "PROFIT & SHIPPING · MERCARI JP"}
            title={messages.profitCalculator?.title ?? "メルカリ利益・送料シミュレーター"}
            description={messages.profitCalculator?.description}
            actions={
              <IconBadge tone="primary" size="md">
                <CalculateRoundedIcon sx={{ fontSize: 20 }} />
              </IconBadge>
            }
          >
            <MercariProfitCalculator
              sellingPrice={formData.desiredPriceJpy}
              onSellingPriceChange={handleCalculatorPriceChange}
              hasListing={listing !== null}
              onAppendShippingBlock={handleAppendShippingBlock}
              disabled={analyzing || generating}
            />
          </Section>
        </Stack>
      </Box>

      <Dialog
        open={templateConfirmOpen}
        onClose={() => setTemplateConfirmOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          {messages.generator.templateConfirmReplace}
        </DialogTitle>
        <DialogContent>
          <DialogContentText>
            {messages.generator.templateConfirmReplaceBody}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setTemplateConfirmOpen(false)}>
            {messages.generator.templateConfirmNo}
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={handleTemplateConfirmYes}
          >
            {messages.generator.templateConfirmYes}
          </Button>
        </DialogActions>
      </Dialog>

      <Snackbar
        open={snackOpen}
        autoHideDuration={2400}
        onClose={() => setSnackOpen(false)}
        message={snackMessage ?? messages.generator.draftSaved}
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
      <IconBadge tone="primary" size="lg">
        <ImageSearchRoundedIcon sx={{ fontSize: 28 }} />
      </IconBadge>
      <Stack spacing={0.75} sx={{ maxWidth: 440, alignItems: "center" }}>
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
      <IconBadge tone="violet" size="lg">
        <AutoAwesomeRoundedIcon sx={{ fontSize: 28 }} />
      </IconBadge>
      <Stack spacing={0.75} sx={{ maxWidth: 440, alignItems: "center" }}>
        <Typography variant="body1" sx={{ fontWeight: 600, color: "text.primary" }}>
          {messages.generator.noListingYet}
        </Typography>
        <Typography variant="body2">{messages.generator.noListingDescription}</Typography>
      </Stack>
    </Stack>
  );
}
