import Link from "next/link";
import { Info, Mail, QrCode, Send, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { CONTACT_MAILTO, TELEGRAM_CHANNEL } from "@/config";
import { PAY_GLOBAL, type PayGlobalCopy } from "@/components/pay/globalContent";
import { PAY_MARKETS } from "@/components/pay/marketContent";
import type { Lang } from "@/types";

export const MAIL = "hello@regkits.com";

/* Requisites decoded from the ИП's payment QR (ST00011, Sberbank). */
const RU_REQUISITES: Array<[string, string]> = [
  ["Получатель", "ИП Копылов Андрей Петрович"],
  ["ИНН", "870700356425"],
  ["Расчётный счёт", "40802810152740030955"],
  ["Банк", "ЮГО-ЗАПАДНЫЙ БАНК ПАО СБЕРБАНК"],
  ["БИК", "046015602"],
  ["Корр. счёт", "30101810600000000602"],
];

const VN_REQUISITES: Array<[string, string]> = [
  ["Người thụ hưởng / Beneficiary", "KOPYLOV ANDREI"],
  ["Số tài khoản / Account", "8893940111"],
  ["Ngân hàng / Bank", "BIDV — Bank for Investment and Development of Vietnam"],
  ["Loại chuyển khoản", "Chuyển khoản nhanh 24/7 (QRIBFTTA)"],
];

const RU_PRICES: Array<[string, string, string, string?, string?]> = [
  ["Кит «243-ФЗ Старт»", "9 900 ₽", "маркировка ИИ-контента, реестр ИИ-систем, политика — PDF/Word/Excel", "https://regkit.gumroad.com/l/243-fz-kit", "→ мгновенно на Gumroad (99 USD, карта)"],
  ["Кит «152-ФЗ Сайт»", "4 900 ₽", "политика ПД для сайта, формы согласий, уведомление РКН и чек-лист страницы", "https://regkit.gumroad.com/l/152-fz-website-kit", "→ мгновенно на Gumroad (49 USD, карта)"],
  ["Персональный отчёт по вашей проверке", "1 990 ₽", "карта обязанностей + календарь дедлайнов по вашим ответам из чекера"],
  ["EU AI Act Kit Core (EN)", "$149", "транспарентность ст. 50 + обучение ст. 4; счёт в рублях по запросу", "https://regkit.gumroad.com/l/eu-ai-act-compliance-kit", "→ купить на Gumroad (149 USD)"],
];

const VN_PRICES: Array<[string, string, string, string?, string?]> = [
  ["Bộ kit Việt Nam (Luật AI 134/2025/QH15 + PDPL)", "1.900.000 ₫", "checklist, đăng ký hệ thống AI, thông báo minh bạch, gói đồng ý PDPL — VI + EN. VietQR như hướng dẫn trên; khối lượng file gửi qua email trong 1 ngày làm việc", "https://regkit.gumroad.com/l/vietnam-ai-law-kit", "→ mua nhanh trên Gumroad (76 USD, nhận file ngay)"],
  ["Báo cáo cá nhân theo kết quả kiểm tra", "390.000 ₫", "bản đồ nghĩa vụ + lịch deadline theo câu trả lời của bạn"],
  ["EU AI Act Kit Core (EN)", "149 USD", "số tiền VND tương ứng sẽ được xác nhận trong hóa đơn email"],
];

const RU_STEPS = [
  "Отсканируйте QR камерой телефона или через приложение банка (СБП «Плати QR» / перевод по реквизитам).",
  "Введите сумму по прайсу ниже. В назначении платежа укажите название продукта — например «243-ФЗ Старт».",
  `Напишите на ${MAIL} или в Telegram @regkits: какой продукт оплачен, на какой e-mail прислать файлы. Приложите скриншот платежа.`,
  "Комплект (PDF/Word/Excel + лицензия) придёт на вашу почту в течение одного рабочего дня.",
];

const YOOKASSA_NOTE =
  "Оплата картой и по короткой ссылке ЮKassa подключается — реквизиты и СБП выше работают уже сейчас, карта (Paddle) появится в английской версии.";

const USD_NOTE =
  "Оплата в долларах (Gumroad): ссылки «мгновенно на Gumroad» в прайсе открывают карточку с оплатой картой — файлы приходят на e-mail сразу после оплаты. Для рублёвых платежей внутри РФ остаются СБП и реквизиты выше.";

const VN_STEPS = [
  "Quét mã QR bằng ứng dụng ngân hàng và chuyển số tiền theo bảng giá bên dưới.",
  "Nội dung chuyển khoản: tên sản phẩm — ví dụ “EU AI Act Kit” hoặc “Báo cáo cá nhân”.",
  `Gửi email tới ${MAIL} hoặc nhắn Telegram @regkits: sản phẩm đã thanh toán và email nhận file, kèm ảnh chụp chuyển khoản.`,
  "Bộ kit (PDF/Word/Excel + giấy phép) sẽ được gửi qua email trong vòng một ngày làm việc.",
];

function RequisitesTable({ rows }: { rows: Array<[string, string]> }) {
  return (
    <dl className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-sm">
      {rows.map(([k, v]) => (
        <div key={k} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 px-4 py-2.5">
          <dt className="font-medium text-slate-500">{k}</dt>
          <dd className="font-semibold text-navy-900">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

function PriceTable({ rows }: { rows: Array<[string, string, string, string?, string?]> }) {
  return (
    <ul className="mt-4 space-y-2 text-sm">
      {rows.map(([name, price, desc, href, hrefLabel]) => (
        <li key={name} className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4">
            <span className="font-semibold text-navy-900">{name}</span>
            <span className="font-bold text-amber-700">{price}</span>
          </div>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            {desc}
            {href && (
              <>
                {" "}
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="font-semibold text-navy-900 underline decoration-slate-300 underline-offset-2"
                >
                  {hrefLabel || "→ danh sách chờ"}
                </a>
              </>
            )}
          </p>
        </li>
      ))}
    </ul>
  );
}

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="mt-4 space-y-2.5">
      {items.map((s, i) => (
        <li key={i} className="flex items-start gap-3 text-sm leading-relaxed text-slate-700">
          <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
            {i + 1}
          </span>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}

/** Shared page chrome for every payment page (combined + per-locale). */
export function PayShell({
  badge,
  title,
  intro,
  contactLabel,
  homeHref,
  children,
}: {
  badge: string;
  title: string;
  intro: ReactNode;
  contactLabel: string;
  homeHref: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800">
        <QrCode className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
        {badge}
      </p>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600">{intro}</p>
      <p className="mt-3 inline-flex items-center gap-2 text-sm text-slate-500">
        <ShieldCheck className="h-4 w-4 text-navy-900" aria-hidden="true" />
        {contactLabel}{" "}
        <a
          href={TELEGRAM_CHANNEL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-navy-900 underline decoration-slate-300 underline-offset-4 hover:text-navy-700"
        >
          Telegram @regkits
        </a>{" "}
        ·{" "}
        <a href={CONTACT_MAILTO} className="font-semibold text-navy-900 underline decoration-slate-300 underline-offset-4 hover:text-navy-700">
          {MAIL}
        </a>
      </p>
      {children}
      <PayDisclaimer homeHref={homeHref} />
    </div>
  );
}

function PayDisclaimer({ homeHref = "/" }: { homeHref?: string }) {
  const legal = [
    ["Terms", "/legal/terms/"],
    ["Privacy", "/legal/privacy/"],
    ["Refund", "/legal/refund/"],
    ["Оферта", "/legal/ru/terms/"],
    ["Политика ПДн", "/legal/ru/privacy/"],
    ["Возврат", "/legal/ru/refund/"],
    ["Điều khoản", "/legal/vi/terms/"],
    ["Quyền riêng tư", "/legal/vi/privacy/"],
    ["Hoàn tiền", "/legal/vi/refund/"],
  ] as const;
  return (
    <div className="mt-8 space-y-3">
      <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
        <span className="font-semibold text-slate-600">Legal:</span>
        {legal.map(([label, href], i) => (
          <span key={href}>
            {i > 0 && <span className="mr-2 text-slate-300">·</span>}
            <a href={href} className="font-semibold text-navy-900 underline decoration-slate-300 underline-offset-2">
              {label}
            </a>
          </span>
        ))}
      </p>
      <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-500">
        <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>
          Материалы RegKit являются информационными и не являются юридической консультацией.
          Лицензия: использование в рамках одной компании. · RegKit materials are informational
          and do not constitute legal advice.{" "}
          <Link href={homeHref} className="font-semibold text-navy-900 underline decoration-slate-300 underline-offset-4">
            ← AI Compliance Checker
          </Link>
        </span>
      </p>
    </div>
  );
}

/** Россия — СБП / перевод по реквизитам ИП. */
export function PayRuSection() {
  return (
    <section id="ru" className="mt-10 scroll-mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-navy-900 sm:text-2xl">Россия — СБП / перевод по реквизитам</h2>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          РФ · ₽
        </span>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,280px)_1fr]">
        <figure className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/ru-sbp-qr.png"
            alt="QR для оплаты по реквизитам ИП Копылов А.П. (СБП, Сбербанк)"
            className="mx-auto h-auto w-full max-w-[260px]"
            width={300}
            height={300}
          />
          <figcaption className="mt-2 text-xs leading-relaxed text-slate-500">
            Наведите камеру телефона — банк откроет перевод получателю
          </figcaption>
        </figure>
        <div>
          <RequisitesTable rows={RU_REQUISITES} />
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            QR содержит реквизиты ИП; сумму вы вводите сами по прайсу. Назначение платежа —
            название продукта.
          </p>
        </div>
      </div>
      <h3 className="mt-6 text-base font-bold text-navy-900">Как получить комплект</h3>
      <Steps items={RU_STEPS} />
      <p className="mt-4 text-xs leading-relaxed text-slate-500">{YOOKASSA_NOTE}</p>
      <h3 className="mt-6 text-base font-bold text-navy-900">Прайс</h3>
      <PriceTable rows={RU_PRICES} />
      <p className="mt-4 text-xs leading-relaxed text-slate-500">{USD_NOTE}</p>
    </section>
  );
}

/** Việt Nam — VietQR BIDV. */
export function PayVnSection() {
  return (
    <section id="vn" className="mt-10 scroll-mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-navy-900 sm:text-2xl">
          Việt Nam — VietQR (BIDV) · Thanh toán chuyển khoản
        </h2>
        <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-semibold text-sky-800">
          VN · ₫
        </span>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,280px)_1fr]">
        <figure className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/img/vn-vietqr.png"
            alt="VietQR BIDV — KOPYLOV ANDREI, tài khoản 8893940111"
            className="mx-auto h-auto w-full max-w-[260px]"
            width={941}
            height={1093}
          />
          <figcaption className="mt-2 text-xs leading-relaxed text-slate-500">
            Quét bằng app ngân hàng bất kỳ — chuyển khoản nhanh 24/7
          </figcaption>
        </figure>
        <div>
          <RequisitesTable rows={VN_REQUISITES} />
        </div>
      </div>
      <h3 className="mt-6 text-base font-bold text-navy-900">Các bước nhận bộ kit</h3>
      <Steps items={VN_STEPS} />
      <h3 className="mt-6 text-base font-bold text-navy-900">Bảng giá</h3>
      <PriceTable rows={VN_PRICES} />
    </section>
  );
}

/** International — invoice / card checkout (EN). */
export function PayEnSection() {
  return <PayGlobalSection lang="en" />;
}

/** Localized global payment section (invoice flow) — ko/ja/id/es/pt/en. */
export function PayGlobalSection({ lang }: { lang: Lang }) {
  const c: PayGlobalCopy = PAY_GLOBAL[lang as keyof typeof PAY_GLOBAL];
  const orderHref =
    "mailto:hello@regkits.com?subject=Order%3A%20EU%20AI%20Act%20Kit%20Core%20%28%24149%29";
  return (
    <section id={lang} className="mt-10 scroll-mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-xl font-bold text-navy-900 sm:text-2xl">{c.sectionHeading}</h2>
      <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">{c.sectionBody}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <a
          href={orderHref}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          {c.orderButton}
        </a>
        <a
          href={TELEGRAM_CHANNEL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          {c.telegramButton}
        </a>
      </div>
      <h3 className="mt-6 text-base font-bold text-navy-900">{c.pricesHeading}</h3>
      <PriceTable rows={c.prices} />
      <p className="mt-4 text-xs leading-relaxed text-slate-500">{c.note}</p>
    </section>
  );
}

/**
 * Per-market payment section for the five NEW kit markets (ko/ja/id/es/pt):
 * payment methods, how-to steps and prices. Copy comes from
 * marketContent.ts (per-language files), rails from Paddle (merchant of
 * record) while the direct checkout URL is PENDING.
 */
export function PayMarketSection({ lang }: { lang: "ko" | "ja" | "id" | "es" | "pt" }) {
  const c = PAY_MARKETS[lang];
  return (
    <section id={lang} className="mt-10 scroll-mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-bold text-navy-900 sm:text-2xl">{c.marketHeading}</h2>
        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-800">
          {c.marketChip}
        </span>
      </div>
      <h3 className="mt-6 text-base font-bold text-navy-900">{c.methodsHeading}</h3>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {c.methods.map((m) => (
          <li key={m.name} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-sm font-semibold text-navy-900">{m.name}</p>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">{m.note}</p>
          </li>
        ))}
      </ul>
      <h3 className="mt-6 text-base font-bold text-navy-900">{c.stepsHeading}</h3>
      <Steps items={c.steps} />
      <h3 className="mt-6 text-base font-bold text-navy-900">{c.pricesHeading}</h3>
      <PriceTable rows={c.prices} />
      <p className="mt-4 text-xs leading-relaxed text-slate-500">{c.note}</p>
    </section>
  );
}

/** Small cross-links between the per-locale payment pages. */
export function PayCrossLinks({ current }: { current: string }) {
  const links: Array<[string, string, boolean]> = [
    ["Россия (СБП)", "/pay/ru/", current === "ru"],
    ["Việt Nam (VietQR)", "/pay/vn/", current === "vn"],
    ["English", "/pay/en/", current === "en"],
    ["한국어 (₩)", "/pay/ko/", current === "ko"],
    ["日本語 (¥)", "/pay/ja/", current === "ja"],
    ["Bahasa Indonesia", "/pay/id/", current === "id"],
    ["Español (MX$)", "/pay/es/", current === "es"],
    ["Português (R$)", "/pay/pt/", current === "pt"],
    ["Все способы", "/pay/", current === "all"],
  ];
  return (
    <p className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
      {links.map(([label, href, active], i) => (
        <span key={href}>
          {i > 0 && <span className="mr-2 text-slate-300">·</span>}
          {active ? (
            <span className="font-semibold text-navy-900">{label}</span>
          ) : (
            <a href={href} className="font-semibold text-navy-900 underline decoration-slate-300 underline-offset-2">
              {label}
            </a>
          )}
        </span>
      ))}
    </p>
  );
}
