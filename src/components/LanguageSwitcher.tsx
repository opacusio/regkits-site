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
 * All 8 locales as compact pills — every language is visible at once (short
 * codes fit even on phones; the full native name is the tooltip/aria-label).
 * No hidden dropdown: users kept asking where the other languages are.
 */
export default function LanguageSwitcher({ lang, label }: LanguageSwitcherProps) {
  return (
    <nav
      aria-label={label}
      className="flex flex-wrap items-center justify-end gap-1"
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
            className={`rounded-full px-2 py-1 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
              active ? "bg-navy-900 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {LANG_SHORT[code]}
          </Link>
        );
      })}
    </nav>
  );
}
