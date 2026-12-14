"use client";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useEffect, useState } from "react";

import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import {
  readActiveDraft,
  readDraft,
  writeActiveDraft,
  type PersistedDraft,
} from "@/lib/draft/persistence";
import { useLocale } from "@/lib/i18n";
import {
  calculateMercariProfit,
  formatJpy,
} from "@/lib/pricing/mercariCalculator";
import { fontStacks, rw } from "@/styles/theme";

interface DraftEntry {
  id: "active" | "saved";
  draft: PersistedDraft;
}

function getDraftTitle(draft: PersistedDraft, fallback: string): string {
  return (
    draft.listing?.title?.trim() ||
    draft.formData.name?.trim() ||
    draft.analysis?.detectedProduct.name?.trim() ||
    fallback
  );
}

export function DraftsContent() {
  const { messages } = useLocale();
  const [entries, setEntries] = useState<DraftEntry[]>([]);

  useEffect(() => {
    const next: DraftEntry[] = [];
    const active = readActiveDraft();
    const saved = readDraft();
    if (
      active &&
      (Object.keys(active.formData).length > 0 ||
        active.analysis !== null ||
        active.listing !== null)
    ) {
      next.push({ id: "active", draft: active });
    }
    if (
      saved &&
      (Object.keys(saved.formData).length > 0 ||
        saved.analysis !== null ||
        saved.listing !== null)
    ) {
      next.push({ id: "saved", draft: saved });
    }
    /* eslint-disable react-hooks/set-state-in-effect */
    setEntries(next);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  return (
    <PageContainer maxWidth="lg" density="tight">
      <PageHeader
        title={messages.drafts.title}
        description={messages.drafts.description}
        actions={
          <Button
            component={Link}
            href="/generator"
            variant="contained"
            color="primary"
            startIcon={<AddRoundedIcon />}
            size="small"
            sx={{ width: { xs: "100%", sm: "auto" } }}
          >
            {messages.drafts.newDraft}
          </Button>
        }
      />

      {entries.length === 0 ? (
        <Box
          sx={{
            border: 1,
            borderColor: "divider",
            borderRadius: 0,
            bgcolor: "background.paper",
            overflow: "hidden",
          }}
        >
          <EmptyState
            icon={<DescriptionRoundedIcon />}
            title={messages.drafts.emptyTitle}
            description={messages.drafts.emptyDescription}
            action={
              <Button
                component={Link}
                href="/generator"
                variant="contained"
                color="primary"
                startIcon={<AddRoundedIcon />}
                fullWidth
                sx={{ maxWidth: { sm: 260 } }}
              >
                {messages.drafts.newDraft}
              </Button>
            }
          />
        </Box>
      ) : (
        <Stack spacing={2.5} data-testid="drafts-list">
          {entries.map(({ id, draft }) => {
            const title = getDraftTitle(
              draft,
              messages.drafts.untitled ?? "無題の商品下書き",
            );
            const sellingPrice = draft.formData.desiredPriceJpy;
            const profit =
              sellingPrice && sellingPrice > 0
                ? calculateMercariProfit({
                    sellingPrice,
                    shippingId: draft.shippingId ?? "rakuraku_nekopos",
                    costPrice: draft.costPrice,
                  })
                : null;
            const hashtags = draft.listing?.hashtags ?? [];

            return (
              <Box
                key={id}
                data-testid={`draft-card-${id}`}
                sx={{
                  border: `1px solid ${rw.hairline}`,
                  borderRadius: 0,
                  bgcolor: rw.paper,
                  p: { xs: 2, sm: 2.5 },
                }}
              >
                <Stack spacing={2}>
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.25}
                    sx={{
                      alignItems: { xs: "flex-start", sm: "center" },
                      justifyContent: "space-between",
                    }}
                  >
                    <Stack spacing={0.5} sx={{ minWidth: 0 }}>
                      <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
                        <Box
                          sx={{
                            px: 1,
                            py: 0.25,
                            bgcolor: id === "active" ? rw.ink : rw.canvas,
                            color: id === "active" ? rw.cyan : rw.textSecondary,
                            border: `1px solid ${id === "active" ? rw.ink : rw.hairline}`,
                            fontFamily: fontStacks.mono,
                            fontSize: "0.6875rem",
                            fontWeight: 600,
                            borderRadius: 0,
                          }}
                        >
                          {id === "active"
                            ? (messages.drafts.activeBadge ?? "編集中セッション")
                            : (messages.drafts.savedBadge ?? "保存済み下書き")}
                        </Box>
                        <Typography
                          sx={{
                            fontFamily: fontStacks.mono,
                            fontSize: "0.75rem",
                            color: rw.textMuted,
                          }}
                        >
                          {new Date(draft.updatedAt).toLocaleString()}
                        </Typography>
                      </Stack>

                      <Typography
                        variant="h4"
                        sx={{
                          fontSize: { xs: "1.0625rem", sm: "1.25rem" },
                          fontWeight: 600,
                          color: rw.text,
                          wordBreak: "break-word",
                        }}
                      >
                        {title}
                      </Typography>
                    </Stack>

                    <Stack
                      direction={{ xs: "column", sm: "row" }}
                      spacing={1}
                      sx={{ width: { xs: "100%", sm: "auto" }, flexShrink: 0 }}
                    >
                      <Button
                        component={Link}
                        href={`/drafts/${id}`}
                        variant="outlined"
                        color="primary"
                        size="small"
                        endIcon={<ArrowForwardRoundedIcon fontSize="small" />}
                        sx={{ borderRadius: 0, width: { xs: "100%", sm: "auto" } }}
                      >
                        {messages.drafts.viewDetail ?? "詳細を見る"}
                      </Button>
                      <Button
                        component={Link}
                        href="/generator"
                        onClick={() => {
                          if (id === "saved") writeActiveDraft(draft);
                        }}
                        variant="contained"
                        color="primary"
                        size="small"
                        startIcon={<EditRoundedIcon fontSize="small" />}
                        sx={{ borderRadius: 0, width: { xs: "100%", sm: "auto" } }}
                      >
                        {messages.drafts.openGenerator ?? "編集を続ける"}
                      </Button>
                    </Stack>
                  </Stack>

                  {profit ? (
                    <Box
                      data-testid="draft-profit-bar"
                      sx={{
                        bgcolor: rw.ink,
                        color: "#FFFFFF",
                        border: `1px solid ${rw.ink}`,
                        borderRadius: 0,
                        p: { xs: 1.5, sm: 2 },
                      }}
                    >
                      <Box
                        sx={{
                          display: "grid",
                          gridTemplateColumns: {
                            xs: "repeat(2, minmax(0, 1fr))",
                            sm: "repeat(3, minmax(0, 1fr))",
                          },
                          gap: 1.5,
                          alignItems: "end",
                        }}
                      >
                        <Stack spacing={0.25} sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontFamily: fontStacks.mono,
                              fontSize: "0.6875rem",
                              color: rw.onDarkMuted,
                            }}
                          >
                            {messages.drafts.sellingPriceLabel ?? "販売価格"}
                          </Typography>
                          <Typography
                            data-testid="draft-selling-price"
                            sx={{
                              fontFamily: fontStacks.mono,
                              fontSize: "1.0625rem",
                              fontWeight: 600,
                              color: "#FFFFFF",
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {formatJpy(profit.sellingPrice)}
                          </Typography>
                        </Stack>

                        <Stack spacing={0.25} sx={{ minWidth: 0 }}>
                          <Typography
                            sx={{
                              fontFamily: fontStacks.mono,
                              fontSize: "0.6875rem",
                              color: rw.onDarkMuted,
                            }}
                          >
                            {messages.drafts.estimatedProfitLabel ?? "推定販売利益"}
                          </Typography>
                          <Typography
                            data-testid="draft-net-profit"
                            sx={{
                              fontFamily: fontStacks.mono,
                              fontSize: "1.25rem",
                              fontWeight: 700,
                              color: profit.netProfit < 0 ? "#FCA5A5" : rw.cyan,
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {formatJpy(profit.netProfit)}
                          </Typography>
                        </Stack>

                        <Stack
                          spacing={0.25}
                          sx={{
                            minWidth: 0,
                            gridColumn: { xs: "span 2", sm: "auto" },
                          }}
                        >
                          <Typography
                            sx={{
                              fontFamily: fontStacks.mono,
                              fontSize: "0.6875rem",
                              color: rw.onDarkMuted,
                            }}
                          >
                            {messages.drafts.feeNote ?? "手数料10%・ネコポス¥210目安"}
                          </Typography>
                          <Typography
                            sx={{
                              fontFamily: fontStacks.mono,
                              fontSize: "0.8125rem",
                              fontWeight: 600,
                              color: rw.cyan,
                              fontVariantNumeric: "tabular-nums",
                            }}
                          >
                            {`${profit.profitMarginPct.toFixed(1)}%`}
                          </Typography>
                        </Stack>
                      </Box>
                    </Box>
                  ) : null}

                  {hashtags.length > 0 ? (
                    <Stack
                      direction="row"
                      spacing={0.75}
                      useFlexGap
                      sx={{ flexWrap: "wrap" }}
                      data-testid="draft-hashtags"
                    >
                      {hashtags.map((tag, idx) => (
                        <Chip
                          key={`${tag}-${idx}`}
                          label={tag}
                          size="small"
                          variant="outlined"
                          sx={{
                            borderRadius: 0,
                            fontFamily: fontStacks.mono,
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            bgcolor: rw.canvas,
                            borderColor: rw.hairline,
                            color: rw.ink,
                          }}
                        />
                      ))}
                    </Stack>
                  ) : null}
                </Stack>
              </Box>
            );
          })}
        </Stack>
      )}
    </PageContainer>
  );
}
