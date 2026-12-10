"use client";

import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DescriptionRoundedIcon from "@mui/icons-material/DescriptionRounded";
import { Box, Button } from "@mui/material";
import Link from "next/link";

import { EmptyState } from "@/components/common/EmptyState";
import { PageHeader } from "@/components/common/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { useLocale } from "@/lib/i18n";
import { rw } from "@/styles/theme";

export function DraftsContent() {
  const { messages } = useLocale();
  return (
    <PageContainer maxWidth="lg" density="tight">
      <PageHeader
        eyebrow="DRAFTS · WORKSPACE"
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

      <Box
        sx={{
          border: `1px solid ${rw.hairline}`,
          borderRadius: 0,
          bgcolor: rw.paper,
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
    </PageContainer>
  );
}
