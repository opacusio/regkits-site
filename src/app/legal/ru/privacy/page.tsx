import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { PRIVACY } from "@/components/legal/privacy";

export const metadata: Metadata = {
  title: "Политика обработки персональных данных — RegKit",
  description:
    "Какие данные собирает regkits.com (только ваш e-mail, если вы его вводите), какие не собирает (ответы чекера), сроки хранения и ваши права. Проект v1.0, декабрь 2026.",
  alternates: { canonical: "/legal/ru/privacy/" },
  robots: { index: true, follow: true },
};

export default function RuPrivacyPage() {
  return <LegalPage doc={PRIVACY.ru} lang="ru" current="privacy" homeHref="/ru/" />;
}
