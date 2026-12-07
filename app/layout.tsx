import type { Metadata, Viewport } from "next";
import "./globals.css";
import { LanguageProvider } from "@/components/language-provider";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Siri — Field Notes", template: "%s · Siri" },
  description:
    "Siri 的双语个人作品集：跨学科的学习记录、真实经历与联系入口。A bilingual portfolio of field notes, verified experience and a way to get in touch.",
  applicationName: "Siri — Field Notes",
  authors: [{ name: "Siri" }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "zh_CN",
    alternateLocale: "en_US",
    title: "Siri — Field Notes",
    description: "双语个人作品集：跨学科的学习记录、真实经历与联系入口。",
    siteName: "Siri — Field Notes",
  },
  twitter: {
    card: "summary",
    title: "Siri — Field Notes",
    description: "A bilingual portfolio of field notes and verified experience.",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a2039",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <LanguageProvider>
          <a href="#main-content" className="ink-button skip-link">
            跳至主要内容
          </a>
          <div className="site-shell">
            <SiteHeader />
            <main id="main-content">{children}</main>
          </div>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
