import type { Metadata } from "next";
import {
  PayShell,
  PayRuSection,
  PayVnSection,
  PayEnSection,
} from "@/components/pay/Sections";
import PayGate from "@/components/pay/PayGate";
import { HREFLANG_PAY } from "@/config";

export const metadata: Metadata = {
  title: "Оплата и доставка — RegKit | Payment · Thanh toán",
  description:
    "Оплата китов RegKit: СБП/перевод по реквизитам для клиентов из России (ИП Копылов А.П., Сбер) и VietQR BIDV для Вьетнама. Файлы приходят на e-mail в течение одного рабочего дня.",
  alternates: {
    canonical: "/pay",
    languages: HREFLANG_PAY,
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
        {/* quick nav: jump straight to your payment method */}
        <nav aria-label="Способы оплаты" className="grid gap-3 sm:grid-cols-3">
          <a
            href="#ru"
            className="rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-navy-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            Россия — СБП / счёт ИП
            <span className="mt-1 block text-xs font-normal text-slate-500">Сбер, ₽ · /pay/ru/</span>
          </a>
          <a
            href="#vn"
            className="rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-navy-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            Việt Nam — VietQR BIDV
            <span className="mt-1 block text-xs font-normal text-slate-500">8893940111 · /pay/vn/</span>
          </a>
          <a
            href="#en"
            className="rounded-2xl border border-slate-200 bg-white p-4 text-sm font-semibold text-navy-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            Global — Invoice / Paddle
            <span className="mt-1 block text-xs font-normal text-slate-500">USD · /pay/en/</span>
          </a>
        </nav>
        <PayRuSection />
        <PayVnSection />
        <PayEnSection />
      </PayShell>
    </>
  );
}
