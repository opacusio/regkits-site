"use client";

import { useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { track } from "@/analytics";
import ToolShell from "@/components/ToolShell";

type Jur = "eu" | "ru" | "vn" | "any";
type Kind = "text" | "image" | "audio" | "video";

const LABELS: Record<Jur, string> = {
  eu: "🇪🇺 EU AI Act (Art. 50)",
  ru: "🇷🇺 Россия — 243-ФЗ (ст. 9)",
  vn: "🇻🇳 Việt Nam — Luật AI 134/2025",
  any: "🌐 Universal / best practice",
};

const KIND_LABEL: Record<Kind, string> = {
  text: "Text",
  image: "Image",
  audio: "Audio",
  video: "Video",
};

const DISCLAIMER =
  "This generator provides general information, not legal advice. Exact marking formats may be specified by implementing acts (RU: подзаконные акты к ст. 9 243-ФЗ; VN: hướng dẫn Nghị định 142/2026/NĐ-CP) — check current guidance before 01.03.2027.";

export default function AiLabelClient() {
  const [jur, setJur] = useState<Jur>("ru");
  const [kind, setKind] = useState<Kind>("text");
  const [brand, setBrand] = useState("");
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => {
    const b = brand.trim() || "this website";
    const ruWord: Record<Kind, string> = {
      text: "Текст создан с использованием ИИ",
      image: "Изображение создано с использованием ИИ",
      audio: "Аудио создано с использованием ИИ",
      video: "Видео создано с использованием ИИ",
    };
    const enWord: Record<Kind, string> = {
      text: "AI-generated text",
      image: "AI-generated image",
      audio: "AI-generated audio",
      video: "AI-generated video",
    };
    const viWord: Record<Kind, string> = {
      text: "Nội dung do AI tạo",
      image: "Hình ảnh do AI tạo",
      audio: "Âm thanh do AI tạo",
      video: "Video do AI tạo",
    };
    const visible =
      jur === "ru"
        ? ruWord[kind]
        : jur === "vn"
          ? viWord[kind]
          : enWord[kind];
    const machineReadable =
      jur === "eu"
        ? ' data-ai-generated="true" data-ai-system="' + (b || "provider") + '"'
        : ' data-ai-generated="true"';
    const note =
      jur === "ru"
        ? "Recommended wording ahead of 01.03.2027, when platforms must provide a marking capability under Art. 9 of 243-FZ (marking itself remains a user right)."
        : jur === "eu"
          ? "Art. 50(2) requires machine-readable marking; the visible label covers the user-facing disclosure."
          : jur === "vn"
            ? "Luật AI 134/2025 requires AI-content labelling; visible wording plus metadata is best practice."
            : "A neutral, defensible label that satisfies transparency expectations in most markets.";
    const html =
      `<span${machineReadable} style="display:inline-block;font:12px/1 system-ui,sans-serif;padding:6px 10px;border:1px solid #cbd5e1;border-radius:9999px;background:#f1f5f9;color:#334155">🤖 ${visible} · ${b}</span>`;
    return { visible, html, note };
  }, [jur, kind, brand]);

  async function copy(value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      track("tool_used", { tool: "ai-label", jurisdiction: jur, kind });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable — text remains selectable.
    }
  }

  return (
    <ToolShell
      title="AI content label generator"
      subtitle="Generate the visible wording and a machine-readable snippet for AI-generated text, images, audio and video — for the EU AI Act, Russia's 243-FZ and Vietnam's AI Law."
      ctaText="Marking is one piece: the kits include the full register, policy and checklists behind the label."
      ctaPrimaryLabel="See the kits"
      ctaPrimaryHref="/landing/en/#kits"
      disclaimer={DISCLAIMER}
      seeAlso={[
        { href: "/tools/chatbot-disclosure", label: "Chatbot disclosure generator" },
        { href: "/tools/deadline-calculator", label: "Deadline calculator" },
        { href: "/", label: "Free compliance check" },
      ]}
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-navy-900">
            Jurisdiction
            <select
              value={jur}
              onChange={(e) => setJur(e.target.value as Jur)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800"
            >
              {(Object.keys(LABELS) as Jur[]).map((k) => (
                <option key={k} value={k}>
                  {LABELS[k]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-navy-900">
            Content type
            <select
              value={kind}
              onChange={(e) => setKind(e.target.value as Kind)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800"
            >
              {(Object.keys(KIND_LABEL) as Kind[]).map((k) => (
                <option key={k} value={k}>
                  {KIND_LABEL[k]}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-navy-900 sm:col-span-2">
            Brand / site name (optional)
            <input
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="regkits.com"
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800 placeholder:text-slate-400"
            />
          </label>
        </div>

        <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">
          Label wording
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{output.visible}</p>
        <p className="mt-1 text-xs text-slate-500">{output.note}</p>

        <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">
          Badge preview + HTML
        </h2>
        <div
          className="mt-2"
          dangerouslySetInnerHTML={{ __html: output.html }}
        />
        <pre tabIndex={0} className="mt-3 overflow-x-auto rounded-xl border border-slate-200 bg-slate-900 p-4 text-xs leading-relaxed text-slate-100">
          {output.html}
        </pre>
        <button
          type="button"
          onClick={() => copy(output.html)}
          className="mt-3 inline-flex items-center gap-2 rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy HTML"}
        </button>
      </div>
    </ToolShell>
  );
}
