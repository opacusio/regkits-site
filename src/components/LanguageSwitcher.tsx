"use client";

import Link from "next/link";
import { LANGS, LANG_LABELS } from "@/i18n";
import type { Lang } from "@/types";

/**
 * Separate locale URLs (static-export friendly): each language is its own
 * prerendered route with its own canonical + hreflang cluster.
 */
const LANG_HREF: Record<Lang, string> = { en: "/", ru: "/ru", vi: "/vi" };

interface LanguageSwitcherProps {
  lang: Lang;
  label: string;
}

export default function LanguageSwitcher({ lang, label }: LanguageSwitcherProps) {
  return (
    <nav
      aria-label={label}
      className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm"
    >
      {LANGS.map((code) => {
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
    </nav>
  );
}
