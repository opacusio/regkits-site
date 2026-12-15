/**
 * Per-market payment copy for the five NEW kit markets (December 2026):
 * ko (Korea), ja (Japan), id (Indonesia), es (Mexico/LatAm), pt (Brazil).
 *
 * Payment rails are real as of December 2026:
 * - Paddle (merchant of record) supports KRW + Korean local methods
 *   (KakaoPay, Naver Pay, Payco, Samsung Pay, Korean cards), JPY, MXN and
 *   BRL incl. Pix. While the checkout URL is PENDING (see PADDLE_CHECKOUT in
 *   src/config.ts) the market page routes orders through e-mail/Telegram —
 *   the invoice flow, exactly like /pay/ru/ and /pay/vn/ did at launch.
 * - Indonesia: Paddle has no IDR, so checkout stays USD; QRIS via
 *   Midtrans/Xendit needs an Indonesian legal entity — phase-2 option.
 *
 * Each language file lives in ./markets/{lang}.ts (one file per language, no
 * merge conflicts); this module only defines the shape and re-exports.
 */
import type { Lang } from "@/types";
import { PAY_KO } from "./markets/ko";
import { PAY_JA } from "./markets/ja";
import { PAY_ID } from "./markets/id";
import { PAY_ES } from "./markets/es";
import { PAY_PT } from "./markets/pt";

/** One localized payment page for a NEW kit market. */
export interface PayMarketCopy {
  /** Page <title> (SEO). */
  title: string;
  /** Meta description (SEO). */
  description: string;
  /** Page badge. */
  badge: string;
  /** H1. */
  heading: string;
  /** Intro text before the FIRST10 promo chip (rendered bold). */
  introBefore: string;
  /** Intro text after the chip. */
  introAfter: string;
  /** Label before the contact links. */
  contactLabel: string;
  /** Market section heading. */
  marketHeading: string;
  /** Small chip in the section header (e.g. "KR · ₩"). */
  marketChip: string;
  /** Heading above the payment-methods list. */
  methodsHeading: string;
  /** Payment methods: name + one-line note. */
  methods: Array<{ name: string; note: string }>;
  /** Heading above the how-to steps. */
  stepsHeading: string;
  /** How-to steps (order → pay → receive). */
  steps: string[];
  /** Heading above the price list. */
  pricesHeading: string;
  /** Price rows: [name, price, description, href?, hrefLabel?]. */
  prices: Array<[string, string, string, string?, string?]>;
  /** One-line checkout-status note under the section. */
  note: string;
}

export const PAY_MARKETS: Record<"ko" | "ja" | "id" | "es" | "pt", PayMarketCopy> = {
  ko: PAY_KO,
  ja: PAY_JA,
  id: PAY_ID,
  es: PAY_ES,
  pt: PAY_PT,
};

/** Convenience type guard: the langs that have a market payment page. */
export type PayMarketLang = "ko" | "ja" | "id" | "es" | "pt";
export type { Lang };
