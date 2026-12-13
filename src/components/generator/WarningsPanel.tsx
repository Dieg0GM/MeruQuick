"use client";

import AddToPhotosRoundedIcon from "@mui/icons-material/AddToPhotosRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import GppMaybeRoundedIcon from "@mui/icons-material/GppMaybeRounded";
import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";
import {
  Alert,
  Box,
  Button,
  Collapse,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";
import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import ErrorOutlineRoundedIcon from "@mui/icons-material/ErrorOutlineRounded";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import PhotoCameraRoundedIcon from "@mui/icons-material/PhotoCameraRounded";

import { fontStacks, rw } from "@/styles/theme";
import { useLocale } from "@/lib/i18n";
import type { AnalyzeResult } from "@/schemas/ai-analysis";

interface WarningsPanelProps {
  result: AnalyzeResult;
  /** Optional handler to insert formatted detected flaws into the listing description or notes. */
  onInsertFlaws?: (flawsBlock: string) => void;
  /** Whether a generated listing already exists (affects insert button copy). */
  hasListing?: boolean;
}

export function WarningsPanel({
  result,
  onInsertFlaws,
  hasListing = false,
}: WarningsPanelProps) {
  const { messages } = useLocale();
  const {
    warnings,
    missingInformation,
    recommendedPhotos,
    confidence,
    detectedFlaws = [],
    policyAlerts = [],
  } = result;
  const [detailsOpen, setDetailsOpen] = useState(false);

  const lowConfidence = (
    Object.entries(confidence) as Array<
      [keyof typeof confidence, number]
    >
  ).filter(([, v]) => v < 0.6);

  const hasDetails =
    missingInformation.length > 0 || recommendedPhotos.length > 0;

  const hasContent =
    warnings.length > 0 ||
    detectedFlaws.length > 0 ||
    policyAlerts.length > 0 ||
    hasDetails ||
    lowConfidence.length > 0;

  const formatFlawsBlock = () =>
    [
      "【状態・キズ等の確認事項】",
      ...detectedFlaws.map((f) => `・${f}`),
      "※写真にて状態をご確認のうえご購入ください。",
    ].join("\n");

  if (!hasContent) {
    return (
      <Alert
        icon={<CheckCircleOutlineRoundedIcon fontSize="small" />}
        severity="success"
      >
        {messages.generator.authenticityTitle ? "—" : "All looks good"}
      </Alert>
    );
  }

  return (
    <Stack spacing={1.5}>
      {policyAlerts.length > 0 ? (
        <Box
          data-testid="policy-alerts-panel"
          sx={{
            border: `1px solid ${rw.ink}`,
            borderRadius: 0,
            bgcolor: rw.paper,
            overflow: "hidden",
          }}
        >
          <Stack
            direction="row"
            spacing={1}
            sx={{
              alignItems: "center",
              justifyContent: "space-between",
              px: 1.75,
              py: 1,
              bgcolor: rw.ink,
              color: "#FFFFFF",
            }}
          >
            <Stack direction="row" spacing={1} sx={{ alignItems: "center", minWidth: 0 }}>
              <GppMaybeRoundedIcon sx={{ fontSize: 16, color: rw.cyan, flexShrink: 0 }} />
              <Typography
                sx={{
                  fontFamily: fontStacks.mono,
                  fontSize: "0.72rem",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  color: "#FFFFFF",
                }}
              >
                {messages.generator.policyAlertsTitle ?? "メルカリ出品ポリシー確認アラート"}
              </Typography>
            </Stack>
            <Box
              sx={{
                px: 0.75,
                py: 0.125,
                border: `1px solid ${rw.cyan}`,
                color: rw.cyan,
                fontFamily: fontStacks.mono,
                fontSize: "0.6875rem",
                fontWeight: 700,
                borderRadius: 0,
                flexShrink: 0,
              }}
            >
              {policyAlerts.length}
            </Box>
          </Stack>
          <List dense disablePadding sx={{ px: 1.75, py: 1 }}>
            {policyAlerts.map((alert, i) => (
              <ListItem key={`policy-${i}`} disableGutters sx={{ py: 0.5, alignItems: "flex-start" }}>
                <ListItemIcon sx={{ minWidth: 24, mt: 0.25, color: rw.cyanText }}>
                  <ErrorOutlineRoundedIcon sx={{ fontSize: 16 }} />
                </ListItemIcon>
                <ListItemText
                  primary={alert}
                  slotProps={{
                    primary: {
                      variant: "body2",
                      sx: { color: rw.text, lineHeight: 1.55 },
                    },
                  }}
                />
              </ListItem>
            ))}
          </List>
        </Box>
      ) : null}

      {detectedFlaws.length > 0 ? (
        <Box
          data-testid="detected-flaws-panel"
          sx={{
            border: `1px solid ${rw.hairline}`,
            borderRadius: 0,
            bgcolor: rw.canvas,
            p: 1.75,
          }}
        >
          <Stack spacing={1.25}>
            <Stack
              direction={{ xs: "column", sm: "row" }}
              spacing={1}
              sx={{
                alignItems: { xs: "flex-start", sm: "center" },
                justifyContent: "space-between",
              }}
            >
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", minWidth: 0 }}>
                <ReportProblemOutlinedIcon sx={{ fontSize: 17, color: rw.cyanText, flexShrink: 0 }} />
                <Typography
                  sx={{
                    fontFamily: fontStacks.mono,
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    letterSpacing: "0.05em",
                    color: rw.text,
                  }}
                >
                  {messages.generator.detectedFlawsTitle ?? "検出された傷・使用感（返品防止）"}
                </Typography>
                <Box
                  sx={{
                    bgcolor: rw.paper,
                    color: rw.text,
                    border: `1px solid ${rw.hairline}`,
                    fontFamily: fontStacks.mono,
                    fontSize: 11,
                    fontWeight: 600,
                    borderRadius: 0,
                    px: 0.75,
                    py: 0.125,
                  }}
                >
                  {detectedFlaws.length}
                </Box>
              </Stack>

              {onInsertFlaws ? (
                <Button
                  size="small"
                  variant="outlined"
                  color="primary"
                  startIcon={<AddToPhotosRoundedIcon fontSize="small" />}
                  onClick={() => onInsertFlaws(formatFlawsBlock())}
                  data-testid="insert-flaws-button"
                  sx={{
                    borderRadius: 0,
                    borderColor: rw.ink,
                    color: rw.ink,
                    fontWeight: 600,
                    width: { xs: "100%", sm: "auto" },
                    "&:hover": {
                      borderColor: rw.cyan,
                      bgcolor: "rgba(31, 209, 249, 0.1)",
                    },
                  }}
                >
                  {hasListing
                    ? (messages.generator.insertFlawsToListing ?? "説明文に状態メモを追記")
                    : (messages.generator.insertFlawsToNotes ?? "状態メモに挿入")}
                </Button>
              ) : null}
            </Stack>

            <List dense disablePadding>
              {detectedFlaws.map((flaw, i) => (
                <ListItem key={`flaw-${i}`} disableGutters sx={{ py: 0.25, alignItems: "flex-start" }}>
                  <Box
                    component="span"
                    sx={{
                      width: 6,
                      height: 6,
                      bgcolor: rw.cyan,
                      mt: "8px",
                      mr: 1.25,
                      flexShrink: 0,
                    }}
                  />
                  <ListItemText
                    primary={flaw}
                    slotProps={{
                      primary: {
                        variant: "body2",
                        sx: { color: rw.text, lineHeight: 1.55 },
                      },
                    }}
                  />
                </ListItem>
              ))}
            </List>
          </Stack>
        </Box>
      ) : null}

      {warnings.length > 0 ? (
        <Block title={messages.generator.warningsTitle} count={warnings.length}>
          <Stack spacing={0.75}>
            {warnings.map((w, i) => (
              <Alert
                key={`warn-${i}`}
                severity="warning"
                icon={<ErrorOutlineRoundedIcon fontSize="small" />}
                sx={{ py: 0.75 }}
              >
                {w}
              </Alert>
            ))}
          </Stack>
        </Block>
      ) : null}

      {lowConfidence.length > 0 ? (
        <Block
          title={messages.generator.confidenceLabel}
          count={lowConfidence.length}
        >
          <Stack spacing={0.25}>
            {lowConfidence.map(([k, v]) => (
              <Typography
                key={k}
                variant="body2"
                color="text.secondary"
                sx={{ fontVariantNumeric: "tabular-nums" }}
              >
                {`${k}: ${(v * 100).toFixed(0)}%`}
              </Typography>
            ))}
          </Stack>
        </Block>
      ) : null}

      {hasDetails ? (
        <Box>
          <Button
            size="small"
            variant="text"
            onClick={() => setDetailsOpen((o) => !o)}
            endIcon={
              <ExpandMoreRoundedIcon
                sx={{
                  transform: detailsOpen ? "rotate(180deg)" : "none",
                  transition: "transform 0.2s",
                }}
              />
            }
            sx={{ px: 0, color: rw.cyanText, fontFamily: fontStacks.mono, fontWeight: 500, fontSize: "0.75rem" }}
          >
            詳細を見る
          </Button>
          <Collapse in={detailsOpen}>
            <Stack spacing={1.5} sx={{ mt: 1 }}>
              {missingInformation.length > 0 ? (
                <Block
                  title={messages.generator.missingInfoTitle}
                  count={missingInformation.length}
                >
                  <List dense disablePadding>
                    {missingInformation.map((m, i) => (
                      <ListItem key={`miss-${i}`} disableGutters sx={{ px: 0, py: 0.25 }}>
                        <ListItemIcon sx={{ minWidth: 28, color: "info.main" }}>
                          <InfoOutlinedIcon fontSize="small" />
                        </ListItemIcon>
                        <ListItemText
                          primary={m}
                          slotProps={{ primary: { variant: "body2" } }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Block>
              ) : null}

              {recommendedPhotos.length > 0 ? (
                <Block
                  title={messages.generator.photosRecommendedTitle}
                  count={recommendedPhotos.length}
                >
                  <List dense disablePadding>
                    {recommendedPhotos.map((p, i) => (
                      <ListItem key={`photo-${i}`} disableGutters sx={{ px: 0, py: 0.25 }}>
                        <ListItemIcon sx={{ minWidth: 28, color: "text.secondary" }}>
                          <PhotoCameraRoundedIcon fontSize="small" />
                        </ListItemIcon>
                        <ListItemText
                          primary={p}
                          slotProps={{ primary: { variant: "body2" } }}
                        />
                      </ListItem>
                    ))}
                  </List>
                </Block>
              ) : null}
            </Stack>
          </Collapse>
        </Box>
      ) : null}
    </Stack>
  );
}

interface BlockProps {
  title: string;
  count: number;
  children: React.ReactNode;
}

function Block({ title, count, children }: BlockProps) {
  return (
    <Box>
      <Stack
        direction="row"
        spacing={1}
        sx={{ alignItems: "center", mb: 1 }}
      >
        <Typography
          variant="overline"
          sx={{
            fontFamily: fontStacks.mono,
            color: rw.textSecondary,
            fontWeight: 600,
            letterSpacing: "0.08em",
          }}
        >
          {title}
        </Typography>
        <Box
          sx={{
            bgcolor: rw.canvas,
            color: rw.text,
            border: `1px solid ${rw.hairline}`,
            fontFamily: fontStacks.mono,
            fontSize: 11,
            fontWeight: 600,
            borderRadius: 0,
            px: 0.75,
            py: 0.125,
          }}
        >
          {count}
        </Box>
      </Stack>
      {children}
    </Box>
  );
}
