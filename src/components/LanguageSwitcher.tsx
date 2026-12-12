"use client";

import Link from "next/link";
import { Globe } from "lucide-react";
import { LANGS, LANG_LABELS } from "@/i18n";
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

/** Pills always visible in the header; the rest live in the dropdown. */
const MAIN_LANGS: readonly Lang[] = ["en", "ru", "vi"];

interface LanguageSwitcherProps {
  lang: Lang;
  label: string;
}

export default function LanguageSwitcher({ lang, label }: LanguageSwitcherProps) {
  const isExtra = !MAIN_LANGS.includes(lang);

  return (
    <nav
      aria-label={label}
      className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm"
    >
      {MAIN_LANGS.map((code) => {
        const active = code === lang;
        return (
          <Link
            key={code}
            href={LANG_HREF[code]}
            aria-current={active ? "true" : undefined}
            onClick={() => {
              // remember the explicit choice — the "/" gate and /pay/ gate
              // respect it instead of the browser language
              try {
                localStorage.setItem("regkits.lang", code);
              } catch {
                /* private mode */
              }
            }}
            className={`rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:text-sm ${
              active ? "bg-navy-900 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {LANG_LABELS[code]}
          </Link>
        );
      })}

      {/* Native <details> dropdown for the remaining locales — no JS needed. */}
      <details className="relative">
        <summary
          className={`flex cursor-pointer list-none items-center gap-1 rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:text-sm ${
            isExtra ? "bg-navy-900 text-white" : "text-slate-600 hover:bg-slate-100"
          }`}
          title={label}
        >
          <Globe className="h-4 w-4" aria-hidden="true" />
          {isExtra ? LANG_LABELS[lang] : null}
        </summary>
        <div className="absolute right-0 top-full z-50 mt-2 flex w-44 flex-col gap-1 rounded-2xl border border-slate-200 bg-white p-2 shadow-lg">
          {LANGS.map((code) => {
            const active = code === lang;
            return (
              <Link
                key={code}
                href={LANG_HREF[code]}
                aria-current={active ? "true" : undefined}
                onClick={() => {
                  try {
                    localStorage.setItem("regkits.lang", code);
                  } catch {
                    /* private mode */
                  }
                }}
                className={`rounded-xl px-3 py-2 text-sm font-semibold transition-colors ${
                  active ? "bg-navy-900 text-white" : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                {LANG_LABELS[code]}
              </Link>
            );
          })}
        </div>
      </details>
    </nav>
  );
}
