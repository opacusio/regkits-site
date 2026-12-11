"use client";

import { LANGS, LANG_LABELS } from "@/i18n";
import type { Lang } from "@/types";

interface LanguageSwitcherProps {
  lang: Lang;
  label: string;
  onChange: (lang: Lang) => void;
}

export default function LanguageSwitcher({ lang, label, onChange }: LanguageSwitcherProps) {
  return (
    <nav
      aria-label={label}
      className="flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 shadow-sm"
    >
      {LANGS.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(code)}
            className={`rounded-full px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 sm:text-sm ${
              active ? "bg-navy-900 text-white" : "text-slate-600 hover:bg-slate-100"
            }`}
          >
            {LANG_LABELS[code]}
          </button>
        );
      })}
    </nav>
  );
}
