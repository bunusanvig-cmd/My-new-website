import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ScrollProgress } from "@/components/layout/scroll-progress";
import { CursorGlow } from "@/components/layout/cursor-glow";
import { BackgroundEffects } from "@/components/layout/background-effects";
import { ScrollToTop } from "@/components/scroll-to-top";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { CookieBanner } from "@/components/cookie-banner";
import { SeoSchema } from "@/components/seo-schema";
import { site } from "@/constants/site";
import { PageTransition } from "@/components/layout/page-transition";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  metadataBase: new URL(site.url),
  icons: {
    icon: "/favicon.svg"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="noise font-sans">
        <SeoSchema />
        <ScrollProgress />
        <CursorGlow />
        <div className="relative">
          <BackgroundEffects />
          <Navbar />
          <main className="relative z-10">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </div>
        <ScrollToTop />
        <WhatsAppButton />
        <CookieBanner />
        <Toaster />
      </body>
    </html>
  );
}
