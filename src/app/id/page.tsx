import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";
import { HREFLANG_HOME, SITE_NAME, SITE_URL } from "@/config";

const SEO_TITLE = "Cek kepatuhan AI 5 menit — EU AI Act, UU PDP, Luật AI Vietnam";
const SEO_DESCRIPTION =
  "Penilaian mandiri gratis: jawab kuesioner singkat dan dapatkan tingkat risiko, daftar kewajiban, serta tenggat untuk EU AI Act, UU PDP Indonesia, Luật AI 134/2025/QH15 + PDPL 91/2025 Vietnam, dan 243-FZ Rusia. Tanpa registrasi — jawaban tidak keluar dari browser.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/id",
    languages: HREFLANG_HOME,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/id`,
    locale: "id_ID",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og/og-default.png"],
  },
};

export default function IdHome() {
  return <CheckerApp initialLang="id" />;
}
