"use client";

import Link from "next/link";
import {
  AlertOctagon,
  ArrowRight,
  Banknote,
  FileCheck2,
  Gavel,
  Handshake,
  Newspaper,
  Percent,
  Send,
  Users,
} from "lucide-react";
import { TELEGRAM_CHANNEL } from "@/config";
import type { Lang } from "@/types";
import { WHY_RISKS } from "@/content/why-risks";

const WHY_ICONS = [Gavel, Percent, FileCheck2, Users] as const;
const RISK_ICONS = [Banknote, AlertOctagon, Handshake, Newspaper] as const;

/**
 * Dataiku-style "why this matters / risks / where it applies" landing block
 * rendered below the jurisdiction cards on the start screen. Content is
 * fully localized per language (src/content/why-risks*.ts).
 */
export default function WhyRisks({ lang }: { lang: Lang }) {
  const c = WHY_RISKS[lang];

  return (
    <div className="mx-auto mt-16 max-w-6xl sm:mt-20">
      {/* ---------------------------------------------------------------- Why */}
      <section aria-labelledby="why-title">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          {c.why.kicker}
        </p>
        <h2
          id="why-title"
          className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl"
        >
          {c.why.title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
          {c.why.lead}
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {c.why.items.map((item, i) => {
            const Icon = WHY_ICONS[i % WHY_ICONS.length];
            return (
              <article
                key={item.title}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900">
                  <Icon className="h-5 w-5 text-amber-400" aria-hidden="true" />
                </span>
                <h3 className="text-base font-bold text-navy-900">{item.title}</h3>
                <p className="text-sm leading-relaxed text-slate-600">{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* -------------------------------------------------------------- Risks */}
      <section aria-labelledby="risks-title" className="mt-16 rounded-3xl bg-slate-50 p-6 sm:mt-20 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          {c.risks.kicker}
        </p>
        <h2
          id="risks-title"
          className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl"
        >
          {c.risks.title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
          {c.risks.lead}
        </p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {c.risks.cards.map((card, i) => {
            const Icon = RISK_ICONS[i % RISK_ICONS.length];
            return (
              <article
                key={card.title}
                className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-amber-100">
                    <Icon className="h-5 w-5 text-amber-700" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-bold text-navy-900">{card.title}</h3>
                </div>
                <ul className="flex flex-col gap-2">
                  {card.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm leading-relaxed text-slate-600">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
        <p className="mt-8 max-w-3xl rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
          {c.risks.note}
        </p>
      </section>

      {/* ----------------------------------------------------------- Coverage */}
      <section aria-labelledby="coverage-title" className="mt-16 sm:mt-20">
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
          {c.coverage.kicker}
        </p>
        <h2
          id="coverage-title"
          className="mt-2 text-2xl font-extrabold tracking-tight text-navy-900 sm:text-3xl"
        >
          {c.coverage.title}
        </h2>
        <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">
          {c.coverage.lead}
        </p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-slate-200 shadow-sm" tabIndex={0} role="region" aria-label="Compliance table, scroll horizontally">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <caption className="sr-only">{c.coverage.title}</caption>
            <thead>
              <tr className="bg-navy-900 text-white">
                <th scope="col" className="px-4 py-3 font-semibold">
                  {c.coverage.cols.country}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {c.coverage.cols.law}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {c.coverage.cols.status}
                </th>
                <th scope="col" className="px-4 py-3 font-semibold">
                  {c.coverage.cols.fine}
                </th>
              </tr>
            </thead>
            <tbody>
              {c.coverage.rows.map((row) => (
                <tr key={row.country} className="border-t border-slate-200 align-top even:bg-slate-50">
                  <th scope="row" className="px-4 py-3 font-bold text-navy-900">
                    {row.country}
                  </th>
                  <td className="px-4 py-3 text-slate-700">{row.law}</td>
                  <td className="px-4 py-3 text-slate-600">{row.status}</td>
                  <td className="px-4 py-3 font-semibold text-amber-700">{row.fine}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-relaxed text-slate-500">{c.coverage.footnote}</p>
      </section>

      {/* ---------------------------------------------------------------- CTA */}
      <section className="mt-16 rounded-3xl bg-navy-900 p-8 text-center sm:mt-20 sm:p-12">
        <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {c.cta.title}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          {c.cta.text}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#app-start"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-navy-900 transition-colors hover:bg-amber-300 sm:w-auto"
          >
            {c.cta.button}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={TELEGRAM_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {c.cta.secondary}
          </a>
        </div>
        <p className="mt-6">
          <Link href="/pay/" className="text-xs text-slate-400 underline-offset-2 hover:underline">
            regkits.com/pay
          </Link>
        </p>
      </section>
    </div>
  );
}
