"use client";

import Link from "next/link";
import { Newspaper, Scale, Store } from "lucide-react";
import { track } from "@/analytics";
import type { Lang } from "@/types";

/**
 * Cross-links to the three regkits.com projects, rendered as a PROMINENT
 * block at the TOP of every page (the old slim 11px strip lived in the
 * footer / header and nobody saw it). Two variants:
 *  - "large"   : three big cards, right under the sticky header on landing
 *                screens (start screen, /store/, /geo/);
 *  - "compact" : one bold row for funnel steps (quiz / result) where a full
 *                card grid would push the content down.
 *
 * The current project is rendered as a non-link "you are here" card.
 * Labels are localized per page language; product names are proper nouns.
 */

type ProjectId = "laws" | "store" | "geo";

interface ProjectCopy {
  name: string;
  desc: string;
}

const PROJECTS: Record<Lang, { laws: ProjectCopy; store: ProjectCopy; geo: ProjectCopy }> = {
  en: {
    laws: { name: "Laws & Kits", desc: "AI compliance checker and document kits for 9 jurisdictions." },
    store: { name: "Agent Store", desc: "Digital products for AI agents: skills, templates, checklists. Crypto payment, instant delivery." },
    geo: { name: "GEO Journal", desc: "How to get into ChatGPT, Perplexity and AI Overviews answers: citability practice." },
  },
  ru: {
    laws: { name: "Laws & Kits", desc: "Чекер AI-комплаенса и наборы документов по 9 юрисдикциям." },
    store: { name: "Agent Store", desc: "Цифровые продукты для ИИ-агентов: скиллы, шаблоны, чек-листы. Оплата криптой, выдача мгновенно." },
    geo: { name: "GEO Journal", desc: "Как попадать в ответы ChatGPT, Perplexity и AI Overviews: практика цитируемости." },
  },
  es: {
    laws: { name: "Laws & Kits", desc: "Verificador de cumplimiento de IA y kits de documentos para 9 jurisdicciones." },
    store: { name: "Agent Store", desc: "Productos digitales para agentes de IA: habilidades, plantillas, checklists. Pago en cripto, entrega instantánea." },
    geo: { name: "GEO Journal", desc: "Cómo entrar en las respuestas de ChatGPT, Perplexity y AI Overviews: práctica de citabilidad." },
  },
  pt: {
    laws: { name: "Laws & Kits", desc: "Verificador de conformidade de IA e kits de documentos para 9 jurisdições." },
    store: { name: "Agent Store", desc: "Produtos digitais para agentes de IA: skills, templates, checklists. Pagamento em cripto, entrega instantânea." },
    geo: { name: "GEO Journal", desc: "Como entrar nas respostas do ChatGPT, Perplexity e AI Overviews: prática de citabilidade." },
  },
  vi: {
    laws: { name: "Laws & Kits", desc: "Trình kiểm tra tuân thủ AI và bộ tài liệu cho 9 khu vực pháp lý." },
    store: { name: "Agent Store", desc: "Sản phẩm số cho AI-agent: kỹ năng, mẫu biểu, checklist. Thanh toán crypto, giao ngay." },
    geo: { name: "GEO Journal", desc: "Cách xuất hiện trong câu trả lời của ChatGPT, Perplexity và AI Overviews: luyện citability." },
  },
  ko: {
    laws: { name: "Laws & Kits", desc: "AI 컴플라이언스 체커와 9개 관할권 문서 키트." },
    store: { name: "Agent Store", desc: "AI 에이전트용 디지털 프로덕트: 스킬, 템플릿, 체크리스트. 암호화폐 결제, 즉시 전송." },
    geo: { name: "GEO Journal", desc: "ChatGPT, Perplexity, AI Overviews 답변에 등장하는 법: 인용성 실전 가이드." },
  },
  ja: {
    laws: { name: "Laws & Kits", desc: "AIコンプライアンスチェッカーと9つの管轄区域向けドキュメントキット。" },
    store: { name: "Agent Store", desc: "AIエージェント時代のデジタル製品：スキル、テンプレート、チェックリスト。暗号資産決済、即時納品。" },
    geo: { name: "GEO Journal", desc: "ChatGPT、Perplexity、AI Overviewsの回答に引用される方法：引用性の実践。" },
  },
  id: {
    laws: { name: "Laws & Kits", desc: "Pemeriksa kepatuhan AI dan kit dokumen untuk 9 yurisdiksi." },
    store: { name: "Agent Store", desc: "Produk digital untuk AI-agent: skill, template, checklist. Bayar kripto, langsung dikirim." },
    geo: { name: "GEO Journal", desc: "Cara muncul di jawaban ChatGPT, Perplexity dan AI Overviews: praktik sitabilitas." },
  },
};

function href(id: ProjectId, lang: Lang): string {
  if (id === "laws") return lang === "en" ? "/" : `/${lang}/`;
  // /store/ and /geo/ are the Russian home URLs; other languages: /{lang}/...
  return lang === "en" || lang === "ru"
    ? `/${id}/`
    : `/${lang}/${id}/`;
}

function ProjectCard({
  id, copy, current, lang, large, Icon, accent,
}: {
  id: ProjectId;
  copy: ProjectCopy;
  current: boolean;
  lang: Lang;
  large: boolean;
  Icon: typeof Store;
  accent: string;
}) {
  if (current) {
    return (
      <span
        aria-current="page"
        className={`flex items-start gap-3 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 p-4 ${large ? "sm:p-5" : ""}`}
      >
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accent}`}>
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="min-w-0">
          <span className={`block font-bold text-slate-500 ${large ? "text-lg" : "text-sm"}`}>{copy.name}</span>
          {large && <span className="mt-1 block text-sm leading-snug text-slate-400">{copy.desc}</span>}
        </span>
      </span>
    );
  }
  return (
    <Link
      href={href(id, lang)}
      onClick={() => track("project_link_click", { placement: large ? "top_cards" : "top_strip", target: id })}
      className={`group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md ${large ? "sm:p-5" : ""}`}
    >
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${accent}`}>
        <Icon className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className={`block font-bold text-navy-900 group-hover:underline ${large ? "text-lg" : "text-sm"}`}>
          {copy.name}
        </span>
        <span className={`mt-0.5 block leading-snug text-slate-500 ${large ? "mt-1 text-sm" : "text-xs"}`}>
          {copy.desc}
        </span>
      </span>
    </Link>
  );
}

export default function ProjectsCards({
  lang,
  current,
  variant = "large",
}: {
  lang: Lang;
  current: ProjectId;
  variant?: "large" | "compact";
}) {
  const c = PROJECTS[lang];
  const large = variant === "large";
  const items = [
    { id: "laws" as const, copy: c.laws, Icon: Scale, accent: "bg-navy-900 text-amber-400" },
    { id: "store" as const, copy: c.store, Icon: Store, accent: "bg-purple-100 text-purple-700" },
    { id: "geo" as const, copy: c.geo, Icon: Newspaper, accent: "bg-teal-100 text-teal-700" },
  ];
  return (
    <nav
      aria-label="regkits.com projects"
      className="border-b border-slate-100 bg-slate-50/80 print-hide"
    >
      <div
        className={`mx-auto grid w-full max-w-6xl gap-3 px-4 sm:px-6 ${
          large ? "py-4 sm:grid-cols-3 sm:py-5" : "grid-cols-1 py-2 sm:grid-cols-3"
        }`}
      >
        {items.map((it) => (
          <ProjectCard key={it.id} id={it.id} copy={it.copy} current={it.id === current} lang={lang} large={large} Icon={it.Icon} accent={it.accent} />
        ))}
      </div>
    </nav>
  );
}
