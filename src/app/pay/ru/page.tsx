import type { Metadata } from "next";
import { PayShell, PayRuSection, PayCrossLinks } from "@/components/pay/Sections";

export const metadata: Metadata = {
  title: "Оплата и доставка — RegKit (Россия: СБП и реквизиты ИП)",
  description:
    "Оплата китов RegKit из России: СБП «Плати QR» и перевод по реквизитам ИП Копылов А.П. (Сбербанк). Файлы приходят на e-mail в течение одного рабочего дня. Промокод FIRST10 — скидка 20%.",
  alternates: {
    canonical: "/pay/ru/",
    languages: { en: "/pay/en/", ru: "/pay/ru/", vi: "/pay/vn/", "x-default": "/pay/" },
  },
};

export default function PayRuPage() {
  return (
    <PayShell
      badge="Оплата — Россия"
      title="Оплата и доставка RegKit"
      contactLabel="Вопросы по оплате:"
      homeHref="/ru/"
      intro={
        <>
          Вы переводите деньги напрямую ИП — без посредников, подписок и автосписаний. Файлы
          приходят на e-mail в течение одного рабочего дня. Промокод{" "}
          <span className="font-bold text-navy-900">FIRST10</span> — скидка 20% для первых 10
          покупателей: просто укажите его в письме.
        </>
      }
    >
      <PayRuSection />
      <PayCrossLinks current="ru" />
    </PayShell>
  );
}
