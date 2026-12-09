import type { Metadata, Viewport } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";

import { MobileRuntimeDebug } from "@/components/debug/MobileRuntimeDebug";
import { AppHeader } from "@/components/layout/AppHeader";
import { MobileNav } from "@/components/layout/MobileNav";
import { SessionBootstrap } from "@/features/auth/SessionBootstrap";
import { DEFAULT_LOCALE, LocaleProvider, LOCALE_STORAGE_KEY } from "@/lib/i18n";
import { theme } from "@/styles/theme";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "メルQuick — MeruQuick",
  description:
    "Generate optimized marketplace listings from product photos with AI.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4F46E5",
};

/**
 * Runs before React hydrates to align <html lang> with the user's
 * stored preference. The provider will read localStorage again and
 * re-render the tree in that locale; this script only prevents the
 * browser from briefly announcing the wrong language.
 */
const langBootstrapScript = `(function(){try{var l=localStorage.getItem(${JSON.stringify(LOCALE_STORAGE_KEY)});if(l)document.documentElement.lang=l;}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang={DEFAULT_LOCALE}
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: langBootstrapScript }}
        />
      </head>
      <body>
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            <LocaleProvider initialLocale={DEFAULT_LOCALE}>
              <SessionBootstrap />
              <AppHeader />
              <Box
                component="main"
                sx={{ pb: { xs: "calc(72px + env(safe-area-inset-bottom))", md: 0 } }}
              >
                {children}
              </Box>
              <MobileNav />
              <Suspense fallback={null}>
                <MobileRuntimeDebug />
              </Suspense>
            </LocaleProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
