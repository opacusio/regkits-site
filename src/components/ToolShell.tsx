import { ArrowRight, Send, Scale } from "lucide-react";
import { SITE_NAME, TELEGRAM_CHANNEL } from "@/config";

export interface ToolShellProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  ctaText: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  disclaimer: string;
  seeAlso: { href: string; label: string }[];
}

/**
 * Shared shell for the free generator/tool pages (/tools/*): brand header,
 * hero, the interactive tool, a kit CTA and cross-links. Server component —
 * the interactive part is passed as children from a "use client" component.
 */
export default function ToolShell({
  title,
  subtitle,
  children,
  ctaText,
  ctaPrimaryLabel,
  ctaPrimaryHref,
  disclaimer,
  seeAlso,
}: ToolShellProps) {
  return (
    <div className="min-h-screen bg-white">
      <header className="border-b border-slate-200 bg-navy-900 text-white">
        <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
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
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">{title}</h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-200 sm:text-base">{subtitle}</p>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">{children}</main>

      <aside className="mx-auto mb-10 w-full max-w-3xl px-4 sm:px-6">
        <div className="rounded-2xl bg-navy-900 p-6 text-center sm:p-8">
          <p className="text-sm leading-relaxed text-slate-200">{ctaText}</p>
          <a
            href={ctaPrimaryHref}
            className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-amber-400"
          >
            {ctaPrimaryLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={TELEGRAM_CHANNEL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center justify-center gap-2 border-t border-white/15 pt-4 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            AI-law deadlines and changes — <span className="font-semibold underline decoration-white/40 underline-offset-4">Telegram digest</span>
          </a>
        </div>
        <div className="mt-6 flex flex-wrap gap-2">
          {seeAlso.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex rounded-full border border-slate-200 px-4 py-1.5 text-xs font-semibold text-slate-600 transition-colors hover:border-navy-300 hover:text-navy-900"
            >
              {link.label}
            </a>
          ))}
        </div>
        <p className="mt-8 text-xs leading-relaxed text-slate-600">{disclaimer}</p>
      </aside>
    </div>
  );
}
