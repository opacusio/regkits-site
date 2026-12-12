import { Scale } from "lucide-react";
import Link from "next/link";
import { SITE_NAME } from "@/config";
import type { Dictionary, Lang } from "@/types";
import LanguageSwitcher from "./LanguageSwitcher";

interface HeaderProps {
  t: Dictionary;
  lang: Lang;
  onLangChange: (lang: Lang) => void;
  /** Resets the app to the start screen — the brand link IS the home button. */
  onHome: () => void;
}

export default function Header({ t, lang, onLangChange, onHome }: HeaderProps) {
  return (
    <header className="print-hide sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <Link
          href="/"
          onClick={(e) => {
            // The whole app lives on "/" — navigating to the same route would not
            // reset component state, so the brand click must reset it explicitly.
            e.preventDefault();
            onHome();
          }}
          title={SITE_NAME}
          aria-label={SITE_NAME}
          className="flex min-w-0 items-center gap-2.5 rounded-lg"
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy-900"
          >
            <Scale className="h-5 w-5 text-amber-400" strokeWidth={2.2} />
          </span>
          <span className="truncate text-base font-bold tracking-tight text-navy-900 sm:text-lg">
            {SITE_NAME}
          </span>
        </Link>
        <LanguageSwitcher lang={lang} label={t.ui.langLabel} onChange={onLangChange} />
      </div>
    </header>
  );
}
