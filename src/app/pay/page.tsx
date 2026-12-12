import type { Metadata } from "next";
import {
  PayShell,
  PayRuSection,
  PayVnSection,
  PayEnSection,
} from "@/components/pay/Sections";
import PayGate from "@/components/pay/PayGate";

export const metadata: Metadata = {
  title: "Оплата и доставка — RegKit | Payment · Thanh toán",
  description:
    "Оплата китов RegKit: СБП/перевод по реквизитам для клиентов из России (ИП Копылов А.П., Сбер) и VietQR BIDV для Вьетнама. Файлы приходят на e-mail в течение одного рабочего дня.",
  alternates: {
    canonical: "/pay",
    languages: { en: "/pay/en/", ru: "/pay/ru/", vi: "/pay/vn/", "x-default": "/pay/" },
  },
};

export default function PayPage() {
  return (
    <>
      {/* visitors speaking RU/VI are sent to /pay/ru/ or /pay/vn/ (skip: hash links) */}
      <PayGate />
      <PayShell
        badge="Оплата / Payment"
        title="Оплата и доставка RegKit"
        contactLabel="Вопросы по оплате:"
        homeHref="/"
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
        <PayVnSection />
        <PayEnSection />
      </PayShell>
    </>
  );
}
