"use client";

import AddToPhotosRoundedIcon from "@mui/icons-material/AddToPhotosRounded";
import CalculateRoundedIcon from "@mui/icons-material/CalculateRounded";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";
import ContentCopyRoundedIcon from "@mui/icons-material/ContentCopyRounded";
import LocalShippingRoundedIcon from "@mui/icons-material/LocalShippingRounded";
import {
  Box,
  Button,
  Divider,
  FormControl,
  InputAdornment,
  InputLabel,
  ListSubheader,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useMemo, useState } from "react";

import { useLocale } from "@/lib/i18n";
import {
  calculateMercariProfit,
  calculatePriceForTargetProfit,
  DISPATCH_DAY_OPTIONS,
  formatJpy,
  formatShippingBlock,
  getShippingOption,
  JAPAN_PREFECTURES,
  MERCARI_SHIPPING_OPTIONS,
  type DispatchDays,
  type ShippingMethodId,
} from "@/lib/pricing/mercariCalculator";
import { fontStacks, rw } from "@/styles/theme";

export interface MercariProfitCalculatorProps {
  /** Synchronized selling price from the active generator draft (`formData.desiredPriceJpy`). */
  sellingPrice?: number;
  /** Called whenever the user edits the selling price or applies a reverse-calculated price. */
  onSellingPriceChange: (price: number | undefined) => void;
  /** Optional controlled shipping method id for draft persistence. */
  shippingId?: ShippingMethodId;
  /** Called when the user changes the shipping method. */
  onShippingIdChange?: (shippingId: ShippingMethodId) => void;
  /** Optional controlled cost price (JPY) for draft persistence. */
  costPrice?: number;
  /** Called when the user changes the cost price. */
  onCostPriceChange?: (costPrice: number | undefined) => void;
  /** Whether a generated listing already exists (determines button copy: append to description vs notes). */
  hasListing: boolean;
  /** Appends the formatted Japanese shipping block to the listing description or form notes. */
  onAppendShippingBlock: (block: string) => void;
  disabled?: boolean;
}

function parsePositiveInt(raw: string): number | undefined {
  const digits = raw.replace(/[^0-9]/g, "");
  if (!digits) return undefined;
  const parsed = Number.parseInt(digits, 10);
  return Number.isFinite(parsed) ? parsed : undefined;
}

const FALLBACK_LABELS = {
  eyebrow: "PROFIT & SHIPPING · MERCARI JP",
  title: "メルカリ利益・送料シミュレーター",
  description: "",
  sellingPriceLabel: "販売価格 (円)",
  costPriceLabel: "仕入れ原価 (任意・円)",
  costPriceHint: "未入力の場合は0円で計算",
  shippingMethodLabel: "配送方法・サイズ",
  groupRakuraku: "らくらくメルカリ便（ヤマト運輸）",
  groupYuyu: "ゆうゆうメルカリ便（日本郵便）",
  groupBuyerPays: "購入者負担（着払い）",
  dispatchDaysLabel: "発送までの日数",
  prefectureLabel: "発送元の地域",
  feeLabel: "販売手数料 (10%)",
  shippingFeeLabel: "配送料",
  costDeductionLabel: "仕入れ原価",
  netProfitLabel: "販売利益（純利益）",
  marginLabel: "利益率",
  minPriceWarning: "メルカリの最低出品価格は ¥300 です。",
  targetProfitTitle: "目標利益から販売価格を逆算",
  targetProfitLabel: "目標利益 (円)",
  recommendedPriceLabel: "推奨出品価格",
  applyPriceButton: "この価格を反映",
  shippingBlockTitle: "発送欄テキスト（説明文用）",
  copyShippingBlock: "発送テキストをコピー",
  copiedShippingBlock: "コピーしました",
  appendToListing: "説明文に追記",
  appendToNotes: "補足メモに追記",
  appendedNotice: "発送情報を追記しました",
};

export function MercariProfitCalculator({
  sellingPrice,
  onSellingPriceChange,
  shippingId: controlledShippingId,
  onShippingIdChange,
  costPrice: controlledCostPrice,
  onCostPriceChange,
  hasListing,
  onAppendShippingBlock,
  disabled = false,
}: MercariProfitCalculatorProps) {
  const { messages } = useLocale();
  const t = messages.profitCalculator ?? FALLBACK_LABELS;

  const [internalCostPriceInput, setInternalCostPriceInput] = useState<string>("");
  const [targetProfitInput, setTargetProfitInput] = useState<string>("");
  const [internalShippingId, setInternalShippingId] =
    useState<ShippingMethodId>("rakuraku_nekopos");
  const [dispatchDays, setDispatchDays] = useState<DispatchDays>("1~2日");
  const [prefecture, setPrefecture] = useState<string>("東京都");
  const [copied, setCopied] = useState(false);

  const shippingId = controlledShippingId ?? internalShippingId;
  const handleShippingChange = (next: ShippingMethodId) => {
    setInternalShippingId(next);
    onShippingIdChange?.(next);
  };

  const costPriceInput =
    onCostPriceChange !== undefined
      ? controlledCostPrice !== undefined && controlledCostPrice > 0
        ? String(controlledCostPrice)
        : ""
      : internalCostPriceInput;
  const handleCostPriceChange = (raw: string) => {
    const digits = raw.replace(/[^0-9]/g, "");
    setInternalCostPriceInput(digits);
    onCostPriceChange?.(parsePositiveInt(digits));
  };

  const costPrice = parsePositiveInt(costPriceInput) ?? 0;
  const targetProfit = parsePositiveInt(targetProfitInput);

  const result = useMemo(
    () =>
      calculateMercariProfit({
        sellingPrice: sellingPrice ?? 0,
        shippingId,
        costPrice,
      }),
    [sellingPrice, shippingId, costPrice],
  );

  const recommendedPrice = useMemo(() => {
    if (!targetProfit || targetProfit <= 0) return null;
    return calculatePriceForTargetProfit({
      targetProfit,
      shippingId,
      costPrice,
    });
  }, [targetProfit, shippingId, costPrice]);

  const shippingBlock = useMemo(
    () =>
      formatShippingBlock({
        shippingId,
        dispatchDays,
        prefecture,
      }),
    [shippingId, dispatchDays, prefecture],
  );

  const selectedShipping = getShippingOption(shippingId);
  const rakurakuOptions = MERCARI_SHIPPING_OPTIONS.filter((o) => o.group === "rakuraku");
  const yuyuOptions = MERCARI_SHIPPING_OPTIONS.filter((o) => o.group === "yuyu");
  const buyerOptions = MERCARI_SHIPPING_OPTIONS.filter((o) => o.group === "buyer_pays");

  const handleCopyShipping = async () => {
    try {
      await navigator.clipboard.writeText(shippingBlock);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <Stack spacing={2.5} data-testid="mercari-profit-calculator">
      {/* 1. Primary Dark Readout Console (#060A14 + #1FD1F9 Net Profit) */}
      <Box
        sx={{
          bgcolor: rw.ink,
          color: "#FFFFFF",
          border: `1px solid ${rw.ink}`,
          borderRadius: 0,
          boxShadow: "none",
          p: { xs: 2, sm: 2.5 },
        }}
      >
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            alignItems: { xs: "flex-start", sm: "flex-end" },
            justifyContent: "space-between",
            pb: 2,
            borderBottom: `1px solid ${rw.hairlineDark}`,
          }}
        >
          <Stack spacing={0.5} sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                letterSpacing: "0.08em",
                color: rw.onDarkMuted,
                textTransform: "uppercase",
              }}
            >
              {t.netProfitLabel}
            </Typography>
            <Typography
              data-testid="calc-net-profit"
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: { xs: "2rem", sm: "2.375rem" },
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                fontVariantNumeric: "tabular-nums",
                color: result.netProfit < 0 ? "#FCA5A5" : rw.cyan,
              }}
            >
              {formatJpy(result.netProfit)}
            </Typography>
          </Stack>

          <Box
            sx={{
              px: 1.25,
              py: 0.625,
              bgcolor: "rgba(31, 209, 249, 0.12)",
              border: "1px solid rgba(31, 209, 249, 0.42)",
              borderRadius: 0,
              flexShrink: 0,
            }}
          >
            <Typography
              data-testid="calc-margin"
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.75rem",
                fontWeight: 600,
                color: rw.cyan,
                fontVariantNumeric: "tabular-nums",
                whiteSpace: "nowrap",
              }}
            >
              {`${t.marginLabel}: ${result.profitMarginPct.toFixed(1)}%`}
            </Typography>
          </Box>
        </Stack>

        {/* Breakdown Grid */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "repeat(2, minmax(0, 1fr))", sm: "repeat(3, minmax(0, 1fr))" },
            gap: 1.5,
            pt: 1.75,
          }}
        >
          <Stack spacing={0.25} sx={{ minWidth: 0 }}>
            <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.onDarkMuted }}>
              {t.feeLabel}
            </Typography>
            <Typography
              data-testid="calc-mercari-fee"
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.9375rem",
                fontWeight: 600,
                color: "#FFFFFF",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {result.mercariFee > 0 ? `-${formatJpy(result.mercariFee)}` : "¥0"}
            </Typography>
          </Stack>

          <Stack spacing={0.25} sx={{ minWidth: 0 }}>
            <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.onDarkMuted }}>
              {t.shippingFeeLabel}
            </Typography>
            <Typography
              data-testid="calc-shipping-fee"
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.9375rem",
                fontWeight: 600,
                color: "#FFFFFF",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {result.shippingCost > 0 ? `-${formatJpy(result.shippingCost)}` : "¥0"}
            </Typography>
          </Stack>

          <Stack spacing={0.25} sx={{ minWidth: 0, gridColumn: { xs: "span 2", sm: "auto" } }}>
            <Typography sx={{ fontFamily: fontStacks.mono, fontSize: "0.625rem", color: rw.onDarkMuted }}>
              {t.costDeductionLabel}
            </Typography>
            <Typography
              data-testid="calc-cost-price"
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.9375rem",
                fontWeight: 600,
                color: rw.onDarkSecondary,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {result.costPrice > 0 ? `-${formatJpy(result.costPrice)}` : "¥0"}
            </Typography>
          </Stack>
        </Box>

        {result.belowMinPrice ? (
          <Typography
            sx={{
              mt: 1.5,
              pt: 1.25,
              borderTop: `1px solid ${rw.hairlineDark}`,
              fontFamily: fontStacks.mono,
              fontSize: "0.75rem",
              color: "#FFB869",
            }}
          >
            {t.minPriceWarning}
          </Typography>
        ) : null}
      </Box>

      {/* 2. Price & Cost Inputs */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
          gap: 2,
        }}
      >
        <TextField
          label={t.sellingPriceLabel}
          value={sellingPrice !== undefined && sellingPrice > 0 ? String(sellingPrice) : ""}
          onChange={(e) => onSellingPriceChange(parsePositiveInt(e.target.value))}
          disabled={disabled}
          fullWidth
          inputMode="numeric"
          slotProps={{
            htmlInput: { "data-testid": "calc-selling-price-input" },
            input: {
              startAdornment: <InputAdornment position="start">¥</InputAdornment>,
            },
          }}
        />
        <TextField
          label={t.costPriceLabel}
          value={costPriceInput}
          onChange={(e) => handleCostPriceChange(e.target.value)}
          helperText={t.costPriceHint}
          disabled={disabled}
          fullWidth
          inputMode="numeric"
          slotProps={{
            htmlInput: { "data-testid": "calc-cost-price-input" },
            input: {
              startAdornment: <InputAdornment position="start">¥</InputAdornment>,
            },
          }}
        />
      </Box>

      {/* 3. Shipping Method, Dispatch Days & Prefecture */}
      <Stack spacing={2}>
        <FormControl fullWidth disabled={disabled}>
          <InputLabel id="mercari-shipping-method-label">{t.shippingMethodLabel}</InputLabel>
          <Select
            labelId="mercari-shipping-method-label"
            label={t.shippingMethodLabel}
            value={shippingId}
            onChange={(e) => handleShippingChange(e.target.value as ShippingMethodId)}
            inputProps={{ "data-testid": "calc-shipping-select" }}
          >
            <ListSubheader
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                bgcolor: rw.canvas,
                color: rw.textMuted,
                lineHeight: "32px",
              }}
            >
              {t.groupRakuraku}
            </ListSubheader>
            {rakurakuOptions.map((opt) => (
              <MenuItem key={opt.id} value={opt.id}>
                {`${opt.sizeLabelJa} — ${formatJpy(opt.priceJpy)} (${opt.specNoteJa})`}
              </MenuItem>
            ))}

            <ListSubheader
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                bgcolor: rw.canvas,
                color: rw.textMuted,
                lineHeight: "32px",
              }}
            >
              {t.groupYuyu}
            </ListSubheader>
            {yuyuOptions.map((opt) => (
              <MenuItem key={opt.id} value={opt.id}>
                {`${opt.sizeLabelJa} — ${formatJpy(opt.priceJpy)} (${opt.specNoteJa})`}
              </MenuItem>
            ))}

            <ListSubheader
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                bgcolor: rw.canvas,
                color: rw.textMuted,
                lineHeight: "32px",
              }}
            >
              {t.groupBuyerPays}
            </ListSubheader>
            {buyerOptions.map((opt) => (
              <MenuItem key={opt.id} value={opt.id}>
                {`${opt.displayLabelJa} — ¥0`}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
            gap: 2,
          }}
        >
          <FormControl fullWidth disabled={disabled}>
            <InputLabel id="mercari-dispatch-days-label">{t.dispatchDaysLabel}</InputLabel>
            <Select
              labelId="mercari-dispatch-days-label"
              label={t.dispatchDaysLabel}
              value={dispatchDays}
              onChange={(e) => setDispatchDays(e.target.value as DispatchDays)}
            >
              {DISPATCH_DAY_OPTIONS.map((days) => (
                <MenuItem key={days} value={days}>
                  {days}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl fullWidth disabled={disabled}>
            <InputLabel id="mercari-prefecture-label">{t.prefectureLabel}</InputLabel>
            <Select
              labelId="mercari-prefecture-label"
              label={t.prefectureLabel}
              value={prefecture}
              onChange={(e) => setPrefecture(e.target.value)}
            >
              {JAPAN_PREFECTURES.map((pref) => (
                <MenuItem key={pref} value={pref}>
                  {pref}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
      </Stack>

      <Divider sx={{ borderColor: rw.hairline }} />

      {/* 4. Reverse Target Profit Calculator */}
      <Box
        sx={{
          bgcolor: rw.canvas,
          border: `1px solid ${rw.hairline}`,
          borderRadius: 0,
          boxShadow: "none",
          p: 2,
        }}
      >
        <Stack spacing={1.5}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <CalculateRoundedIcon sx={{ fontSize: 16, color: rw.cyanText }} />
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                color: rw.text,
              }}
            >
              {t.targetProfitTitle}
            </Typography>
          </Stack>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1.5}
            sx={{ alignItems: { xs: "stretch", sm: "center" } }}
          >
            <TextField
              label={t.targetProfitLabel}
              value={targetProfitInput}
              onChange={(e) => setTargetProfitInput(e.target.value.replace(/[^0-9]/g, ""))}
              disabled={disabled}
              size="small"
              inputMode="numeric"
              sx={{ flexGrow: 1, bgcolor: rw.paper }}
              slotProps={{
                htmlInput: { "data-testid": "calc-target-profit-input" },
                input: {
                  startAdornment: <InputAdornment position="start">¥</InputAdornment>,
                },
              }}
            />

            <Button
              variant="contained"
              color="primary"
              disabled={disabled || !recommendedPrice}
              onClick={() => {
                if (recommendedPrice) {
                  onSellingPriceChange(recommendedPrice);
                }
              }}
              data-testid="calc-apply-target-price"
              sx={{
                minHeight: 48,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {recommendedPrice
                ? `${t.applyPriceButton} (${formatJpy(recommendedPrice)})`
                : t.applyPriceButton}
            </Button>
          </Stack>

          {recommendedPrice ? (
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.75rem",
                color: rw.textSecondary,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {`${t.recommendedPriceLabel}: ${formatJpy(recommendedPrice)} (${selectedShipping.sizeLabelJa} ${formatJpy(selectedShipping.priceJpy)})`}
            </Typography>
          ) : null}
        </Stack>
      </Box>

      {/* 5. Formatted Shipping Text Preview + Copy / Append Actions */}
      <Box
        sx={{
          bgcolor: rw.paper,
          border: `1px solid ${rw.hairline}`,
          borderRadius: 0,
          boxShadow: "none",
          p: 2,
        }}
      >
        <Stack spacing={1.5}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <LocalShippingRoundedIcon sx={{ fontSize: 16, color: rw.cyanText }} />
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.04em",
                color: rw.text,
              }}
            >
              {t.shippingBlockTitle}
            </Typography>
          </Stack>

          <Box
            component="pre"
            data-testid="calc-shipping-preview"
            sx={{
              m: 0,
              p: 1.5,
              bgcolor: rw.canvas,
              border: `1px solid ${rw.hairline}`,
              borderRadius: 0,
              fontFamily: fontStacks.sans,
              fontSize: "0.8125rem",
              lineHeight: 1.6,
              color: rw.text,
              whiteSpace: "pre-wrap",
              wordBreak: "break-word",
            }}
          >
            {shippingBlock}
          </Box>

          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={1}
            sx={{ justifyContent: "flex-end" }}
          >
            <Button
              variant="outlined"
              color="primary"
              onClick={handleCopyShipping}
              disabled={disabled}
              startIcon={
                copied ? (
                  <CheckRoundedIcon fontSize="small" />
                ) : (
                  <ContentCopyRoundedIcon fontSize="small" />
                )
              }
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              {copied ? t.copiedShippingBlock : t.copyShippingBlock}
            </Button>

            <Button
              variant="contained"
              color="primary"
              onClick={() => onAppendShippingBlock(shippingBlock)}
              disabled={disabled}
              startIcon={<AddToPhotosRoundedIcon fontSize="small" />}
              data-testid="calc-append-shipping"
              sx={{ width: { xs: "100%", sm: "auto" } }}
            >
              {hasListing ? t.appendToListing : t.appendToNotes}
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Stack>
  );
}
