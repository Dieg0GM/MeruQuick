"use client";

import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import SearchOffRoundedIcon from "@mui/icons-material/SearchOffRounded";
import { Box, Button, Stack } from "@mui/material";
import Link from "next/link";

import { PageHeader } from "@/components/common/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { useLocale } from "@/lib/i18n";

interface Props {
  id: string;
}

export function DraftDetailContent({ id }: Props) {
  const { messages } = useLocale();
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
          borderRadius: 3,
          bgcolor: "background.paper",
          py: { xs: 5, sm: 7 },
          px: 3,
        }}
      >
        <Stack spacing={2.5} sx={{ alignItems: "center", textAlign: "center" }}>
          <Box
            aria-hidden
            sx={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              bgcolor: "primary.50",
              color: "primary.main",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SearchOffRoundedIcon sx={{ fontSize: 28 }} />
          </Box>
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
