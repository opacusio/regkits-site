"use client";

import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { track } from "@/analytics";
import { JURISDICTION_SLUGS, jurisdictionHref } from "@/content/jurisdiction-urls";
import type { Dictionary, Jurisdiction, Lang } from "@/types";
import WhyRisks from "./WhyRisks";

interface StartScreenProps {
  t: Dictionary;
  lang: Lang;
  onStart: (jurisdiction: Jurisdiction) => void;
}

const JURISDICTIONS: Jurisdiction[] = [
  "eu",
  "us",
  "vn",
  "ru",
  "kr",
  "jp",
  "id",
  "br",
  "mx",
];

export default function StartScreen({ t, lang, onStart }: StartScreenProps) {
  return (
    <section id="app-start" className="mx-auto w-full max-w-6xl scroll-mt-16 px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-3xl text-center">
        <p className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800">
          {t.ui.hero.badge}
        </p>
        <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
          {t.ui.hero.title}
        </h1>
        <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
          {t.ui.hero.subtitle}
        </p>
        <p className="mt-4 inline-flex items-center gap-2 text-sm text-slate-500">
          <ShieldCheck className="h-4 w-4 shrink-0 text-navy-900" aria-hidden="true" />
          {t.ui.hero.trust}
        </p>
      </div>

      <div className="mt-10 grid gap-5 sm:mt-12 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
        {JURISDICTIONS.map((j) => {
          const card = t.ui.jurisdictionCards[j];
          return (
            <article
              key={j}
              className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="text-lg font-bold text-navy-900">{card.name}</h2>
                <span className="shrink-0 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  {t.ui.free}
                </span>
              </div>
              <p className="text-xs font-medium tracking-wide text-slate-500">{card.laws}</p>
              <p className="flex-1 text-sm leading-relaxed text-slate-600">{card.desc}</p>
              <div className="flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    track("start_check", { jurisdiction: j, lang });
                    onStart(j);
                  }}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                >
                  {card.start}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <Link
                  href={jurisdictionHref(JURISDICTION_SLUGS[j], lang)}
                  className="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-navy-300 hover:text-navy-900"
                >
                  {card.more}
                  <ArrowRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>

      {/* Dataiku-style landing block: why / risks / where it applies (localized). */}
      <WhyRisks lang={lang} />
    </section>
  );
}
