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

/** Primary kit checkout per jurisdiction. */
export const CHECKOUT: Record<
  Jurisdiction,
  { url: string; price: string }
> = {
  eu: { url: "PENDING", price: "$149" }, // Paddle checkout (EU AI Act Kit Core) — while PENDING, mailto invoice (page: /pay/en/)
  vn: { url: "/pay/vn/", price: "₫1,9M" }, // VietQR BIDV (ИП) — dedicated VN payment page
  ru: { url: "/pay/ru/", price: "₽9 900" }, // СБП QR Сбер (ИП Копылов А.П.) — dedicated RU payment page
  // YooKassa: как только в личном кабинете ЮKassa появится «ссылка на оплату»
  // (yookassa.ru/...), вставьте её сюда вместо "/pay/ru/" — кнопка на экране
  // результата сама начнёт открывать быстрый чекаут (ссылки начинаются с http
  // и открываются в новой вкладке автоматически).
};

/** Tripwire: personal full report sold straight from the result screen. */
export const TRIPWIRE: Record<Jurisdiction, { url: string; price: string }> = {
  eu: { url: "PENDING", price: "$24" }, // mailto invoice while Paddle is pending
  vn: { url: "/pay/vn/", price: "₫390K" }, // VietQR BIDV — dedicated VN payment page
  ru: { url: "/pay/ru/", price: "₽1 990" }, // СБП QR Сбер — dedicated RU payment page
};

/** Manual-order mailto fallbacks (used while checkout URLs are "PENDING"). */
export const ORDER_MAILTO: Record<Jurisdiction, string> = {
  eu: "mailto:hello@regkits.com?subject=Order%3A%20EU%20AI%20Act%20Kit%20Core%20%28%24149%29",
  vn: "mailto:hello@regkits.com?subject=VN%20kit%20waitlist%20%28%E2%82%AB1%2C9M%29",
  ru: "mailto:hello@regkits.com?subject=%D0%97%D0%B0%D0%BA%D0%B0%D0%B7%3A%20%D0%BA%D0%B8%D1%82%20%C2%AB243-%D0%A4%D0%97%20%D0%A1%D1%82%D0%B0%D1%80%D1%82%C2%BB%20%289%20900%20%D1%80%D1%83%D0%B1.%29",
};

export const TRIPWIRE_MAILTO: Record<Jurisdiction, string> = {
  eu: "mailto:hello@regkits.com?subject=Personal%20report%20order%20%28%2424%29",
  vn: "mailto:hello@regkits.com?subject=B%C3%A1o%20c%C3%A1o%20c%C3%A1%20nh%C3%A2n%20%28390K%20%E2%82%AB%29",
  ru: "mailto:hello@regkits.com?subject=%D0%97%D0%B0%D0%BA%D0%B0%D0%B7%3A%20%D0%BF%D0%B5%D1%80%D1%81%D0%BE%D0%BD%D0%B0%D0%BB%D1%8C%D0%BD%D1%8B%D0%B9%20%D0%BE%D1%82%D1%87%D1%91%D1%82%20%281%20990%20%D1%80%D1%83%D0%B1.%29",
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
