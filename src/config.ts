/**
 * Global site configuration.
 *
 * CHECKOUT is the single source of truth for every payment button on the site
 * (result screen CTAs, tripwire offer). While a value is "PENDING", buttons fall
 * back to a pre-filled order mailto: (manual invoicing) — so the funnel works
 * from day one. Paste the real URLs (Paddle / СБП-ссылка / VietQR page) and the
 * buttons switch to instant checkout — no other code changes required.
 */
import type { Jurisdiction } from "@/types";

export const SITE_NAME = "AI Compliance Checker";

export const SITE_URL = "https://regkits.com";

/**
 * hreflang cluster for the checker home pages. Every locale route (/,
 * /ru/, /vi/, /ko/, /ja/, /id/, /es/, /pt/) repeats this exact set so
 * search engines can bind the language versions together.
 */
export const HREFLANG_HOME = {
  en: "/",
  ru: "/ru",
  vi: "/vi",
  ko: "/ko",
  ja: "/ja",
  id: "/id",
  es: "/es",
  pt: "/pt",
  "x-default": "/",
} as const;

/** hreflang cluster for the payment pages (per-locale payment routes). */
export const HREFLANG_PAY = {
  en: "/pay/en/",
  ru: "/pay/ru/",
  vi: "/pay/vn/",
  ko: "/pay/ko/",
  ja: "/pay/ja/",
  id: "/pay/id/",
  es: "/pay/es/",
  pt: "/pay/pt/",
  "x-default": "/pay/",
} as const;

/** Free forwarding via Cloudflare Email Routing (hello@regkits.com). */
export const CONTACT_MAILTO = "mailto:hello@regkits.com";

/**
 * Telegram. The channel @regkits (https://t.me/regkits) doubles as the support
 * contact — there is currently one channel for both the digest and support.
 */
export const TELEGRAM_CHANNEL = "https://t.me/regkits";
export const TELEGRAM_SUPPORT = "https://t.me/regkits";

/**
 * Primary kit checkout per jurisdiction.
 *
 * Payment strategy, hybrid (December 2026 → Q1 2027):
 * - Paddle (merchant of record) is the primary rail for the card markets: KRW
 *   (incl. KakaoPay / Naver Pay / Payco / Samsung Pay), JPY, MXN, BRL (incl.
 *   Pix), USD/EUR. Seller onboarding from Vietnam is supported ("works with
 *   businesses anywhere in the world" outside its blocked-country list);
 *   payouts go via Payoneer to BIDV. While the Paddle checkout URL is
 *   "PENDING" the dedicated pay page (mailto order) is used, exactly like the
 *   RU/VN pages. Product catalog, prices and integration steps: see the
 *   launch document in download/ («Запуск платежей: Payoneer + Paddle + Gumroad»).
 * - Gumroad storefront runs in parallel (Discover + affiliates + license
 *   keys); Gumroad pays out directly in VND to BIDV (bank payout table has a
 *   "Vietnam — VND" row). Insert Gumroad product links into CHECKOUT/TRIPWIRE
 *   the same way if a market should point there first.
 * - Indonesia: Paddle has no IDR currency, so checkout stays USD; the pay page
 *   shows the rupiah equivalent. Local QRIS (Midtrans/Xendit) needs an Indonesian
 *   legal entity (PT) — a phase-2 option, noted on /pay/id/.
 * - RU: СБП QR works now; a YooKassa payment link from the dashboard (invoice
 *   feature) is the next step — paste it into CHECKOUT.ru.
 * - VN: VietQR BIDV (personal account) works now; after the TRC arrives (late
 *   Feb 2027) an optional VN-entity phase adds corporate BIDV + MoMo/ZaloPay/
 *   VNPayQR rails.
 */
export const CHECKOUT: Record<
  Jurisdiction,
  { url: string; price: string }
> = {
  // Gumroad (мгновенный чекаут, MoR) — запущено 14.12.2026; после одобрения
  // Paddle заменить на Paddle-checkout (см. download/gumroad-archives/GUMROAD-LINKS.md).
  eu: { url: "https://regkit.gumroad.com/l/eu-ai-act-compliance-kit", price: "$149" }, // EU AI Act Kit Core — Gumroad (кнопки открывают в новой вкладке)
  us: { url: "https://regkit.gumroad.com/l/us-state-ai-laws-kit", price: "$79" }, // US State AI Kit — Gumroad → Paddle USD позже
  vn: { url: "/pay/vn/", price: "₫1,9M" }, // VietQR BIDV (ИП) — dedicated VN payment page
  ru: { url: "/pay/ru/", price: "₽9 900" }, // СБП QR Сбер (ИП Копылов А.П.) — dedicated RU payment page
  kr: { url: "/pay/ko/", price: "₩199,000" }, // Paddle (KRW + KakaoPay/Naver Pay/Payco) — page: /pay/ko/ while PENDING
  jp: { url: "/pay/ja/", price: "¥23,000" }, // Paddle (JPY, cards incl. JCB + PayPal) — page: /pay/ja/ while PENDING
  id: { url: "/pay/id/", price: "$99" }, // /pay/id/ has instant Gumroad card link (indonesia-pdp-kit); Paddle USD later — page: /pay/id/ while PENDING
  br: { url: "/pay/pt/", price: "R$549" }, // Paddle (BRL + Pix) — page: /pay/pt/ while PENDING
  mx: { url: "/pay/es/", price: "MX$2,490" }, // Paddle (MXN + PayPal) — page: /pay/es/ while PENDING
  // YooKassa: как только в личном кабинете ЮKassa появится «ссылка на оплату»
  // (yookassa.ru/...), вставьте её сюда вместо "/pay/ru/" — кнопка на экране
  // результата сама начнёт открывать быстрый чекаут (ссылки начинаются с http
  // и открываются в новой вкладке автоматически).
};

/** Tripwire: personal full report sold straight from the result screen. */
export const TRIPWIRE: Record<Jurisdiction, { url: string; price: string }> = {
  eu: { url: "https://regkit.gumroad.com/l/eu-ai-act-personal-report", price: "$24" }, // Gumroad — персональный отчёт (анкета EN/RU после оплаты)
  us: { url: "https://regkit.gumroad.com/l/us-state-ai-personal-report", price: "$24" }, // Gumroad — US-версия отчёта (анкета EN, доставка 3 раб. дня)
  vn: { url: "/pay/vn/", price: "₫390K" }, // VietQR BIDV — dedicated VN payment page
  ru: { url: "/pay/ru/", price: "₽1 990" }, // СБП QR Сбер — dedicated RU payment page
  kr: { url: "/pay/ko/", price: "₩29,000" }, // Paddle KRW — page: /pay/ko/ while PENDING
  jp: { url: "/pay/ja/", price: "¥3,200" }, // Paddle JPY — page: /pay/ja/ while PENDING
  id: { url: "/pay/id/", price: "$19" }, // Paddle USD — page: /pay/id/ while PENDING
  br: { url: "/pay/pt/", price: "R$97" }, // Paddle BRL/Pix — page: /pay/pt/ while PENDING
  mx: { url: "/pay/es/", price: "MX$390" }, // Paddle MXN — page: /pay/es/ while PENDING
};

/**
 * Paddle checkout product map — paste the real checkout URLs here when the
 * Paddle catalog is approved. Key = jurisdiction, value = checkout URL.
 * While "PENDING" the per-market pay page (mailto order) is the funnel exit.
 */
export const PADDLE_CHECKOUT: Record<Jurisdiction, string> = {
  eu: "PENDING",
  us: "PENDING", // USD $79 — cards + PayPal (US State AI Kit)
  vn: "PENDING",
  ru: "PENDING",
  kr: "PENDING", // KRW ₩199,000 — local methods: KakaoPay, Naver Pay, Payco, Samsung Pay, Korean cards
  jp: "PENDING", // JPY ¥23,000 — cards incl. JCB + PayPal
  id: "PENDING", // USD $99 — cards + PayPal (no IDR at Paddle)
  br: "PENDING", // BRL R$549 — Pix + cards
  mx: "PENDING", // MXN MX$2,490 — cards + PayPal
};

/** Manual-order mailto fallbacks (used while checkout URLs are "PENDING"). */
export const ORDER_MAILTO: Record<Jurisdiction, string> = {
  eu: "mailto:hello@regkits.com?subject=Order%3A%20EU%20AI%20Act%20Kit%20Core%20%28%24149%29",
  us: "mailto:hello@regkits.com?subject=Order%3A%20US%20State%20AI%20Kit%20%28%2479%29",
  vn: "mailto:hello@regkits.com?subject=VN%20kit%20waitlist%20%28%E2%82%AB1%2C9M%29",
  ru: "mailto:hello@regkits.com?subject=%D0%97%D0%B0%D0%BA%D0%B0%D0%B7%3A%20%D0%BA%D0%B8%D1%82%20%C2%AB243-%D0%A4%D0%97%20%D0%A1%D1%82%D0%B0%D1%80%D1%82%C2%BB%20%289%20900%20%D1%80%D1%83%D0%B1.%29",
  kr: "mailto:hello@regkits.com?subject=Order%3A%20Korea%20AI%20Kit%20Core%20%28%EC%9B%A9199%2C000%29",
  jp: "mailto:hello@regkits.com?subject=%E6%B3%A8%E6%96%87%3A%20Japan%20AI%20Kit%20Core%20%28%C2%A523%2C000%29",
  id: "mailto:hello@regkits.com?subject=Order%3A%20Indonesia%20PDP%20Kit%20%28%2499%29",
  br: "mailto:hello@regkits.com?subject=Pedido%3A%20Brazil%20LGPD%2BAI%20Kit%20%28R%24549%29",
  mx: "mailto:hello@regkits.com?subject=Pedido%3A%20Mexico%20Data%2BAI%20Kit%20%28MX%242%2C490%29",
};

export const TRIPWIRE_MAILTO: Record<Jurisdiction, string> = {
  eu: "mailto:hello@regkits.com?subject=Personal%20report%20order%20%28%2424%29",
  us: "mailto:hello@regkits.com?subject=Personal%20report%20order%20%28%2424%29",
  vn: "mailto:hello@regkits.com?subject=B%C3%A1o%20c%C3%A1o%20c%C3%A1%20nh%C3%A2n%20%28390K%20%E2%82%AB%29",
  ru: "mailto:hello@regkits.com?subject=%D0%97%D0%B0%D0%BA%D0%B0%D0%B7%3A%20%D0%BF%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%BE%D1%82%D1%87%D1%91%D1%82%20%281%20990%20%D1%80%D1%83%D0%B1.%29",
  kr: "mailto:hello@regkits.com?subject=%EA%B0%9C%EC%9D%B8%20%EB%B3%B4%EA%B3%A0%EC%84%9C%20%EC%A3%BC%EB%AC%B8%20%28%E2%82%A929%2C000%29",
  jp: "mailto:hello@regkits.com?subject=%E5%80%8B%E5%88%A5%E3%83%AC%E3%83%9D%E3%83%BC%E3%83%88%E6%B3%A8%E6%96%87%20%28%C2%A53%2C200%29",
  id: "mailto:hello@regkits.com?subject=Personal%20report%20order%20%28%2419%29",
  br: "mailto:hello@regkits.com?subject=Pedido%3A%20relat%C3%B3rio%20pessoal%20%28R%2497%29",
  mx: "mailto:hello@regkits.com?subject=Pedido%3A%20reporte%20personal%20%28MX%24390%29",
};

/**
 * E-mail capture endpoint (free static-site forms — formsubmit.co AJAX API).
 * The first submission triggers an activation email to hello@regkits.com —
 * click it once. Later this can be swapped for a MailerLite endpoint.
 * While "PENDING", capture blocks render a mailto fallback instead.
 */
export const FORM_ENDPOINT: string = "https://formsubmit.co/ajax/hello@regkits.com";

/** Analytics IDs. While "PENDING", no tracking scripts are rendered at all. */
export const ANALYTICS = {
  plausibleDomain: "PENDING", // e.g. "regkits.com"
  ga4: "PENDING", // e.g. "G-XXXXXXXXXX"
  yandexMetrica: "PENDING", // e.g. "12345678"
} as const;

/** Search-console verification meta content values. "PENDING" = not rendered. */
export const SITE_VERIFICATION = {
  google: "PENDING",
  yandex: "PENDING",
  bing: "PENDING",
} as const;

/** Promo for the first 10 buyers (announce in the Telegram channel + landing). */
export const PROMO_FIRST10 = "FIRST10"; // −20% on any kit
