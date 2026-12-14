import type { Metadata, Viewport } from "next";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { Box, CssBaseline, ThemeProvider } from "@mui/material";
import { Geist, Geist_Mono, Noto_Sans_JP } from "next/font/google";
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

// Japanese glyphs for both the sans and mono stacks (Geist has no
// CJK coverage). Not preloaded: the browser fetches only the unicode
// ranges it actually needs.
const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: "メルQuick — MeruQuick",
  description:
    "Generate optimized marketplace listings from product photos with AI.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#060A14",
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
      className={`${geistSans.variable} ${geistMono.variable} ${notoSansJp.variable}`}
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
              {process.env.NODE_ENV !== "production" ? (
                <Suspense fallback={null}>
                  <MobileRuntimeDebug />
                </Suspense>
              ) : null}
            </LocaleProvider>
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
