import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";
import { HREFLANG_HOME, SITE_NAME, SITE_URL } from "@/config";

const SEO_TITLE = "AIコンプライアンス 5分チェック — EU AI Act · AI基本法 · ベトナムAI法";
const SEO_DESCRIPTION =
  "無料の自己診断: 短い設問に答えるだけで、EU AI Act、韓国AI基本法（2026年1月22日施行）、ベトナムLuật AI 134/2025/QH15 + PDPL 91/2025、ロシア243-FZに関するリスク水準・義務リスト・期限を取得できます。登録不要 — 回答はブラウザから出ません。";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/ja",
    languages: HREFLANG_HOME,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/ja`,
    locale: "ja_JP",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og/og-default.png"],
  },
};

export default function JaHome() {
  return <CheckerApp initialLang="ja" />;
}
