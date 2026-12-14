"use client";

import { useMemo, useState } from "react";
import { track } from "@/analytics";
import ToolShell from "@/components/ToolShell";

type Jur = "eu" | "vn" | "ru";

interface Milestone {
  date: string; // ISO
  label: string;
  detail: string;
}

const TIMELINES: Record<Jur, Milestone[]> = {
  eu: [
    { date: "2025-02-02", label: "Art. 4 + Art. 5", detail: "AI literacy and the prohibited-practices ban (in force for everyone)." },
    { date: "2025-08-02", label: "GPAI", detail: "General-purpose AI model obligations (documentation, copyright policy)." },
    { date: "2026-08-02", label: "Art. 50(1)", detail: "Chatbot disclosure, deepfake disclosure, emotion/biometrics notices." },
    { date: "2026-12-02", label: "Art. 50(2)", detail: "Machine-readable marking of AI content for systems already on the market; new NCII/CSAM prohibition." },
    { date: "2027-12-02", label: "Annex III high-risk", detail: "Full high-risk regime: risk management, data governance, logging, oversight, conformity assessment (AI Omnibus)." },
    { date: "2028-08-02", label: "Annex I high-risk", detail: "High-risk AI embedded in regulated products." },
  ],
  vn: [
    { date: "2026-01-01", label: "PDPL 91/2025", detail: "Personal data protection in force: consent-first, impact assessments, data subject rights. DTI Law 71/2025 AI provisions start." },
    { date: "2026-03-01", label: "AI Law 134/2025", detail: "Risk classification before launch, chatbot disclosure, AI-content and deepfake labelling." },
    { date: "2026-05-01", label: "Decree 142/2026", detail: "Implementing decree in force." },
    { date: "2027-03-01", label: "Grace period ends", detail: "Systems operating before 01.03.2026 must complete risk classification and regulator notification." },
  ],
  ru: [
    { date: "2026-09-01", label: "243-ФЗ (framework)", detail: "Framework provisions on AI systems in force." },
    { date: "2027-03-01", label: "Ст. 9 — маркировка", detail: "Platforms (500K+ daily RU users) must provide the labeling capability; labeling itself remains a user right." },
    { date: "2026-09-01", label: "152-ФЗ — всегда", detail: "Personal data layer applies already: policy, consents, RKN notification. Treat as 'in force today'." },
  ],
};

const LABELS: Record<Jur, { name: string; launch: string; calc: string }> = {
  eu: { name: "🇪🇺 EU AI Act", launch: "Your launch (or go-live) date", calc: "EU deadlines" },
  vn: { name: "🇻🇳 Vietnam — Luật AI 134/2025 + PDPL", launch: "Your launch (or go-live) date", calc: "Vietnam deadlines" },
  ru: { name: "🇷🇺 Россия — 243-ФЗ (+152-ФЗ)", launch: "Дата запуска вашего продукта", calc: "Дедлайны 243-ФЗ" },
};

const DISCLAIMER =
  "This calculator provides general information, not legal advice. Dates reflect the AI Omnibus (Reg. 2026/1744) for the EU and the laws in force for Vietnam and Russia as of December 2026 — verify before relying on a specific deadline.";

export default function DeadlineCalculatorClient() {
  const [jur, setJur] = useState<Jur>("eu");
  const [launch, setLaunch] = useState("");

  const rows = useMemo(() => {
    const today = new Date();
    const launchDate = launch ? new Date(launch + "T00:00:00") : null;
    return TIMELINES[jur].map((m) => {
      const d = new Date(m.date + "T00:00:00");
      const daysLeft = Math.ceil((d.getTime() - today.getTime()) / 86400000);
      const status =
        daysLeft <= 0 ? "in force" : `in ${daysLeft} day${daysLeft === 1 ? "" : "s"}`;
      let launchNote = "";
      if (launchDate) {
        launchNote = launchDate >= d ? "applies at your launch" : "already in force at your launch";
      }
      return { ...m, status, daysLeft, launchNote, urgent: daysLeft > 0 && daysLeft <= 180 };
    }).sort((a, b) => a.date.localeCompare(b.date));
  }, [jur, launch]);

  const hasUrgent = rows.some((r) => r.urgent);

  return (
    <ToolShell
      title="AI compliance deadline calculator"
      subtitle="Pick a jurisdiction and your launch date — see every AI-law deadline, whether it is already in force and how it lands on your schedule."
      ctaText={hasUrgent ? "A deadline is inside the next 6 months. Get a personal PDF with the full obligations map and a deadlines calendar." : "Turn this timeline into a personal plan: a PDF report with the full obligations map and calendar."}
      ctaPrimaryLabel="Order the personal report"
      ctaPrimaryHref="/"
      disclaimer={DISCLAIMER}
      seeAlso={[
        { href: "/tools/chatbot-disclosure", label: "Chatbot disclosure generator" },
        { href: "/tools/ai-label", label: "AI content label generator" },
        { href: "/", label: "Free compliance check" },
      ]}
    >
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold text-navy-900">
            Jurisdiction
            <select
              value={jur}
              onChange={(e) => {
                setJur(e.target.value as Jur);
                track("tool_used", { tool: "deadline-calculator", jurisdiction: e.target.value });
              }}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800"
            >
              {(Object.keys(LABELS) as Jur[]).map((k) => (
                <option key={k} value={k}>
                  {LABELS[k].name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm font-semibold text-navy-900">
            {LABELS[jur].launch}
            <input
              type="date"
              value={launch}
              onChange={(e) => setLaunch(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-normal text-slate-800"
            />
          </label>
        </div>

        <h2 className="mt-6 text-sm font-bold uppercase tracking-wide text-slate-500">
          {LABELS[jur].calc}
        </h2>
        <ul className="mt-3 space-y-3">
          {rows.map((r) => (
            <li
              key={r.date + r.label}
              className={`rounded-xl border p-4 ${
                r.urgent ? "border-amber-300 bg-amber-50" : "border-slate-200 bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[15px] font-semibold text-navy-900">
                  {new Date(r.date).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}{" "}
                  — {r.label}
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    r.daysLeft <= 0
                      ? "bg-emerald-100 text-emerald-800"
                      : r.urgent
                        ? "bg-amber-200 text-amber-900"
                        : "bg-slate-100 text-slate-700"
                  }`}
                >
                  {r.status}
                </span>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{r.detail}</p>
              {r.launchNote && (
                <p className="mt-1 text-xs font-semibold text-navy-900">→ {r.launchNote}</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </ToolShell>
  );
}
