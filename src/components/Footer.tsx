import { Mail, Newspaper, Send, Store } from "lucide-react";
import { CONTACT_MAILTO, TELEGRAM_CHANNEL } from "@/config";
import { track } from "@/analytics";
import type { Dictionary } from "@/types";

export default function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="mt-auto border-t border-slate-200 bg-white px-4 py-6">
      {/* Cross-links to the other regkits.com projects (Agent Store, GEO Journal). */}
      <p className="mx-auto max-w-6xl border-b border-slate-100 pb-3 text-center text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        regkits.com projects
      </p>
      <p className="mx-auto max-w-6xl flex flex-wrap items-center justify-center gap-x-4 gap-y-1 pt-3 text-xs">
        <a
          href="/store/"
          onClick={() =>
            track("project_link_click", { placement: "footer", target: "store" })
          }
          className="inline-flex items-center gap-1.5 font-semibold text-navy-900 transition-colors hover:text-navy-700"
        >
          <Store className="h-3.5 w-3.5" aria-hidden="true" />
          Agent Store
        </a>
        <a
          href="/geo/"
          onClick={() =>
            track("project_link_click", { placement: "footer", target: "geo" })
          }
          className="inline-flex items-center gap-1.5 font-semibold text-navy-900 transition-colors hover:text-navy-700"
        >
          <Newspaper className="h-3.5 w-3.5" aria-hidden="true" />
          GEO Journal
        </a>
      </p>
      <p className="mx-auto max-w-6xl text-center text-xs text-slate-500 sm:text-sm">
        {t.ui.footer}
      </p>
      <p className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-xs">
        <a
          href={TELEGRAM_CHANNEL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("telegram_click", { placement: "footer" })}
          className="inline-flex items-center gap-1.5 font-semibold text-navy-900 transition-colors hover:text-navy-700"
        >
          <Send className="h-3.5 w-3.5" aria-hidden="true" />
          {t.ui.telegramLabel}
        </a>
        <a
          href={CONTACT_MAILTO}
          className="inline-flex items-center gap-1.5 text-slate-500 transition-colors hover:text-navy-900"
        >
          <Mail className="h-3.5 w-3.5" aria-hidden="true" />
          hello@regkits.com
        </a>
      </p>
    </footer>
  );
}
