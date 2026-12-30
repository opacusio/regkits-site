import { ArrowRight, Send, Scale } from "lucide-react";
import { SITE_NAME, TELEGRAM_CHANNEL } from "@/config";

export interface FaqItem {
  q: string;
  a: string;
}

export interface JurisdictionLangVariant {
  lang: string;
  href: string;
  label: string;
  active: boolean;
}

export interface JurisdictionSection {
  h2: string;
  paragraphs?: string[];
  bullets?: string[];
}

export interface JurisdictionCta {
  title: string;
  text: string;
  primaryLabel: string;
  primaryHref: string;
  checkerLabel: string;
  telegramNote: string;
  telegramLabel: string;
}

export interface JurisdictionPageData {
  badge: string;
  title: string;
  subtitle: string;
  ogImage: string;
  sections: JurisdictionSection[];
  faq: FaqItem[];
  cta: JurisdictionCta;
  seeAlso: { href: string; label: string }[];
  disclaimer: string;
}

/** Extra props for the shared template (language pills, canonical URL). */
export interface JurisdictionPageExtras {
  langVariants?: JurisdictionLangVariant[];
}

/**
 * Shared server-rendered template for the per-jurisdiction SEO pages
 * (/eu-ai-act, /243-fz, /luat-ai-vn). Emits FAQPage JSON-LD and an og:image
 * reference; all links are plain <a> so they work in the static export.
 */
export default function JurisdictionPage({
  data,
  langVariants = [],
}: { data: JurisdictionPageData } & JurisdictionPageExtras) {
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-200 bg-navy-900 text-white">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-16">
          <a
            href="/"
            className="mb-8 inline-flex items-center gap-2.5 text-white/90 transition-colors hover:text-white"
          >
            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10"
            >
              <Scale className="h-5 w-5 text-amber-400" strokeWidth={2.2} />
            </span>
            <span className="text-base font-bold tracking-tight">{SITE_NAME}</span>
          </a>
          <p className="inline-flex rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-300">
            {data.badge}
          </p>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">{data.title}</h1>
          <p className="mt-4 text-base leading-relaxed text-slate-200 sm:text-lg">
            {data.subtitle}
          </p>
          {langVariants.length > 0 && (
            <nav
              aria-label="Language / Язык / Ngôn ngữ / 언어 / 言語 / Bahasa / Idioma / Idioma"
              className="mt-6 flex flex-wrap items-center gap-2"
            >
              {langVariants.map((v) => (
                <a
                  key={v.lang}
                  href={v.href}
                  hrefLang={v.lang}
                  aria-current={v.active ? "true" : undefined}
                  className={`rounded-full border px-3.5 py-1.5 text-sm font-bold tracking-wide transition-colors ${
                    v.active
                      ? "border-amber-400/70 bg-amber-400/20 text-amber-200"
                      : "border-white/30 bg-white/5 text-white/85 hover:border-white/70 hover:text-white"
                  }`}
                >
                  {v.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
        {data.sections.map((section, i) => (
          <section key={i} className={i > 0 ? "mt-10" : ""}>
            <h2 className="text-xl font-bold text-navy-900 sm:text-2xl">{section.h2}</h2>
            {section.paragraphs?.map((p, j) => (
              <p key={j} className="mt-3 text-[15px] leading-relaxed text-slate-700">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-4 space-y-2.5">
                {section.bullets.map((b, j) => (
                  <li key={j} className="flex gap-3 text-[15px] leading-relaxed text-slate-700">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-amber-500"
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {/* FAQ */}
        <section className="mt-10">
          <h2 className="text-xl font-bold text-navy-900 sm:text-2xl">FAQ</h2>
          <div className="mt-4 space-y-3">
            {data.faq.map((item, i) => (
              <details
                key={i}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <summary className="cursor-pointer text-[15px] font-semibold text-navy-900">
                  {item.q}
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <aside className="mt-10 rounded-2xl bg-navy-900 p-6 text-center sm:p-8">
          <h2 className="text-lg font-bold text-white">{data.cta.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-200">{data.cta.text}</p>
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={data.cta.primaryHref}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-amber-400 sm:w-auto"
            >
              {data.cta.primaryLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="/"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              {data.cta.checkerLabel}
            </a>
          </div>
          <a
            href={TELEGRAM_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 border-t border-white/15 pt-4 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {data.cta.telegramNote}
            <span className="font-semibold underline decoration-white/40 underline-offset-4">
              {data.cta.telegramLabel}
            </span>
          </a>
        </aside>

        {/* See also */}
        <div className="mt-8 flex flex-wrap gap-2">
          {data.seeAlso.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-navy-300 hover:text-navy-900"
            >
              {link.label}
            </a>
          ))}
        </div>

        <p className="mt-10 text-xs leading-relaxed text-slate-600">{data.disclaimer}</p>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
    </div>
  );
}
