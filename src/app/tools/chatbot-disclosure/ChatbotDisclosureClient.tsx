"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { track } from "@/analytics";
import ToolShell from "@/components/ToolShell";

const DISCLAIMER =
  "This generator provides general information, not legal advice. Article 50(1) of the EU AI Act applies since 02.08.2026 — adapt the text to your product and have counsel review high-risk cases.";

export default function ChatbotDisclosureClient() {
  const [company, setCompany] = useState("");
  const [botName, setBotName] = useState("");
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);

  const notice = useMemo(() => {
    const c = (company.trim() || "[your company]").replace(/\.$/, "");
    const b = botName.trim() || "the assistant";
    const e = email.trim() || "[support@yourcompany.com]";
    return `Chat assistance on this website is powered by an AI assistant (${b}), operated by ${c}. Conversations are processed automatically and responses can contain mistakes or be incomplete — please verify important information. You can reach a human team member at any time via ${e}. By continuing the conversation you confirm that you are interacting with an AI system.`;
  }, [company, botName, email]);

  const html = useMemo(
    () =>
      `<div role="note" aria-label="AI disclosure" style="font:14px/1.5 system-ui,sans-serif;padding:12px 16px;border:1px solid #e2e8f0;border-radius:12px;background:#f8fafc;color:#334155">\n  <strong>AI-assisted chat.</strong> ${notice}\n</div>`,
    [notice],
  );

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      track("tool_used", { tool: "chatbot-disclosure" });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — the text is still selectable on the page.
    }
  }

  return (
    <ToolShell
      title="Chatbot disclosure generator — EU AI Act Article 50(1)"
      subtitle="Since 02.08.2026, chatbots must tell users they are talking to AI. Fill in three fields and paste the result into your chat widget, footer or support page."
      ctaText="Need the full Article 50 pack — chatbot notice, AI-content labels, AI systems register and staff training?"
      ctaPrimaryLabel="EU AI Act Kit Core — $149"
      ctaPrimaryHref="/landing/en/#pricing-en"
      disclaimer={DISCLAIMER}
      seeAlso={[
        { href: "/tools/deadline-calculator", label: "Deadline calculator" },
        { href: "/tools/ai-label", label: "AI content label generator" },
        { href: "/", label: "Free compliance check" },
      ]}
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-navy-900">
            Company name
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="Acme SaaS Ltd."
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800 placeholder:text-slate-400"
            />
          </label>
          <label className="text-sm font-semibold text-navy-900">
            Assistant name (optional)
            <input
              value={botName}
              onChange={(e) => setBotName(e.target.value)}
              placeholder="Acme Assistant"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800 placeholder:text-slate-400"
            />
          </label>
          <label className="text-sm font-semibold text-navy-900 sm:col-span-2">
            Human contact e-mail
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="support@yourcompany.com"
              type="email"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800 placeholder:text-slate-400"
            />
          </label>
        </div>

        <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">
          Disclosure text
        </h2>
        <p className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700">
          {notice}
        </p>
        <button
          type="button"
          onClick={() => copy(notice)}
          className="mt-3 inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy text"}
        </button>

        <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">
          Ready-to-paste HTML
        </h2>
        <pre tabIndex={0} className="mt-2 overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
          {html}
        </pre>
        <button
          type="button"
          onClick={() => copy(html)}
          className="mt-3 inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy HTML"}
        </button>
      </div>
    </ToolShell>
  );
}
