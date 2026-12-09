"use client";

import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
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
}

export function WarningsPanel({ result }: WarningsPanelProps) {
  const { messages } = useLocale();
  const { warnings, missingInformation, recommendedPhotos, confidence } =
    result;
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
    hasDetails ||
    lowConfidence.length > 0;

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
