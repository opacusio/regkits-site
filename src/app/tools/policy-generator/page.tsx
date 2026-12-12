import type { Metadata } from "next";
import { SITE_URL } from "@/config";
import PolicyGeneratorClient from "./PolicyGeneratorClient";

const SEO_TITLE = "Генератор политики обработки персональных данных (152-ФЗ) — бесплатно";
const SEO_DESCRIPTION =
  "Ответьте на несколько вопросов и получите черновик политики обработки персональных данных для сайта по 152-ФЗ: состав данных, цели, правовые основания, права субъектов и контакты оператора. Бесплатно, без регистрации, текст можно скопировать и скачать.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/tools/policy-generator",
  },
  openGraph: {
    type: "website",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/tools/policy-generator`,
    images: [{ url: "/og/og-default.png", width: 1200, height: 630 }],
  },
};

export default function PolicyGeneratorPage() {
  return <PolicyGeneratorClient />;
}
