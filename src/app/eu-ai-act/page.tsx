import type { Metadata } from "next";
import JurisdictionPage, { type JurisdictionPageData } from "@/components/JurisdictionPage";
import { SITE_URL } from "@/config";
import { clusterLanguages, langVariants, siblingJurisdictionLinks } from "@/content/jurisdiction-urls";

const data: JurisdictionPageData = {
  badge: "Updated: December 2026 · reflects the AI Omnibus (Reg. 2026/1744)",
  title: "EU AI Act for small SaaS teams: what applies, and when",
  subtitle:
    "A plain-language map of the EU AI Act (Regulation (EU) 2024/1689) after the AI Omnibus — the deadlines that matter for chatbots, AI-generated content and high-risk use cases, and templates that let you implement them in one evening instead of a law-firm retainer.",
  ogImage: "/og/og-eu.png",
  sections: [
    {
      h2: "The deadlines that matter (2025–2028)",
      bullets: [
        "Since 02.02.2025 — AI literacy (Art. 4) and the prohibited-practices ban (Art. 5): social scoring, emotion recognition in workplaces and education, untargeted facial scraping and more.",
        "Since 02.08.2025 — general-purpose AI (GPAI) model obligations: technical documentation, copyright policy, training-data summaries.",
        "Since 02.08.2026 — Article 50 transparency: chatbots must tell users they talk to AI; emotion-recognition and biometric-categorisation systems must notify people exposed to them; deepfakes must be disclosed.",
        "From 02.12.2026 — machine-readable marking of AI-generated content (Art. 50(2)) applies to systems already on the market; plus a new prohibited practice (AI-generated non-consensual intimate imagery and CSAM).",
        "02.12.2027 — high-risk (Annex III) obligations apply: risk management, data governance, logging, human oversight, conformity assessment. Postponed from 02.08.2026 by the AI Omnibus.",
        "02.08.2028 — high-risk AI embedded in regulated products (Annex I).",
      ],
    },
    {
      h2: "What a small SaaS team must actually do now",
      bullets: [
        "Inventory every AI feature you ship or use, and keep a short register with the provider of each model.",
        "Screen each use case against the Art. 5 prohibited list and record the review.",
        "If you run a chatbot, add an AI-interaction disclosure; if you publish AI-generated images, audio or video, add machine-readable marking and visible labels (Art. 50).",
        "Run AI literacy training for staff who operate or oversee AI, and keep completion records (Art. 4).",
        "If your system matches Annex III (employment, credit, education, essential services), start the gap assessment now — the 02.12.2027 runway is shorter than it looks.",
      ],
    },
    {
      h2: "Fines",
      paragraphs: [
        "Up to €35M or 7% of global turnover for prohibited practices; up to €15M or 3% for most other obligations. Lower caps apply to SMEs and small providers — but a €15M-scale exposure is existential for a small team, which is why documentation discipline matters more than legal prose.",
      ],
    },
    {
      h2: "How RegKit helps",
      paragraphs: [
        "The EU AI Act Kit Core ($149) is a self-serve document pack: an Article 50 disclosure and labelling pack (ready-to-paste chatbot notice, AI-content labels), an AI systems register, an Art. 5 screening checklist, AI literacy training with a quiz and certificates, and a vendor GPAI documentation request template. Word/PDF + Excel, 2–4 hours to complete, one-company license.",
      ],
    },
  ],
  faq: [
    {
      q: "Does the EU AI Act apply to my SaaS if my company is outside the EU?",
      a: "Yes. The Act applies to providers placing AI systems on the EU market and to deployers whose systems' output is used in the EU. If EU customers use your product, you are in scope regardless of where you are registered.",
    },
    {
      q: "Is chatbot disclosure really mandatory since August 2026?",
      a: "Yes — Article 50(1) has applied since 02.08.2026: users must be told when they interact with an AI system, unless it is obvious to a reasonably observant person. The AI Omnibus did not postpone this duty; it only moved the machine-readable marking deadline for systems already on the market to 02.12.2026.",
    },
    {
      q: "What exactly did the AI Omnibus change?",
      a: "Published in the Official Journal on 24.07.2026 (Reg. 2026/1744): high-risk (Annex III) obligations moved to 02.12.2027 and Annex I embedded systems to 02.08.2028; a new prohibited practice (NCII/CSAM generators) applies from 02.12.2026; AI literacy was softened to a duty to support staff literacy rather than guarantee a level.",
    },
    {
      q: "Do I need a conformity assessment now?",
      a: "Only if your system is high-risk (Annex III or Annex I). Most SaaS — chatbots, content generation, recommendations — is limited-risk and needs transparency measures, not conformity assessment. Run the free checker to see which class your use case likely falls into.",
    },
    {
      q: "What are the penalties?",
      a: "Administrative fines up to €35M or 7% of worldwide turnover for prohibited practices, up to €15M or 3% for most other violations, with lower caps for SMEs and small providers. Member-state authorities enforce from 02.08.2026.",
    },
  ],
  cta: {
    title: "Implement Article 50 in one evening",
    text: "Templates, a chatbot disclosure generator and the free checker — start with the free self-assessment, buy the kit when you are ready to fill in the documents.",
    primaryLabel: "Get the EU AI Act Kit Core — $149",
    primaryHref: "/landing/en/#pricing-en",
    checkerLabel: "Run the free check first",
    telegramNote: "We track AI-law changes daily —",
    telegramLabel: "Telegram digest",
  },
  seeAlso: [
    ...siblingJurisdictionLinks("eu-ai-act", "en"),
    { href: "/tools/chatbot-disclosure", label: "Free: chatbot disclosure generator" },
    { href: "/tools/deadline-calculator", label: "Free: AI deadline calculator" },
  ],
  disclaimer:
    "This page provides general information, not legal advice. Dates reflect the AI Omnibus (Regulation (EU) 2026/1744) as of December 2026 — verify the current text before relying on a specific deadline.",
};

export const metadata: Metadata = {
  title: "EU AI Act for SaaS: deadlines, obligations, templates (2026–2028)",
  description:
    "EU AI Act after the AI Omnibus: what applies to chatbots and AI content since 02.08.2026, high-risk deadlines (02.12.2027 / 02.08.2028), fines, and a $149 template kit to implement Article 50 in one evening.",
  alternates: {
    canonical: `${SITE_URL}/eu-ai-act`,
    languages: Object.fromEntries(
      Object.entries(clusterLanguages("eu-ai-act")).map(([lang, path]) => [lang, `${SITE_URL}${path}`]),
    ),
  },
  openGraph: {
    title: "EU AI Act for SaaS: deadlines, obligations, templates",
    description:
      "Article 50 transparency already applies. High-risk: 02.12.2027. See what your SaaS must do — and get templates.",
    url: `${SITE_URL}/eu-ai-act`,
    images: [{ url: "/og/og-eu.png", width: 1200, height: 630 }],
  },
};

export default function Page() {
  return <JurisdictionPage data={data} langVariants={langVariants("eu-ai-act", "en")} />;
}
