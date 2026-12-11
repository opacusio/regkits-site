import type { Metadata, Viewport } from "next";
import { SITE_NAME, SITE_URL } from "@/config";
import "./globals.css";

const SEO_TITLE = "AI Compliance Checker — EU AI Act, Vietnam AI Law & Russia 243-FZ";
const SEO_DESCRIPTION =
  "Free trilingual self-check for AI compliance: answer a short questionnaire and get an indicative risk verdict, applicable obligations and deadlines under the EU AI Act, Vietnam's AI Law and PDPL, and Russia's 243-FZ.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "AI compliance checker",
    "EU AI Act",
    "Regulation (EU) 2024/1689",
    "Vietnam AI Law",
    "Law 134/2025/QH15",
    "Vietnam PDPL",
    "Russia 243-FZ",
    "152-FZ",
    "AI compliance self-assessment",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: SITE_URL,
    locale: "en_GB",
    alternateLocale: ["vi_VN", "ru_RU"],
  },
  twitter: {
    card: "summary",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0F2A5C",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-white text-slate-700">{children}</body>
    </html>
  );
}
