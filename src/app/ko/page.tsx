import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";
import { HREFLANG_HOME, SITE_NAME, SITE_URL } from "@/config";

const SEO_TITLE = "AI 컴플라이언스 5분 자가진단 — EU AI Act · 한국 AI 기본법 · 베트남 AI 법";
const SEO_DESCRIPTION =
  "무료 자가진단: 짧은 설문에 답하면 EU AI Act, 한국 AI 기본법(2026년 1월 22일 시행), 베트남 Luật AI 134/2025/QH15 + PDPL 91/2025, 러시아 243-FZ에 대한 위험 수준, 의무 목록, 기한을 받습니다. 등록 불필요 — 답변은 브라우저를 벗어나지 않습니다.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/ko",
    languages: HREFLANG_HOME,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/ko`,
    locale: "ko_KR",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og/og-default.png"],
  },
};

export default function KoHome() {
  return <CheckerApp initialLang="ko" />;
}
