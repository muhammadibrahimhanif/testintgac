import type { Metadata, Viewport } from "next";

// Self-hosted fonts via @fontsource — bundled at build time, zero runtime
// requests to Google Fonts. Only the weights actually used are imported.
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";

import "./globals.css";
import { Providers } from "@/components/shared/providers";
import { BottomNav } from "@/components/shared/bottom-nav";

export const metadata: Metadata = {
  title: "IDN Academy — Leader Dashboard",
  description: "Dashboard pribadi Ketua IDN Academy: piket, ibadah, dan checklist harian.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#f5f6f4",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="min-h-screen antialiased">
        <Providers>
          <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-background">
            <main className="flex-1 pb-24">{children}</main>
            <BottomNav />
          </div>
        </Providers>
      </body>
    </html>
  );
}
