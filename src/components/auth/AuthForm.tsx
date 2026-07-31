"use client";

import GoogleIcon from "@mui/icons-material/Google";
import MarkEmailReadOutlinedIcon from "@mui/icons-material/MarkEmailReadOutlined";
import { Box, Button, Divider, Stack, TextField, Typography } from "@mui/material";
import Link from "next/link";
import { useState } from "react";

import { PageHeader } from "@/components/common/PageHeader";
import { PageContainer } from "@/components/layout/PageContainer";
import { useLocale } from "@/lib/i18n";

interface AuthFormProps {
  mode: "login" | "signup";
}

export function AuthForm({ mode }: AuthFormProps) {
  const { messages } = useLocale();
  const isLogin = mode === "login";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  if (submitted) {
    return (
      <PageContainer maxWidth="sm">
        <PageHeader
          eyebrow={isLogin ? messages.nav.login : messages.nav.signup}
          title={messages.auth.comingSoon}
          description={messages.auth.comingSoonDescription}
        />
        <Box
          sx={{
            border: 1,
            borderColor: "divider",
            borderRadius: 3,
            bgcolor: "background.paper",
            p: { xs: 3, sm: 4 },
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
              <MarkEmailReadOutlinedIcon sx={{ fontSize: 28 }} />
            </Box>
            <Typography variant="body1" color="text.secondary">
              {isLogin
                ? messages.auth.continueWithMagic
                : messages.auth.continueWithMagic}
            </Typography>
            <Button
              component={Link}
              href={isLogin ? "/signup" : "/login"}
              variant="outlined"
              color="primary"
              size="small"
            >
              {isLogin ? messages.nav.signup : messages.nav.login}
            </Button>
          </Stack>
        </Box>
      </PageContainer>
    );
  }

  return (
    <PageContainer maxWidth="sm" density="default">
      <PageHeader
        eyebrow={isLogin ? messages.nav.login : messages.nav.signup}
        title={isLogin ? messages.auth.loginTitle : messages.auth.signupTitle}
        description={
          isLogin
            ? messages.auth.loginDescription
            : messages.auth.signupDescription
        }
      />

      <Box
        sx={{
          border: 1,
          borderColor: "divider",
          borderRadius: 3,
          bgcolor: "background.paper",
          p: { xs: 3, sm: 4 },
        }}
      >
        <Stack spacing={2.5}>
          <Button
            variant="outlined"
            color="primary"
            size="large"
            fullWidth
            startIcon={<GoogleIcon sx={{ fontSize: 18 }} />}
            disabled
          >
            {messages.auth.continueWithGoogle}
          </Button>

          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Divider sx={{ flexGrow: 1 }} />
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ letterSpacing: "0.04em", textTransform: "uppercase" }}
            >
              {messages.auth.or}
            </Typography>
            <Divider sx={{ flexGrow: 1 }} />
          </Stack>

          <Box component="form" onSubmit={onSubmit}>
            <Stack spacing={2.5}>
              <TextField
                type="email"
                label={messages.auth.emailLabel}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                fullWidth
                size="small"
                autoComplete="email"
                helperText={messages.auth.emailHint}
              />
              {!isLogin ? (
                <TextField
                  type="password"
                  label={messages.auth.passwordLabel}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  fullWidth
                  size="small"
                  autoComplete="new-password"
                  helperText={messages.auth.passwordHint}
                />
              ) : null}
              <Button
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                disabled={submitting}
                fullWidth
              >
                {submitting
                  ? messages.auth.submitPending
                  : isLogin
                    ? messages.auth.submitLogin
                    : messages.auth.submitSignup}
              </Button>
            </Stack>
          </Box>

          <Divider />

          <Stack
            direction="row"
            spacing={1}
            sx={{ justifyContent: "center", alignItems: "center" }}
          >
            <Typography variant="body2" color="text.secondary">
              {isLogin ? messages.auth.noAccount : messages.auth.haveAccount}
            </Typography>
            <Button
              component={Link}
              href={isLogin ? "/signup" : "/login"}
              variant="text"
              color="primary"
              size="small"
            >
              {isLogin ? messages.nav.signup : messages.nav.login}
            </Button>
          </Stack>
        </Stack>
      </Box>

      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ display: "block", textAlign: "center", mt: 3, maxWidth: 380, mx: "auto" }}
      >
        {messages.auth.legalNotice}
      </Typography>
    </PageContainer>
  );
}
