import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import { REFUND } from "@/components/legal/refund";

export const metadata: Metadata = {
  title: "Политика возврата — RegKit",
  description:
    "Возврат за цифровые комплекты: 7 дней, если файлы не скачивались; бесплатная пересылка при проблемах доставки; двойная оплата возвращается полностью. Проект v1.0, декабрь 2026.",
  alternates: { canonical: "/legal/ru/refund/" },
  robots: { index: true, follow: true },
};

export default function RuRefundPage() {
  return <LegalPage doc={REFUND.ru} lang="ru" current="refund" homeHref="/ru/" />;
}
