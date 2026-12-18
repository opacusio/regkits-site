import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";
import { HREFLANG_HOME, SITE_NAME, SITE_URL } from "@/config";

const SEO_TITLE = "Проверка ИИ-комплаенса за 5 минут — 243-ФЗ, EU AI Act, закон Вьетнама об ИИ";
const SEO_DESCRIPTION =
  "Бесплатная самодиагностика по девяти режимам: 243-ФЗ и 152-ФЗ (Россия), EU AI Act (ЕС), закон Вьетнама об ИИ 134/2025/QH15 и PDPL, AI Basic Act (Корея), LGPD (Бразилия), законы штатов США и другие. Короткая анкета — оценка риска, список обязанностей и дедлайны. Без регистрации: ответы не покидают браузер.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/ru",
    languages: HREFLANG_HOME,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/ru`,
    locale: "ru_RU",
    images: [{ url: "/og/og-ru.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og/og-ru.png"],
  },
};

export default function RuHome() {
  return <CheckerApp initialLang="ru" />;
}
