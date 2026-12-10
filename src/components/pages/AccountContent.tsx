"use client";

import CreditCardRoundedIcon from "@mui/icons-material/CreditCardRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PersonOutlineRoundedIcon from "@mui/icons-material/PersonOutlineRounded";
import SecurityRoundedIcon from "@mui/icons-material/SecurityRounded";
import {
  Box,
  Button,
  Chip,
  Divider,
  Stack,
  Typography,
} from "@mui/material";
import Link from "next/link";

import { IconBadge } from "@/components/common/IconBadge";
import { PageHeader } from "@/components/common/PageHeader";
import { Section } from "@/components/common/Section";
import { PageContainer } from "@/components/layout/PageContainer";
import { fontStacks, rw } from "@/styles/theme";
import { useLocale } from "@/lib/i18n";

export function AccountContent() {
  const { messages } = useLocale();
  return (
    <PageContainer maxWidth="md" density="default">
      <PageHeader
        eyebrow="ACCOUNT · SETTINGS"
        title={messages.account.title}
        description={messages.account.description}
      />

      <Stack spacing={3}>
        <Section
          eyebrow={messages.account.profileSectionTitle}
          title={messages.account.profileSectionDescription}
          actions={
            <IconBadge tone="primary" size="md">
              <PersonOutlineRoundedIcon sx={{ fontSize: 18 }} />
            </IconBadge>
          }
          density="comfortable"
        >
          <Stack spacing={2.5}>
            <ProfileRow
              label={messages.account.profileName}
              value="—"
              hint={messages.account.profileAnonymous}
            />
            <Divider />
            <ProfileRow
              label={messages.account.profileEmail}
              value="—"
              hint={messages.account.profileAnonymous}
            />
          </Stack>
        </Section>

        <Section
          eyebrow={messages.account.planSectionTitle}
          title={messages.account.planSectionDescription}
          actions={
            <IconBadge tone="violet" size="md">
              <CreditCardRoundedIcon sx={{ fontSize: 18 }} />
            </IconBadge>
          }
        >
          <Stack
            direction={{ xs: "column", sm: "row" }}
            spacing={2}
            sx={{
              alignItems: { xs: "flex-start", sm: "center" },
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Stack spacing={0.5}>
              <Stack
                direction="row"
                spacing={1}
                sx={{ alignItems: "center" }}
              >
                <Typography
                  variant="overline"
                  color="text.secondary"
                  sx={{ fontWeight: 700 }}
                >
                  {messages.account.planCurrent}
                </Typography>
                <Chip
                  size="small"
                  label={messages.account.planCurrentFree}
                  sx={{
                    borderRadius: 0,
                    bgcolor: rw.cyan,
                    color: rw.ink,
                    fontFamily: fontStacks.mono,
                    fontWeight: 600,
                    letterSpacing: "0.06em",
                  }}
                />
              </Stack>
              <Typography
                variant="body1"
                sx={{ fontWeight: 600, color: "text.primary" }}
              >
                {messages.plan.freeName}
              </Typography>
            </Stack>
            <Button
              component={Link}
              href="/plan"
              variant="contained"
              color="primary"
              size="small"
            >
              {messages.account.planUpgrade}
            </Button>
          </Stack>
        </Section>

        <Section
          eyebrow={messages.account.sessionSectionTitle}
          title={messages.account.sessionSectionDescription}
          actions={
            <IconBadge tone="neutral" size="md">
              <SecurityRoundedIcon sx={{ fontSize: 18 }} />
            </IconBadge>
          }
        >
          <Stack spacing={2.5}>
            <Typography variant="body2" color="text.secondary">
              {messages.account.sessionAnonymousNote}
            </Typography>
            <Divider />
            <Stack
              direction="row"
              spacing={1}
              sx={{ justifyContent: "flex-end" }}
            >
              <Button
                variant="outlined"
                color="primary"
                startIcon={<LogoutRoundedIcon fontSize="small" />}
                size="small"
                disabled
              >
                {messages.account.sessionSignOut}
              </Button>
            </Stack>
          </Stack>
        </Section>
      </Stack>
    </PageContainer>
  );
}

function ProfileRow({
  label,
  value,
  hint,
}: {
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={{ xs: 0.5, sm: 2 }}
      sx={{ alignItems: { xs: "flex-start", sm: "center" } }}
    >
      <Box sx={{ minWidth: { sm: 140 } }}>
        <Typography
          variant="overline"
          sx={{ fontFamily: fontStacks.mono, color: rw.textMuted, fontWeight: 600 }}
        >
          {label}
        </Typography>
      </Box>
      <Box>
        <Typography
          variant="body1"
          sx={{ color: "text.primary", fontWeight: 500 }}
        >
          {value}
        </Typography>
        {hint ? (
          <Typography variant="caption" color="text.secondary">
            {hint}
          </Typography>
        ) : null}
      </Box>
    </Stack>
  );
}
