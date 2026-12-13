import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { TERMS } from "@/components/legal/terms";

export const metadata: Metadata = {
  title: "Условия продажи (оферта) — RegKit",
  description:
    "Условия продажи комплектов RegKit: реквизиты продавца, доставка на e-mail в течение рабочего дня, лицензия, способы оплаты и порядок споров. Проект v1.0, декабрь 2026.",
  alternates: { canonical: "/legal/ru/terms/" },
  robots: { index: true, follow: true },
};

export default function RuTermsPage() {
  return <LegalPage doc={TERMS.ru} lang="ru" current="terms" homeHref="/ru/" />;
}
