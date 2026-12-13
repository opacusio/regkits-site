/**
 * EN content for the jurisdiction detail pages that have no legacy root URL
 * (/eu-ai-act is the EN source). Facts mirror the RU /243-fz and VI /luat-ai-vn
 * pages exactly: same dates, article numbers, fines and prices.
 */
import type { JurisdictionPageFull, JurisdictionSlug } from "../jurisdiction-urls";
import { siblingJurisdictionLinks } from "../jurisdiction-urls";

const pages: Partial<Record<JurisdictionSlug, JurisdictionPageFull>> = {
  "243-fz": {
    data: {
      badge: "Updated: December 2026 · 243-FZ, with the 152-FZ layer",
      title: "Russian Federal Law 243-FZ and AI content marking: what a website or SaaS must do",
      subtitle:
        "A plain-language map of the duties under Russian Federal Law No. 243-FZ on artificial intelligence and the related 152-FZ personal-data layer — with dates, no panic, and ready-made templates you can fill in during one evening.",
      ogImage: "/og/og-ru.png",
      sections: [
        {
          h2: "Key dates",
          bullets: [
            "01.09.2026 — the framework provisions of 243-FZ are in force: the approach to AI systems, the register and the baseline requirements.",
            "01.03.2027 — mandatory marking of AI-generated content (Art. 9 of 243-FZ). Before that date marking is the user's right; after it, a duty of the service and website owner.",
            "Effective now, with no deadline — the 152-FZ layer: a personal-data processing policy, consent forms, Roskomnadzor notification for operators, and localisation of Russian citizens' databases.",
            "Implementing regulations (classification templates, notification forms) arrive in stages — track updates so you don't have to redo work.",
          ],
        },
        {
          h2: "What to do right now",
          bullets: [
            "Build a register of AI systems: where you use AI — your own or third-party, for what purpose, who the model provider is.",
            "Prepare the marking mechanics before 01.03.2027: where AI content appears on your site and in your product, what the label looks like, how it is applied automatically.",
            "Update your personal-data processing policy and consent forms; check whether the Roskomnadzor notification has been filed.",
            "If you are launching something new, build marking into the product from day one — retrofitting after 01.03.2027 costs more.",
          ],
        },
        {
          h2: "Liability",
          paragraphs: [
            "Violating the AI-content marking rules and mishandling personal data triggers administrative liability under the Russian Code of Administrative Offences (KoAP): fines, compliance orders, and for certain 152-FZ violations — turnover fines. The exact offence and amount depend on the violation; check the current KoAP wording before making decisions.",
          ],
        },
        {
          h2: "How RegKit helps",
          paragraphs: [
            "The «243-FZ Start» kit (RUB 9,900) contains an AI systems register, an AI usage policy, a marking checklist and notification templates: Word/PDF + Excel, 2–4 hours to complete. The «152-FZ Site» kit (RUB 4,900) adds a website privacy policy, consent forms, the Roskomnadzor notification and a page checklist. Both let you produce the documents yourself following step-by-step instructions — no 4,000–20,000 RUB lawyer's bill.",
          ],
        },
      ],
      faq: [
        {
          q: "Who does 243-FZ apply to?",
          a: "Everyone who creates or uses AI systems in Russia: websites with AI content, chatbot services, SaaS with content generation. For small business the law sets baseline requirements without sector-specific tightening.",
        },
        {
          q: "Do I have to mark AI content right now?",
          a: "Until 01.03.2027 marking is a user's right, not an owner's duty. But build the mechanics early: after 01.03.2027 missing marks become a violation, and last-minute product changes cost more.",
        },
        {
          q: "What about 152-FZ for an ordinary website?",
          a: "The 152-FZ layer has applied for years: you need a current personal-data processing policy, consent for collection (cookies, forms, analytics) and a Roskomnadzor notification for operators. It is the most common source of complaints against websites — and the cheapest to fix.",
        },
        {
          q: "What are the fines for missing marking?",
          a: "Violations of the AI and personal-data rules carry administrative fines under the Russian KoAP. The exact amounts depend on the offence and the current KoAP wording — the kit includes a table of current sanctions, and the Monitoring package keeps it updated.",
        },
        {
          q: "Do I need a lawyer?",
          a: "For a typical website or small SaaS — no: the kits provide ready-made documents and instructions. A lawyer is needed for non-standard cases: client scoring, medical data, HR algorithms — that is where the high-risk regime begins.",
        },
      ],
      cta: {
        title: "Get marking ready in one evening",
        text: "Run the free check first — see your obligations mapped to dates. Then take the kit: fill in the templates following the instructions.",
        primaryLabel: "«243-FZ Start» kit — RUB 9,900",
        primaryHref: "/landing/ru/#pricing",
        checkerLabel: "Free check",
        telegramNote: "We track AI-law changes daily —",
        telegramLabel: "Telegram digest",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("243-fz", "en"),
        { href: "/tools/ai-label", label: "AI content label generator" },
        { href: "/tools/deadline-calculator", label: "Deadline calculator" },
      ],
      disclaimer:
        "This page provides general information, not legal advice. Dates and requirements are current as of December 2026; verify the current wording of the laws and implementing acts before making decisions.",
    },
    meta: {
      title: "Russian Law 243-FZ: AI content marking from 01.03.2027 — what to do",
      description:
        "243-FZ on AI and the 152-FZ layer: key dates (01.09.2026, 01.03.2027), AI systems register, AI content marking, policy and consents, Roskomnadzor notification. Templates and checklists in the «243-FZ Start» kit, RUB 9,900.",
    },
  },

  "luat-ai-vn": {
    data: {
      badge: "Updated: December 2026 · AI Law 134/2025/QH15 + PDPL 91/2025/QH15",
      title: "Vietnam's AI Law 134/2025 and PDPL 91/2025: a checklist for your product",
      subtitle:
        "An English map of Vietnam's AI duties: risk classification, chatbot transparency, AI content labelling, personal data — with concrete deadlines and ready-to-use templates, no hourly-rate lawyer required.",
      ogImage: "/og/og-vn.png",
      sections: [
        {
          h2: "The deadlines that matter",
          bullets: [
            "01.01.2026 — PDPL 91/2025/QH15 takes effect: consent as the primary legal basis, impact assessments, 11 data-subject rights. The Digital Technology Industry Law 71/2025/QH15 starts applying its AI provisions.",
            "01.03.2026 — AI Law 134/2025/QH15 takes effect: classify systems by risk before launch, chatbot transparency, labelling of AI-generated content and deepfakes.",
            "01.05.2026 — Decree 142/2026/NĐ-CP (detailed implementation guidance) takes effect.",
            "01.03.2027 — transition deadline: systems already operating before 01.03.2026 must complete risk classification and notify the regulator.",
          ],
        },
        {
          h2: "What to do right now",
          bullets: [
            "Classify every AI system by risk level (high/medium/low) and keep the classification record.",
            "Disclose chatbots: users must know they are talking to AI; label AI-generated content and deepfakes.",
            "Review your consent flows under the PDPL: the broad \"legitimate interests\" basis is gone — you need explicit consent for each purpose.",
            "Sensitive data (health, biometrics, location, finances, online behaviour, ID document images): explicit consent is mandatory under Decree 356/2025/NĐ-CP.",
            "Prepare a data-subject rights process: confirm within 2 business days, respond within 7–10 business days.",
            "Foreign organisations processing large volumes of data of people in Vietnam: appoint a contact point in Vietnam.",
          ],
        },
        {
          h2: "Enforcement",
          paragraphs: [
            "The lead enforcer is the Ministry of Public Security (A05 unit) together with sector regulators. Violating the AI Law and the PDPL can mean administrative fines, suspension of the system or service, and other sanctions. For a small team the biggest risk is a user complaint about personal data — build your consent records and rights-handling process early.",
          ],
        },
        {
          h2: "How RegKit helps",
          paragraphs: [
            "The Vietnamese kit for AI Law 134/2025 + PDPL is being finalised (reviewed by a Vietnamese lawyer) — leave your e-mail to be notified at launch with early pricing. Meanwhile: run the free check to see your obligations by deadline, and use the EU AI Act Kit Core ($149) if you serve EU customers.",
          ],
        },
      ],
      faq: [
        {
          q: "Does the AI Law 134/2025 apply to small products?",
          a: "Yes. The law applies to providers and deployers of AI systems in Vietnam, including small teams. Most current duties are transparency (chatbots, AI content) and risk classification — not the costly conformity assessment of high-risk systems.",
        },
        {
          q: "Does my chatbot have to disclose that it is AI?",
          a: "Yes. From 01.03.2026, chatbots must tell users they are talking to an AI system, and AI-generated content and deepfakes must be labelled. This is the most direct and easiest duty — do it now.",
        },
        {
          q: "What changes under the PDPL compared with before?",
          a: "PDPL 91/2025 (effective 01.01.2026) makes consent the primary legal basis — the broad \"legitimate interests\" basis is gone; it requires data-processing impact assessments; it establishes 11 data-subject rights with specific response deadlines; sensitive data requires explicit consent.",
        },
        {
          q: "Our system was live before 01.03.2026 — what then?",
          a: "You have a transition period until 01.03.2027: complete risk classification and notify the regulator. Systems launched after 01.03.2026 must be classified before launch.",
        },
        {
          q: "What counts as sensitive data?",
          a: "Health, biometrics, location, finances, online behaviour data, ID document images and login credentials — under Decree 356/2025/NĐ-CP. Processing these requires explicit consent; it cannot hide inside general terms.",
        },
      ],
      cta: {
        title: "Run the free 5-minute check",
        text: "Take the check to see your obligations mapped to deadlines. The Vietnamese kit is coming soon — leave your e-mail to get notified.",
        primaryLabel: "Run the free check",
        primaryHref: "/",
        checkerLabel: "See the EU kit (EN)",
        telegramNote: "We track AI-law changes daily —",
        telegramLabel: "Telegram digest",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("luat-ai-vn", "en"),
        { href: "/tools/deadline-calculator", label: "Deadline calculator" },
        { href: "/tools/chatbot-disclosure", label: "Chatbot disclosure generator" },
      ],
      disclaimer:
        "This page provides general information, not legal advice. Deadlines and requirements reflect the situation as of December 2026 — verify the current text before making decisions.",
    },
    meta: {
      title: "Vietnam AI Law 134/2025 & PDPL 91/2025: deadlines and checklist",
      description:
        "Vietnam: AI Law 134/2025/QH15 (effective 01.03.2026), PDPL 91/2025/QH15 (01.01.2026), Decree 142/2026/NĐ-CP (01.05.2026). Risk classification, chatbot transparency, AI content labelling, PDPL consent — checklist in English.",
    },
  },
};

export default pages;
