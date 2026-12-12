"use client";

import { useState } from "react";
import { Mail } from "lucide-react";
import { CONTACT_MAILTO, FORM_ENDPOINT } from "@/config";
import { track } from "@/analytics";
import type { Dictionary, Jurisdiction, Lang, VerdictKey } from "@/types";

interface EmailCaptureProps {
  t: Dictionary["ui"]["result"]["email"];
  lang: Lang;
  jurisdiction: Jurisdiction;
  verdict: VerdictKey;
}

type Status = "idle" | "sending" | "done" | "error";

/**
 * Opt-in e-mail capture from the result screen: "send me this report as a PDF
 * with a deadlines calendar". Posts the request to FORM_ENDPOINT (formsubmit.co
 * AJAX — the only fields sent are the e-mail and the result level, never the
 * quiz answers). Falls back to a pre-filled mailto when the endpoint is not
 * configured or the request fails.
 */
export default function EmailCapture({ t, lang, jurisdiction, verdict }: EmailCaptureProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const fallbackMailto = `${CONTACT_MAILTO}?subject=${encodeURIComponent(
    `Report request — ${jurisdiction.toUpperCase()} checker (${verdict})`,
  )}&body=${encodeURIComponent(
    `Hi,\n\nPlease send me the personal report PDF + deadlines calendar.\nJurisdiction: ${jurisdiction}\nResult level: ${verdict}\nInterface language: ${lang}\nMy email: ${email || "[fill in]"}\n`,
  )}`;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    if (FORM_ENDPOINT === "PENDING") {
      window.location.href = fallbackMailto;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          email,
          _replyto: email,
          _subject: `RegKit report request — ${jurisdiction.toUpperCase()} / ${verdict} / ${lang}`,
          _captcha: "false",
          jurisdiction,
          verdict,
          lang,
          message: `Opt-in report request from the checker result screen. Jurisdiction: ${jurisdiction}; verdict: ${verdict}; lang: ${lang}. Quiz answers are NOT transmitted.`,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("done");
      track("email_capture", { jurisdiction, lang, verdict });
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div
        className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-5 text-sm font-medium text-emerald-900"
        role="status"
      >
        {t.success}
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5">
      <label htmlFor="email-capture" className="text-sm font-semibold text-navy-900">
        {t.title}
      </label>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          id="email-capture"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.placeholder}
          className="w-full flex-1 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-navy-700 focus:outline-2 focus:outline-offset-1 focus:outline-navy-700"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-700 disabled:opacity-50"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          {status === "sending" ? "…" : t.button}
        </button>
      </div>
      <p className="mt-2 text-xs text-slate-500">{t.note}</p>
      {status === "error" && (
        <p className="mt-2 text-xs text-rose-700">
          <a href={fallbackMailto} className="underline">
            {t.fallback}
          </a>
        </p>
      )}
    </form>
  );
}
