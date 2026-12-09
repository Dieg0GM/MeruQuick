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
            sx={{ px: 0, color: "text.secondary", fontWeight: 600, fontSize: "0.8125rem" }}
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
          color="text.secondary"
          sx={{ fontWeight: 700 }}
        >
          {title}
        </Typography>
        <Box
          sx={{
            bgcolor: "grey.100",
            color: "text.secondary",
            fontSize: 11,
            fontWeight: 600,
            borderRadius: 999,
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
