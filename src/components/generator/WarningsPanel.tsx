"use client";

import {
  Alert,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography,
} from "@mui/material";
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

  const lowConfidence = (
    Object.entries(confidence) as Array<
      [keyof typeof confidence, number]
    >
  ).filter(([, v]) => v < 0.6);

  const hasContent =
    warnings.length > 0 ||
    missingInformation.length > 0 ||
    recommendedPhotos.length > 0 ||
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
    <Stack spacing={2.5}>
      {warnings.length > 0 ? (
        <Block title={messages.generator.warningsTitle} count={warnings.length}>
          <Stack spacing={1}>
            {warnings.map((w, i) => (
              <Alert
                key={`warn-${i}`}
                severity="warning"
                icon={<ErrorOutlineRoundedIcon fontSize="small" />}
              >
                {w}
              </Alert>
            ))}
          </Stack>
        </Block>
      ) : null}

      {missingInformation.length > 0 ? (
        <Block
          title={messages.generator.missingInfoTitle}
          count={missingInformation.length}
        >
          <List dense disablePadding>
            {missingInformation.map((m, i) => (
              <ListItem key={`miss-${i}`} disableGutters sx={{ px: 0 }}>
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
              <ListItem key={`photo-${i}`} disableGutters sx={{ px: 0 }}>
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

      {lowConfidence.length > 0 ? (
        <Block
          title={messages.generator.confidenceLabel}
          count={lowConfidence.length}
        >
          <Stack spacing={0.5}>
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
