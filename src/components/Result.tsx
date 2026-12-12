"use client";

import {
  BadgePercent,
  Info,
  ListChecks,
  Mail,
  Printer,
  RotateCcw,
  Send,
  TriangleAlert,
} from "lucide-react";
import {
  CHECKOUT,
  CONTACT_MAILTO,
  ORDER_MAILTO,
  SITE_NAME,
  TELEGRAM_CHANNEL,
  TRIPWIRE,
  TRIPWIRE_MAILTO,
} from "@/config";
import { track } from "@/analytics";
import { interpolate, LOCALES } from "@/i18n";
import EmailCapture from "./EmailCapture";
import type { Dictionary, Jurisdiction, Lang, QuizOutcome, VerdictKey } from "@/types";

interface ResultProps {
  t: Dictionary;
  lang: Lang;
  jurisdiction: Jurisdiction;
  outcome: QuizOutcome;
  onRestart: () => void;
}

const METER_ORDER: VerdictKey[] = ["minimal", "limited", "high"];

const VERDICT_STYLES: Record<VerdictKey, { card: string; meter: string }> = {
  high: { card: "border-rose-300 bg-rose-50", meter: "bg-rose-500" },
  limited: { card: "border-amber-300 bg-amber-50", meter: "bg-amber-500" },
  minimal: { card: "border-emerald-300 bg-emerald-50", meter: "bg-emerald-500" },
};

export default function Result({
  t,
  lang,
  jurisdiction,
  outcome,
  onRestart,
}: ResultProps) {
  const result = t.results[jurisdiction];
  const verdict = result.verdicts[outcome.verdict];
  const styles = VERDICT_STYLES[outcome.verdict];
  const checkout = CHECKOUT[jurisdiction];
  const checkoutHref = checkout.url === "PENDING" ? ORDER_MAILTO[jurisdiction] : checkout.url;
  const checkoutIsHttp = checkoutHref.startsWith("http");
  const trip = TRIPWIRE[jurisdiction];
  const tripwireHref = trip.url === "PENDING" ? TRIPWIRE_MAILTO[jurisdiction] : trip.url;
  const tripwireIsHttp = tripwireHref.startsWith("http");
  const printedOn = new Date().toLocaleDateString(LOCALES[lang], {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
      <p className="print-only mb-4 text-xs text-slate-500">
        {SITE_NAME} — {t.ui.jurisdictionCards[jurisdiction].laws} — {printedOn}
      </p>
      <h1 className="text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl">
        {t.ui.result.title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">{result.intro}</p>

      {/* Verdict */}
      <div
        className={`avoid-break mt-6 rounded-2xl border p-6 sm:p-8 ${styles.card}`}
        role="status"
      >
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {t.ui.result.riskLevelLabel}
        </p>
        <div className="mt-3 flex gap-2">
          {METER_ORDER.map((level) => (
            <div key={level} className="flex-1">
              <div
                className={`h-2.5 rounded-full ${
                  level === outcome.verdict ? styles.meter : "bg-white/80"
                }`}
              />
              <p
                className={`mt-1.5 text-[11px] font-medium sm:text-xs ${
                  level === outcome.verdict ? "text-slate-800" : "text-slate-400"
                }`}
              >
                {t.ui.result.meter[level]}
              </p>
            </div>
          ))}
        </div>
        <h2 className="mt-4 text-xl font-extrabold text-navy-900 sm:text-2xl">{verdict.label}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
          {verdict.detail}
        </p>
      </div>

      {/* Obligations */}
      <div className="mt-8">
        <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
          <ListChecks className="h-5 w-5 text-navy-900" aria-hidden="true" />
          {t.ui.result.obligationsTitle}
        </h2>
        <ul className="mt-4 space-y-3">
          {outcome.obligations.map((o) => {
            const text = result.obligations[o.key];
            return (
              <li
                key={o.key}
                className="avoid-break rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15px] font-semibold text-navy-900">{text.title}</h3>
                  <div className="flex items-center gap-2">
                    {o.priority && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                        {t.ui.result.priorityBadge}
                      </span>
                    )}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        o.chip === "now"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {o.chip === "now"
                        ? t.ui.result.chipNow
                        : `${t.ui.result.chipFrom} ${o.chipDate ?? ""}`.trim()}
                    </span>
                  </div>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{text.desc}</p>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Fines warning */}
      <div
        className="avoid-break mt-8 flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5"
        role="alert"
      >
        <TriangleAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
        <div>
          <h2 className="text-base font-bold text-amber-900">{result.fines.title}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-amber-900/90">{result.fines.text}</p>
        </div>
      </div>

      {/* Next steps */}
      <div className="mt-8">
        <h2 className="text-lg font-bold text-navy-900">{t.ui.result.stepsTitle}</h2>
        <ol className="mt-4 space-y-3">
          {result.steps.map((step, i) => (
            <li key={i} className="avoid-break flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">{step}</p>
            </li>
          ))}
        </ol>
      </div>

      {/* Tripwire: paid personal report */}
      <div className="avoid-break mt-8 rounded-2xl border border-navy-900/20 bg-gradient-to-br from-amber-50 to-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-2.5 py-0.5 text-xs font-semibold text-white">
            <BadgePercent className="h-3.5 w-3.5" aria-hidden="true" />
            {t.ui.result.tripwire.badge}
          </span>
        </div>
        <h2 className="mt-3 text-lg font-bold text-navy-900">{t.ui.result.tripwire.title}</h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {t.ui.result.tripwire.text}
        </p>
        <a
          href={tripwireHref}
          target={tripwireIsHttp ? "_blank" : undefined}
          rel={tripwireIsHttp ? "noopener noreferrer" : undefined}
          onClick={() => track("tripwire_click", { jurisdiction, lang, verdict: outcome.verdict })}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-amber-400 sm:w-auto"
        >
          {interpolate(t.ui.result.tripwire.btn, { price: trip.price })}
        </a>
      </div>

      {/* Note */}
      <div className="avoid-break mt-8 flex gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-slate-500" aria-hidden="true" />
        <div>
          <h2 className="text-base font-semibold text-slate-800">{result.note.title}</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{result.note.text}</p>
        </div>
      </div>

      {/* Opt-in email capture */}
      <EmailCapture
        t={t.ui.result.email}
        lang={lang}
        jurisdiction={jurisdiction}
        verdict={outcome.verdict}
      />

      {/* CTAs */}
      <div className="print-hide mt-8 rounded-2xl bg-navy-900 p-6 text-center sm:p-8">
        <h2 className="text-lg font-bold text-white">{t.ui.result.ctaTitle}</h2>
        <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href={checkoutHref}
            target={checkoutIsHttp ? "_blank" : undefined}
            rel={checkoutIsHttp ? "noopener noreferrer" : undefined}
            onClick={() => track("checkout_click", { jurisdiction, lang, verdict: outcome.verdict })}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            {interpolate(t.ui.result.ctaPrimary, { price: checkout.price })}
          </a>
          <a
            href={CONTACT_MAILTO}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {t.ui.result.ctaSecondary}
          </a>
        </div>
        <div className="mt-5 border-t border-white/15 pt-4">
          <a
            href={TELEGRAM_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => track("telegram_click", { placement: "result", lang })}
            className="inline-flex items-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {t.ui.result.telegram}
            <span className="font-semibold underline decoration-white/40 underline-offset-4">
              {t.ui.telegramLabel}
            </span>
          </a>
        </div>
      </div>

      {/* Secondary actions */}
      <div className="print-hide mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={onRestart}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          {t.ui.result.restart}
        </button>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          {t.ui.result.print}
        </button>
      </div>
    </section>
  );
}
