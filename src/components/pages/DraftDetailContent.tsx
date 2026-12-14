"use client";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import Link from "next/link";
import { useEffect, useState } from "react";

import { IconBadge } from "@/components/common/IconBadge";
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

interface Props {
  id: string;
}

export function DraftDetailContent({ id }: Props) {
  const { messages } = useLocale();
  const [draft, setDraft] = useState<PersistedDraft | null>(null);

  useEffect(() => {
    const resolved =
      id === "active"
        ? readActiveDraft()
        : id === "saved"
          ? readDraft()
          : null;
    /* eslint-disable react-hooks/set-state-in-effect */
    setDraft(resolved);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [id]);

  if (!draft) {
    return (
      <PageContainer maxWidth="md" density="default">
        <PageHeader
          eyebrow={messages.draftDetail.eyebrow}
          title={`#${id}`}
        />
        <Box
          sx={{
            border: 1,
            borderColor: "divider",
            borderRadius: 0,
            bgcolor: "background.paper",
            py: { xs: 5, sm: 7 },
            px: 3,
          }}
        >
          <Stack spacing={2.5} sx={{ alignItems: "center", textAlign: "center" }}>
            <IconBadge tone="primary" size="lg">
              <SearchOffRoundedIcon sx={{ fontSize: 28 }} />
            </IconBadge>
            <Stack spacing={0.75} sx={{ maxWidth: 420, alignItems: "center" }}>
              <Box
                component="h2"
                sx={{
                  m: 0,
                  fontSize: "1.375rem",
                  fontWeight: 600,
                  color: "text.primary",
                  letterSpacing: "-0.015em",
                }}
              >
                {messages.draftDetail.notFoundTitle}
              </Box>
              <Box
                component="p"
                sx={{ m: 0, color: "text.secondary", fontSize: "0.9375rem" }}
              >
                {messages.draftDetail.notFoundDescription}
              </Box>
            </Stack>
            <Button
              component={Link}
              href="/drafts"
              variant="outlined"
              color="primary"
              startIcon={<ArrowBackRoundedIcon />}
              size="small"
            >
              {messages.common.back}
            </Button>
          </Stack>
        </Box>
      </PageContainer>
    );
  }

  const title =
    draft.listing?.title?.trim() ||
    draft.formData.name?.trim() ||
    draft.analysis?.detectedProduct.name?.trim() ||
    (messages.drafts.untitled ?? "無題の商品下書き");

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
    <PageContainer maxWidth="md" density="default">
      <PageHeader
        eyebrow={messages.draftDetail.eyebrow}
        title={title}
        actions={
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1}>
            <Button
              component={Link}
              href="/drafts"
              variant="outlined"
              color="primary"
              size="small"
              startIcon={<ArrowBackRoundedIcon />}
            >
              {messages.common.back}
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
              startIcon={<EditRoundedIcon />}
            >
              {messages.drafts.openGenerator ?? "編集を続ける"}
            </Button>
          </Stack>
        }
      />

      <Stack spacing={2.5} data-testid="draft-detail-content">
        {profit ? (
          <Box
            sx={{
              bgcolor: rw.ink,
              color: "#FFFFFF",
              border: `1px solid ${rw.ink}`,
              borderRadius: 0,
              p: { xs: 2, sm: 2.5 },
            }}
          >
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(2, minmax(0, 1fr))",
                  sm: "repeat(4, minmax(0, 1fr))",
                },
                gap: 2,
              }}
            >
              <Stack spacing={0.25}>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.onDarkMuted }}>
                  {messages.drafts.sellingPriceLabel ?? "販売価格"}
                </Typography>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "1.125rem", fontWeight: 600 }}>
                  {formatJpy(profit.sellingPrice)}
                </Typography>
              </Stack>

              <Stack spacing={0.25}>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.onDarkMuted }}>
                  {messages.profitCalculator?.feeLabel ?? "販売手数料 (10%)"}
                </Typography>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "1.125rem", fontWeight: 600 }}>
                  {`-${formatJpy(profit.mercariFee)}`}
                </Typography>
              </Stack>

              <Stack spacing={0.25}>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.onDarkMuted }}>
                  {messages.profitCalculator?.shippingFeeLabel ?? "配送料"}
                </Typography>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "1.125rem", fontWeight: 600 }}>
                  {`-${formatJpy(profit.shippingCost)}`}
                </Typography>
              </Stack>

              <Stack spacing={0.25}>
                <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.6875rem", color: rw.onDarkMuted }}>
                  {messages.drafts.estimatedProfitLabel ?? "推定販売利益"}
                </Typography>
                <Typography
                  data-testid="draft-detail-net-profit"
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "1.375rem",
                    fontWeight: 700,
                    color: profit.netProfit < 0 ? "#FCA5A5" : rw.cyan,
                  }}
                >
                  {formatJpy(profit.netProfit)}
                </Typography>
              </Stack>
            </Box>
          </Box>
        ) : null}

        {draft.listing?.description ? (
          <Box
            sx={{
              border: `1px solid ${rw.hairline}`,
              borderRadius: 0,
              bgcolor: rw.paper,
              p: { xs: 2, sm: 2.5 },
            }}
          >
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.75rem",
                fontWeight: 600,
                color: rw.textSecondary,
                mb: 1,
              }}
            >
              {messages.generator.descriptionLabel}
            </Typography>
            <Typography
              sx={{
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
                fontSize: "0.9375rem",
                lineHeight: 1.7,
                color: rw.text,
              }}
            >
              {draft.listing.description}
            </Typography>
          </Box>
        ) : null}

        {hashtags.length > 0 ? (
          <Box
            sx={{
              border: `1px solid ${rw.hairline}`,
              borderRadius: 0,
              bgcolor: rw.paper,
              p: { xs: 2, sm: 2.5 },
            }}
          >
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.75rem",
                fontWeight: 600,
                color: rw.textSecondary,
                mb: 1.25,
              }}
            >
              {messages.generator.hashtagsLabel ?? "メルカリSEOハッシュタグ"}
            </Typography>
            <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap" }}>
              {hashtags.map((tag, i) => (
                <Chip
                  key={`${tag}-${i}`}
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
          </Box>
        ) : null}
      </Stack>
    </PageContainer>
  );
}
