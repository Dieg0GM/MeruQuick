"use client";

import CheckCircleOutlineRoundedIcon from "@mui/icons-material/CheckCircleOutlineRounded";
import LinkRoundedIcon from "@mui/icons-material/LinkRounded";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState } from "react";

import { useLocale } from "@/lib/i18n";
import type { ScrapedProduct } from "@/schemas/url-import";
import { fontStacks, rw } from "@/styles/theme";

export interface UrlReferenceImporterProps {
  onImport: (product: ScrapedProduct) => void;
  disabled?: boolean;
}

const FALLBACK = {
  title: "商品URLから仕様を自動入力（任意）",
  placeholder: "https://www.amazon.co.jp/... や楽天・メーカー製品URL",
  button: "URLから取得",
  importing: "取得中...",
  successPrefix: "取得完了",
  errorInvalid: "有効な商品URL（https://...）を入力してください。",
  errorBlocked: "このサイトは自動取得を制限しているため、手動で入力してください。",
  errorGeneric: "URLから商品情報を取得できませんでした。",
};

export function UrlReferenceImporter({
  onImport,
  disabled = false,
}: UrlReferenceImporterProps) {
  const { messages } = useLocale();
  const t = messages.urlImporter ?? FALLBACK;

  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [importedHost, setImportedHost] = useState<string | null>(null);

  const handleImport = async () => {
    const trimmed = url.trim();
    if (!trimmed) {
      setError(t.errorInvalid);
      return;
    }

    setLoading(true);
    setError(null);
    setImportedHost(null);

    try {
      const res = await fetch("/api/scrape-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: trimmed }),
      });

      const body = (await res.json().catch(() => null)) as
        | ScrapedProduct
        | { error?: { code?: string; message?: string } }
        | null;

      if (!res.ok || !body || "error" in body || !("sourceHost" in body)) {
        const code = body && "error" in body ? body.error?.code : undefined;
        if (code === "INVALID_URL" || code === "INVALID_BODY") {
          setError(t.errorInvalid);
        } else if (code === "SCRAPE_BLOCKED" || res.status === 403) {
          setError(t.errorBlocked);
        } else {
          setError(t.errorGeneric);
        }
        return;
      }

      onImport(body);
      setImportedHost(body.sourceHost);
    } catch {
      setError(t.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      data-testid="url-reference-importer"
      sx={{
        bgcolor: rw.canvas,
        border: `1px solid ${rw.hairline}`,
        borderRadius: 0,
        boxShadow: "none",
        p: { xs: 1.5, sm: 2 },
      }}
    >
      <Stack spacing={1.25}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 22,
              height: 22,
              bgcolor: rw.ink,
              color: rw.cyan,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 0,
              flexShrink: 0,
            }}
          >
            <LinkRoundedIcon sx={{ fontSize: 14 }} />
          </Box>
          <Typography
            sx={{
              fontFamily: fontStacks.mono,
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.04em",
              color: rw.text,
            }}
          >
            {t.title}
          </Typography>
        </Stack>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          sx={{ alignItems: { xs: "stretch", sm: "center" } }}
        >
          <TextField
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (error) setError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                void handleImport();
              }
            }}
            placeholder={t.placeholder}
            size="small"
            fullWidth
            disabled={disabled || loading}
            sx={{ bgcolor: rw.paper }}
            slotProps={{
              htmlInput: {
                "data-testid": "url-importer-input",
                type: "url",
              },
            }}
          />

          <Button
            variant="contained"
            color="primary"
            disabled={disabled || loading || !url.trim()}
            onClick={() => void handleImport()}
            data-testid="url-importer-submit"
            startIcon={
              loading ? (
                <CircularProgress size={14} thickness={5} sx={{ color: rw.ink }} />
              ) : (
                <LinkRoundedIcon fontSize="small" />
              )
            }
            sx={{
              minHeight: 40,
              borderRadius: 0,
              whiteSpace: "nowrap",
              flexShrink: 0,
            }}
          >
            {loading ? t.importing : t.button}
          </Button>
        </Stack>

        {error ? (
          <Alert
            severity="warning"
            data-testid="url-importer-error"
            sx={{ py: 0.5, borderRadius: 0 }}
          >
            {error}
          </Alert>
        ) : null}

        {importedHost ? (
          <Stack
            direction="row"
            spacing={0.75}
            data-testid="url-importer-success"
            sx={{ alignItems: "center", color: rw.cyanText }}
          >
            <CheckCircleOutlineRoundedIcon sx={{ fontSize: 15 }} />
            <Typography
              sx={{
                fontFamily: fontStacks.mono,
                fontSize: "0.75rem",
                fontWeight: 600,
              }}
            >
              {`${t.successPrefix}: ${importedHost}`}
            </Typography>
          </Stack>
        ) : null}
      </Stack>
    </Box>
  );
}
