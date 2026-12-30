"use client";

import Link from "next/link";
import { LANGS, LANG_LABELS, LANG_SHORT } from "@/i18n";
import type { Lang } from "@/types";

/**
 * Separate locale URLs (static-export friendly): each language is its own
 * prerendered route with its own canonical + hreflang cluster.
 */
const LANG_HREF: Record<Lang, string> = {
  en: "/",
  ru: "/ru",
  vi: "/vi",
  ko: "/ko",
  ja: "/ja",
  id: "/id",
  es: "/es",
  pt: "/pt",
};

interface LanguageSwitcherProps {
  lang: Lang;
  label: string;
}

/**
 * All 8 locales as LARGE pills, centered in the header — the cross-language
 * links are the primary navigation between the 8 language versions, so they
 * get the prominent middle slot instead of the old tiny corner pills (every
 * language is visible at once; the full native name is the tooltip/aria-label).
 * No hidden dropdown: users kept asking where the other languages are.
 */
export default function LanguageSwitcher({ lang, label }: LanguageSwitcherProps) {
  return (
    <nav
      aria-label={label}
      className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2"
    >
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <Link
            key={code}
            href={LANG_HREF[code]}
            aria-current={active ? "true" : undefined}
            aria-label={`${LANG_SHORT[code]} — ${LANG_LABELS[code]}`}
            title={LANG_LABELS[code]}
            onClick={() => {
              // remember the explicit choice — the "/" gate and /pay/ gate
              // respect it instead of the browser language
              try {
                localStorage.setItem("regkits.lang", code);
              } catch {
                /* private mode */
              }
            }}
            className={`rounded-full px-3 py-1.5 text-sm font-bold tracking-wide shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:px-3.5 sm:text-[15px] ${
              active
                ? "border border-navy-900 bg-navy-900 text-white"
                : "border border-slate-300 bg-white text-slate-700 hover:border-navy-700 hover:bg-slate-100 hover:text-navy-900"
            }`}
          >
            {LANG_SHORT[code]}
          </Link>
        );
      })}
    </nav>
  );
}
