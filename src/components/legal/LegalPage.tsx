import Link from "next/link";
import { FileText, Scale } from "lucide-react";
import type { LegalDoc, LegalLang } from "@/components/legal/types";

const LEGAL_LINKS: Record<LegalLang, Array<["terms" | "privacy" | "refund", string]>> = {
  en: [
    ["terms", "Terms"],
    ["privacy", "Privacy"],
    ["refund", "Refund"],
  ],
  ru: [
    ["terms", "Оферта"],
    ["privacy", "Политика ПДн"],
    ["refund", "Возврат"],
  ],
  vi: [
    ["terms", "Điều khoản"],
    ["privacy", "Quyền riêng tư"],
    ["refund", "Hoàn tiền"],
  ],
  ko: [
    ["terms", "이용약관"],
    ["privacy", "개인정보"],
    ["refund", "환불"],
  ],
  ja: [
    ["terms", "利用規約"],
    ["privacy", "プライバシー"],
    ["refund", "返金"],
  ],
  id: [
    ["terms", "Ketentuan"],
    ["privacy", "Privasi"],
    ["refund", "Pengembalian"],
  ],
  es: [
    ["terms", "Términos"],
    ["privacy", "Privacidad"],
    ["refund", "Reembolsos"],
  ],
  pt: [
    ["terms", "Termos"],
    ["privacy", "Privacidade"],
    ["refund", "Reembolso"],
  ],
};

const LANG_PREFIX: Record<LegalLang, string> = {
  en: "/legal",
  ru: "/legal/ru",
  vi: "/legal/vi",
  ko: "/legal/ko",
  ja: "/legal/ja",
  id: "/legal/id",
  es: "/legal/es",
  pt: "/legal/pt",
};

/** Shared chrome for the three legal documents in eight languages. */
export function LegalPage({
  doc,
  lang,
  current,
  homeHref,
}: {
  doc: LegalDoc;
  lang: LegalLang;
  current: "terms" | "privacy" | "refund";
  homeHref: string;
}) {
  const prefix = LANG_PREFIX[lang];
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="inline-flex items-center rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800">
        <Scale className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
        regkits.com · {doc.updated}
      </p>
      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
        {doc.title}
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">{doc.intro}</p>

      <nav className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
        {LEGAL_LINKS[lang].map(([slug, label]) => (
          <span key={slug}>
            {slug === current ? (
              <span className="font-semibold text-navy-900">{label}</span>
            ) : (
              <Link
                href={`${prefix}/${slug}/`}
                className="font-semibold text-navy-900 underline decoration-slate-300 underline-offset-2"
              >
                {label}
              </Link>
            )}
          </span>
        ))}
        <span className="text-slate-300">·</span>
        <Link
          href={homeHref}
          className="font-semibold text-navy-900 underline decoration-slate-300 underline-offset-2"
        >
          ← AI Compliance Checker
        </Link>
      </nav>

      <div className="mt-8 space-y-8">
        {doc.sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-lg font-bold text-navy-900">{s.h}</h2>
            {s.p.map((t, i) => (
              <p key={i} className="mt-3 text-sm leading-relaxed text-slate-700">
                {t}
              </p>
            ))}
            {s.list && (
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-slate-700">
                {s.list.map((item, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>

      <p className="mt-10 flex items-start gap-2 text-xs leading-relaxed text-slate-500">
        <FileText className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{doc.note}</span>
      </p>
    </div>
  );
}
