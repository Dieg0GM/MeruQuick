"use client";

import { Box, Button, Divider, Stack, Typography } from "@mui/material";
import Link from "next/link";

import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { useLocale } from "@/lib/i18n";
import { landingColors, landingInnerSx } from "../landingStyles";

export function LandingFooter() {
  const { messages } = useLocale();
  const links = [
    [messages.nav.generator, "/generator"],
    [messages.nav.drafts, "/drafts"],
    [messages.nav.plan, "/plan"],
    [messages.nav.account, "/account"],
  ] as const;

  return (
    <Box component="footer" sx={{ width: "100%", bgcolor: landingColors.backgroundDeep, color: landingColors.text, borderTop: `1px solid ${landingColors.border}` }}>
      <Box sx={{ ...landingInnerSx, py: { xs: 7, md: 9 } }}>
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.35fr 1fr auto" }, gap: { xs: 4, md: 6 }, alignItems: "start" }}>
          <Stack spacing={1.25}>
            <Typography sx={{ color: landingColors.primary, fontSize: "1.5rem", fontWeight: 760 }}>{messages.appName}</Typography>
            <Typography sx={{ color: landingColors.textMuted, maxWidth: 520, fontSize: { xs: "1rem", md: "1.0625rem" }, lineHeight: 1.65 }}>{messages.tagline}</Typography>
          </Stack>
          <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: 1 }}>
            {links.map(([label, href]) => <Button key={href} component={Link} href={href} variant="text" sx={{ color: landingColors.textMuted, fontSize: "1rem", justifyContent: "flex-start", "&:hover": { color: landingColors.primary, bgcolor: "transparent" } }}>{label}</Button>)}
          </Box>
          <LanguageSwitcher />
        </Box>
        <Divider sx={{ my: 4, borderColor: landingColors.border }} />
        <Typography sx={{ color: landingColors.textMuted, fontSize: "0.875rem" }}>© 2026 {messages.appName}</Typography>
      </Box>
    </Box>
  );
}
