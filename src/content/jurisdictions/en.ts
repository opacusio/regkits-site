/**
 * EN content for the jurisdiction detail pages that have no legacy root URL
 * (/eu-ai-act is the EN source). Facts mirror the RU /243-fz and VI /luat-ai-vn
 * pages exactly: same dates, article numbers, fines and prices.
 */
import type { JurisdictionPageFull, JurisdictionSlug } from "../jurisdiction-urls";
import { siblingJurisdictionLinks } from "../jurisdiction-urls";

const pages: Partial<Record<JurisdictionSlug, JurisdictionPageFull>> = {
  "us-ai-laws": {
    data: {
      badge:
        "Updated: December 2026 · Colorado SB 26-189 · CA SB 942/SB 1000 · TX HB 149 · IL BIPA/AIVIA · NYC LL 144 · UT SB 149",
      title:
        "US state AI laws for small teams: Colorado, California, Texas, Illinois, NYC — what applies, and when",
      subtitle:
        "There is still no federal AI law, but the states are not waiting: consequential-decision duties in Colorado from 01.01.2027, provenance rules in California, prohibitions in Texas since 01.01.2026, biometric class actions in Illinois and bias audits in NYC. One map of the duties that touch a small SaaS or online business — with ready-made templates.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "The deadlines that matter",
          bullets: [
            "Since 01.01.2026 — Texas TRAIGA (HB 149) is in force: intent-based prohibitions (self-harm/violence incitement, discrimination, deepfakes/CSAM of minors, constitutional-rights infringement), government AI duties; attorney-general-only enforcement with a 60-day cure and penalties of $10,000–12,000 (curable) / $80,000–200,000 (uncurable) / $2,000–40,000 per day for continuing violations.",
            "Since 01.01.2026 — California AB 2013: public training-data documentation for generative models released on/after 01.01.2022; the CPPA risk-assessment duty also applies; California SB 53 adds a frontier-model framework (≥ 10^26 FLOP).",
            "Since 02.08.2026 — the California AI Transparency Act (SB 942, as moved by AB 853): provenance data, latent/manifest disclosures and detection duties for covered providers — expanded by SB 1000 (signed 30.09.2026), which removed the 1M-user threshold and added licensee/platform duties for 2027–2028. $5,000 per violation.",
            "Since 2024–2025 — Utah SB 149: AI disclosure on request in consumer transactions, proactive disclosure for regulated occupations, penalties up to $2,500; Utah HB 452 adds mental-health-chatbot duties; Illinois HB 3773 (from 01.01.2026) bans discriminatory AI in employment and requires notice.",
            "In force since 05.07.2023 — NYC Local Law 144: an annual independent bias audit for automated employment decision tools, a published results summary and candidate notice at least 10 business days before use; DCWP fines $500 first / $500–1,500 subsequent, each day a separate violation. Illinois BIPA (private class actions, $1,000–$5,000 per violation) has applied since 2008.",
            "From 01.01.2027 — Colorado SB 26-189 (the ADMT Act, signed 14.05.2026, repealing and re-enacting SB 24-205): developer documentation, point-of-interaction notice, plain-language disclosure within 30 days after an adverse outcome, consumer rights to correction and human review, 3-year records; AG rules due by 01.01.2027. The same day: Colorado HB 26-1263 Chatbot Safety Act and California SB 243 chatbot duties; CPPA ADMT notice/opt-out duties also start 01.01.2027.",
          ],
        },
        {
          h2: "What to do right now",
          bullets: [
            "Map your US footprint: where your users, applicants and employees are, and which regulated domains you touch — employment, housing, lending, insurance, education, healthcare, essential government services.",
            "Screen biometric flows first: written consent (Illinois BIPA), a retention-and-deletion schedule and no sale of biometric identifiers — this is the largest class-action exposure in the country.",
            "If you hire with AI: schedule the NYC LL 144 bias audit, add the 10-business-day candidate notice and an alternative process, check Illinois AIVIA consent flows (and the 30-day deletion duty) and the HB 3773 notice duty.",
            "Prepare the Colorado ADMT pack before 01.01.2027: point-of-interaction notice, an adverse-outcome disclosure template, developer-documentation requests, 3-year record retention. The same pack covers the California CPPA ADMT duties starting the same day.",
            "If you run chatbots: disclose that users talk to AI (Utah on request now; Colorado teen safeguards from 01.01.2027). If you ship generative AI: publish training-data documentation (AB 2013) and check California provenance duties (SB 942/SB 1000).",
          ],
        },
        {
          h2: "Liability",
          paragraphs: [
            "Enforcement in the US is mixed by design. Illinois BIPA is enforced by private class actions ($1,000 negligent / $5,000 reckless-intentional per violation, one recovery per collection method after the 2024 amendment). Texas TRAIGA and Colorado enforce through the attorney general only — with a 60-day cure window (Colorado's cure sunsets on 01.01.2030) — and New York's DCWP counts every day of non-compliance as a separate violation.",
            "Two federal-level events are worth tracking but do not suspend the duties: Executive Order 14365 (signed 11.12.2025) pressures state regulation through funding, and the xAI v. Weiser litigation (D. Colo.) stayed enforcement of the old SB 24-205 — which is being replaced by the ADMT Act from 01.01.2027 anyway.",
          ],
        },
        {
          h2: "How RegKit helps",
          paragraphs: [
            "The US State AI Kit ($79) turns this map into documents: a state-law matrix with the December 2026 status of every duty, an ADMT impact-assessment template, a notices-and-disclosures pack (NYC candidate notice, Illinois AIVIA consent, Utah chatbot disclosure, Colorado point-of-interaction notice), an AI inventory register, a vendor due-diligence questionnaire and an NYC bias-audit guide. Word/PDF + Excel, 2–4 hours to complete — and every fact is verified against the primary sources listed in the kit's SOURCES file.",
          ],
        },
      ],
      faq: [
        {
          q: "There is no federal AI law — do US state laws really apply to my company?",
          a: "Yes, and they are not waiting for Washington. 1,208 AI bills were introduced across the states in 2025 (145 enacted), and 1,561 more were filed by March 2026. The state laws reach companies outside the US whenever their output affects users there. Executive Order 14365 pressures states through funding, but only the litigated Colorado SB 24-205 is actually stayed — and it is being replaced by SB 26-189.",
        },
        {
          q: "Which single law is the most dangerous for a small team?",
          a: "Illinois BIPA — it is enforced by private class actions at $1,000–$5,000 per person per violation, and biometric features (face login, ID verification) are easy to add without realising the duty. NYC LL 144 is second: $500–$1,500 per violation with every day counted separately, plus the notice paperwork. Colorado joins from 01.01.2027.",
        },
        {
          q: "What exactly does Colorado SB 26-189 require?",
          a: "It replaces SB 24-205 with a notice-and-disclosure framework for ADMT that materially influences consequential decisions: developer documentation (intended uses, training-data categories, limitations, human-review instructions), point-of-interaction notice, a plain-language explanation within 30 days after an adverse outcome, consumer rights to correct data and request human review, and 3-year records. No annual impact-assessment mandate anymore — but the AG's final rules are expected by 01.01.2027.",
        },
        {
          q: "Do California transparency rules apply if my company is not in California?",
          a: "If your generative service reaches users in California, yes: SB 942/SB 1000 duties (provenance data, disclosures, detection interface) apply to covered providers serving Californians, and SB 1000 removed the 1M-monthly-user threshold that previously limited the law. AB 2013 documentation duties apply to models released on or after 01.01.2022.",
        },
        {
          q: "Is Colorado's SB 24-205 dead?",
          a: "Effectively, yes: enforcement was stayed by the court in xAI v. Weiser (April 2026), and in May 2026 the legislature repealed and re-enacted it as SB 26-189, effective 01.01.2027. Build for the ADMT framework — notices, disclosures, records — not for the old risk-management and annual-assessment regime.",
        },
      ],
      cta: {
        title: "Get ready for the 01.01.2027 wave in one evening",
        text: "Run the free check first — see which state laws your product triggers. Then take the kit and fill in the templates: notices, consent forms, the audit guide and the register.",
        primaryLabel: "Get the US State AI Kit — $79",
        primaryHref: "/pay/en/",
        checkerLabel: "Run the free check first",
        telegramNote: "We track AI-law changes daily —",
        telegramLabel: "Telegram digest",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("us-ai-laws", "en"),
        { href: "/tools/chatbot-disclosure", label: "Free: chatbot disclosure generator" },
        { href: "/tools/deadline-calculator", label: "Free: AI deadline calculator" },
      ],
      disclaimer:
        "This page provides general information, not legal advice. Facts verified against primary sources (leg.colorado.gov, leginfo.ca.gov, capitol.texas.gov, le.utah.gov, ilga.gov, nyc.gov) as of 13 December 2026; rulemaking is ongoing — verify before making decisions.",
    },
    meta: {
      title: "US state AI laws 2026–2027: Colorado ADMT, California transparency, Texas TRAIGA — what to do",
      description:
        "State AI law map for small teams: Colorado SB 26-189 duties from 01.01.2027, California SB 942/SB 1000 provenance rules, Texas TRAIGA prohibitions since 01.01.2026, Illinois BIPA/AIVIA, NYC LL 144 bias audits, Utah SB 149. Notices, consent templates and the $79 US State AI Kit.",
    },
  },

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
            "01.03.2027 — the Art. 9 marking rules of 243-FZ take effect: platforms with more than 500,000 daily users from Russia must provide an AI content marking capability, while marking itself remains the user's right. Mandatory marking for large foundation model developers applies only if draft bill No. 131978-8 is adopted.",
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
          a: "Marking is a user's right, not a website owner's duty — and it stays a right after 01.03.2027. From that date the only new duty falls on platforms with more than 500,000 daily users from Russia: to provide a marking capability; mandatory marking for foundation model developers applies only if draft bill No. 131978-8 is adopted. Still build the mechanics early: last-minute product changes cost more.",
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

  "korea-ai-act": {
    data: {
      badge: "Updated: December 2026 · AI Basic Act (Law No. 20676) + PIPA",
      title: "Korea's AI Basic Act: what providers and users must do since 22.01.2026",
      subtitle:
        "An English map of Korea's Framework Act on the Development of AI and the Establishment of a Trust Base — transparency for generative AI, high-impact duties, the domestic agent rule and fines of up to KRW 30 million — with ready-made templates you can fill in during one evening.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Key dates",
          bullets: [
            "21.01.2025 — the AI Basic Act (Law No. 20676) was promulgated.",
            "22.01.2026 — the Act is in force, together with its Enforcement Decree: transparency duties for generative and high-impact AI, high-impact self-assessment, domestic-agent thresholds.",
            "31.12.2025 — the Enforcement Decree was adopted, filling in the high-impact list and thresholds.",
            "January 2027 — the one-year grace period ends: administrative fines (up to KRW 30 million) start being imposed.",
          ],
        },
        {
          h2: "What to do right now",
          bullets: [
            "List the AI systems and services you provide to or affect users in Korea — the Act applies extraterritorially to AI used from outside Korea.",
            "Check each use case against the high-impact areas (healthcare, energy, transportation, hiring, biometric analysis and others named in the decree) and keep the self-assessment record.",
            "Add advance AI-use notices and AI-generated content labels to your generative features (Art. 31).",
            "If you have no Korean office, check the domestic-agent thresholds: revenue over KRW 1 trillion, AI service revenue over KRW 10 billion, or more than 1 million average daily users in Korea.",
            "If you train models with 10^26 FLOPs or more, prepare the risk-management plan MSIT may require.",
          ],
        },
        {
          h2: "Liability",
          paragraphs: [
            "Administrative fines run up to KRW 30 million for failing to notify users about AI use, not appointing a domestic agent, ignoring corrective orders or refusing inspections. Fines are imposed after a one-year grace period — from January 2027. There are no EU-scale turnover fines, but public enforcement against a foreign service is exactly the reputational scenario to avoid.",
          ],
        },
        {
          h2: "How RegKit helps",
          paragraphs: [
            "The Korea AI Kit Core (₩199,000) is a self-service document package: high-impact self-assessment worksheet, advance AI-use notice pack, AI-content labeling guide, domestic-agent checklist and register, plus PIPA mapping for AI features. Word/PDF + Excel, 2–4 hours to complete, one-company license.",
          ],
        },
      ],
      faq: [
        {
          q: "Does the AI Basic Act apply to companies outside Korea?",
          a: "Yes. It covers AI business operators whose systems affect users or markets in Korea, even when operated from abroad. Foreign businesses over the revenue/user thresholds must appoint a Korean domestic agent.",
        },
        {
          q: "What counts as high-impact AI?",
          a: "AI that significantly affects human life, safety or fundamental rights — the enforcement decree names areas such as healthcare, energy, transportation, hiring and biometric analysis. You self-assess before deployment and can ask MSIT to assess.",
        },
        {
          q: "Do I have to label AI-generated content?",
          a: "Generative AI operators must identify AI-generated content, and clear notice is required when AI-generated sound, image or video is hard to distinguish from human-made. This parallels the transparency duties of the EU AI Act Art. 50.",
        },
        {
          q: "What are the fines?",
          a: "Up to KRW 30 million per violation for missing user notices, a missing domestic agent, ignored corrective orders or refused inspections — imposed after the one-year grace period (from January 2027).",
        },
        {
          q: "Do I need a lawyer?",
          a: "For typical generative features — no: the duties are notice, labeling and self-assessment, all doable with templates. A lawyer makes sense for high-impact deployments (hiring, healthcare, finance) and for reviewing the domestic-agent appointment.",
        },
      ],
      cta: {
        title: "Get Korea-ready in one evening",
        text: "Run the free check first — see your obligations under the AI Basic Act mapped to dates. Then take the kit: fill in the templates following the instructions.",
        primaryLabel: "Korea AI Kit Core — ₩199,000",
        primaryHref: "/pay/ko/",
        checkerLabel: "Free check",
        telegramNote: "We track AI-law changes daily —",
        telegramLabel: "Telegram digest",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("korea-ai-act", "en"),
        { href: "/tools/ai-label", label: "AI content label generator" },
        { href: "/tools/chatbot-disclosure", label: "Chatbot disclosure generator" },
      ],
      disclaimer:
        "This page provides general information, not legal advice. Dates and requirements are current as of December 2026; verify the current wording of the Act, the Enforcement Decree and MSIT guidelines before making decisions.",
    },
    meta: {
      title: "Korea AI Basic Act: duties since 22.01.2026 — checklist for providers",
      description:
        "Korea's AI Basic Act (Law No. 20676) in force since 22.01.2026: transparency for generative AI, high-impact self-assessment, domestic agent thresholds, fines up to KRW 30M. Templates and checklist in English.",
    },
  },

  "japan-ai-act": {
    data: {
      badge: "Updated: December 2026 · AI Promotion Act (Act No. 74 of 2025) + APPI",
      title: "Japan's AI Promotion Act and APPI: a light-touch map for your product",
      subtitle:
        "Japan regulates AI softly: the AI Promotion Act (Act No. 74 of 2025, effective 04.06.2025) has no fines and asks businesses to cooperate with government measures — while the APPI governs personal data in AI. Here is what to document and what to monitor.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Key dates",
          bullets: [
            "28.05.2025 — the AI Promotion Act (Act No. 74 of 2025) passed the Diet.",
            "04.06.2025 — most provisions took effect: the AI Strategy Headquarters in the Cabinet, the duty of businesses to cooperate with government measures.",
            "2025–2026 — the AI Guidelines for Business are the government's cross-sector governance reference; the Basic AI Plan is being finalised.",
            "Always — the APPI applies in full to AI processing of personal data: purpose limits, PPC breach reporting, disclosure rights.",
          ],
        },
        {
          h2: "What to do right now",
          bullets: [
            "Keep an AI inventory with owners — the base layer for every Japanese framework.",
            "Update your privacy policy and notices to cover AI processing of personal data (APPI): purpose, third-party transfers, disclosure/correction rights.",
            "Adopt the AI Guidelines for Business self-assessment and keep the record — it is the reference regulators and courts look at.",
            "Add soft AI disclosures and content labels for generative features.",
            "Watch the Basic AI Plan and PPC guidance; refresh your policy when they change.",
          ],
        },
        {
          h2: "Liability",
          paragraphs: [
            "The AI Promotion Act imposes no penalties; enforcement is cooperative — but public naming is possible for significant rights infringements, and in Japan publicity is itself a business risk. The APPI has real teeth: PPC orders, published enforcement and criminal liability for database theft or misuse. The practical compliance layer for AI in Japan is data protection plus documented soft-law governance.",
          ],
        },
        {
          h2: "How RegKit helps",
          paragraphs: [
            "The Japan AI Kit Core (¥23,000) is a self-service document package: AI use policy aligned with the AI Guidelines for Business, APPI notice and disclosure templates for AI features, an automated-decision checklist, and a monitoring tracker for the Basic AI Plan. Word/PDF + Excel, 2–4 hours to complete, one-company license.",
          ],
        },
      ],
      faq: [
        {
          q: "Does the AI Promotion Act impose obligations on my business?",
          a: "No hard obligations: businesses are asked to make reasonable efforts to cooperate with government measures. There are no penalties — but the government can investigate significant rights infringements and respond, including by publishing cases.",
        },
        {
          q: "So is Japan safe for AI products?",
          a: "Japan is innovation-first, but the APPI applies in full to AI: lawful purposes, notices, PPC breach reporting, disclosure and correction rights, and careful handling of automated decisions. Most enforcement risk in Japan is data-protection risk.",
        },
        {
          q: "What are the AI Guidelines for Business?",
          a: "The government's cross-sector soft-law guidance for developing and using AI: governance, risk assessment and transparency practices. Voluntary — but it is the reference everyone in Japan looks at, and adopting it is cheap documentation.",
        },
        {
          q: "Do I need to label AI-generated content in Japan?",
          a: "Not by statute today. The AI Guidelines for Business recommend transparency about AI use and labeling where feasible — we recommend following them for users in Japan; they are the basis of future soft enforcement.",
        },
        {
          q: "What should I monitor?",
          a: "The Basic AI Plan, updates to the AI Guidelines for Business, and PPC guidance on LLM and AI services. RegKit Monitor tracks all three for you.",
        },
      ],
      cta: {
        title: "Build your Japan governance layer tonight",
        text: "Run the free check first — see where the APPI and the soft framework touch your product. Then take the kit: fill in the templates following the instructions.",
        primaryLabel: "Japan AI Kit Core — ¥23,000",
        primaryHref: "/pay/ja/",
        checkerLabel: "Free check",
        telegramNote: "We track AI-law changes daily —",
        telegramLabel: "Telegram digest",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("japan-ai-act", "en"),
        { href: "/tools/chatbot-disclosure", label: "Chatbot disclosure generator" },
        { href: "/tools/deadline-calculator", label: "Deadline calculator" },
      ],
      disclaimer:
        "This page provides general information, not legal advice. Dates and requirements are current as of December 2026; verify the current text of Act No. 74 of 2025, the APPI and the guidelines before making decisions.",
    },
    meta: {
      title: "Japan AI Promotion Act (Act No. 74 of 2025) + APPI: what to document",
      description:
        "Japan's AI Promotion Act (effective 04.06.2025) has no penalties — cooperation-first. APPI applies to AI personal data. AI Guidelines for Business, Basic AI Plan, PPC guidance: checklist and templates in English.",
    },
  },

  "uu-pdp": {
    data: {
      badge: "Updated: December 2026 · PDP Law 27/2022 + GR 33/2026",
      title: "Indonesia's PDP Law and GR 33/2026: what providers must do now",
      subtitle:
        "An English map of Indonesia's Personal Data Protection duties — in force since 17.10.2024, detailed by Government Regulation 33/2026 from 16.01.2027 — plus PSE registration and the voluntary AI ethics rules. Dates, fines and ready-made templates.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Key dates",
          bullets: [
            "17.10.2024 — the PDP Law (Law 27/2022) is fully in force after the two-year transition: lawful bases, notices, rights, security, breach notification.",
            "16.07.2026 — Government Regulation No. 33 of 2026 (the implementing regulation) was promulgated.",
            "16.01.2027 — GR 33/2026 takes effect: detailed rules on lawful bases, DPIAs, DPOs, transfers and sanctions (fines up to 2% of annual revenue, computed on gross receipts).",
            "Always — the 72-hour breach notification duty runs from the moment a breach is established with certainty, even for one affected person.",
          ],
        },
        {
          h2: "What to do right now",
          bullets: [
            "Map the personal data you process about people in Indonesia and your lawful bases — the PDP Law applies extraterritorially to processing with legal effects in Indonesia.",
            "Verify PSE registration for every electronic system serving Indonesia (website, app, API) — non-registration is enforced by blocking.",
            "Add the automated-decision objection route: data subjects may reject decisions made solely by automated means, including profiling (Art. 10).",
            "Prepare the 72-hour breach notification template and the contact list before you need it.",
            "Draft a DPIA and appoint or review the DPO — GR 33/2026 explicitly names AI and machine learning as 'new technologies' for impact assessments.",
          ],
        },
        {
          h2: "Liability",
          paragraphs: [
            "Administrative fines run up to 2% of annual revenue, with warnings, suspension and deletion orders; criminal liability exists for unlawful disclosure and data theft. Indonesia has no binding AI law yet — the Komdigi Circular SE 9/2023 sets voluntary AI ethics principles. But PDP enforcement is moving to the new supervisory authority, and the biggest risk for a small product is a mishandled rights request or a late breach notice.",
          ],
        },
        {
          h2: "How RegKit helps",
          paragraphs: [
            "The Indonesia PDP Kit ($99) is a self-service document package: PDP compliance register, privacy notice and lawful-basis templates, Art. 10 automated-decision objection process, 72-hour breach notification pack, DPIA and DPO worksheets, and a PSE registration checklist. Word/PDF + Excel, 2–4 hours to complete, one-company license.",
          ],
        },
      ],
      faq: [
        {
          q: "Does the PDP Law apply to companies outside Indonesia?",
          a: "Yes — it has extraterritorial effect: it covers processing outside Indonesia that has legal consequences in Indonesia. GR 33/2026 confirms the same scope.",
        },
        {
          q: "What is PSE registration and why does it matter?",
          a: "Electronic system providers serving Indonesia must register as PSE under the GR 71/2019 framework. Indonesia enforces it by blocking unregistered services — check your status before anything else.",
        },
        {
          q: "What changes with GR 33/2026?",
          a: "The implementing regulation (promulgated 16.07.2026, effective 16.01.2027) details lawful bases, DPIA and DPO duties, transfer mechanisms, the 72-hour breach rule and the fine calculation — revenue means gross receipts, and the cap stays at 2% annually.",
        },
        {
          q: "Can I use AI on personal data in Indonesia?",
          a: "Yes, under the PDP Law's rules: a lawful basis, transparency, and the data subject's right to object to solely automated decisions with significant effects (Art. 10). GR 33/2026 treats AI as a 'new technology' relevant to impact assessments. The SE 9/2023 ethics circular is voluntary.",
        },
        {
          q: "What are the fines?",
          a: "Administrative fines up to 2% of annual revenue, plus warnings, suspension and deletion orders; criminal liability for unlawful disclosure and data theft. Enforcement is moving to the new supervisory authority.",
        },
      ],
      cta: {
        title: "Get PDP-ready before GR 33/2026",
        text: "Run the free check first — see your PDP obligations mapped to dates. Then take the kit: fill in the templates following the instructions.",
        primaryLabel: "Indonesia PDP Kit — $99",
        primaryHref: "/pay/id/",
        checkerLabel: "Free check",
        telegramNote: "We track AI-law changes daily —",
        telegramLabel: "Telegram digest",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("uu-pdp", "en"),
        { href: "/tools/ai-label", label: "AI content label generator" },
        { href: "/tools/deadline-calculator", label: "Deadline calculator" },
      ],
      disclaimer:
        "This page provides general information, not legal advice. Dates and requirements are current as of December 2026; verify the current wording of Law 27/2022 and GR 33/2026 before making decisions.",
    },
    meta: {
      title: "Indonesia PDP Law 27/2022 & GR 33/2026: duties, PSE registration, fines",
      description:
        "Indonesia PDP Law in force since 17.10.2024; GR 33/2026 effective 16.01.2027 (DPIA, DPO, transfers, 2% fines); PSE registration; Art. 10 automated-decision objection; 72-hour breach notice. Checklist in English.",
    },
  },

  "lgpd-brasil": {
    data: {
      badge: "Updated: December 2026 · LGPD (Lei 13.709/2018) + PL 2338/2023",
      title: "Brazil for AI products: LGPD duties today, PL 2338/2023 tomorrow",
      subtitle:
        "An English map of Brazil: the LGPD is enforced by the ANPD with fines up to 2% of revenue (BRL 50M cap) — including AI training on personal data — and the AI bill PL 2338/2023 adds a risk-based layer. Build once, cover both.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Key dates",
          bullets: [
            "01.08.2021 — ANPD sanctions under the LGPD are live: fines up to 2% of revenue capped at BRL 50 million per infraction.",
            "10.12.2024 — the Senate approved the AI bill PL 2338/2023 (risk-based, SIA coordinated by the ANPD).",
            "2026 — PL 2338/2023 is in the Chamber of Deputies: as of November 2026 it awaits the rapporteur's report in a special committee. Not law yet.",
            "2024 — the ANPD already restricted Meta's AI training on Brazilians' personal data: data rules apply to AI today.",
          ],
        },
        {
          h2: "What to do right now",
          bullets: [
            "Map the LGPD legal bases for every AI use, including training data — documentation is your main defense.",
            "Implement the Art. 20 route: people may request review of decisions taken solely on automated processing (credit, scoring, access). Provide criteria and a human reviewer.",
            "Refresh privacy notices to cover AI features and profiling.",
            "Register or confirm the encarregado (DPO) and the ANPD contact channels.",
            "Run the Senate-text risk classification of your AI uses to pre-position for PL 2338/2023 — its logic mirrors the EU AI Act, so one program can cover both.",
          ],
        },
        {
          h2: "Liability",
          paragraphs: [
            "LGPD sanctions are live: fines up to 2% of revenue (BRL 50M cap) per violation, public warnings, blocking and partial bans. The pending AI bill mirrors that scale for AI violations. Enforcement has real examples: the ANPD's 2024 preventive order against Meta's AI training showed it treats AI training as personal-data processing.",
          ],
        },
        {
          h2: "How RegKit helps",
          paragraphs: [
            "The Brazil LGPD+AI Kit (R$549) is a self-service document package: LGPD legal-basis map for AI, Art. 20 automated-decision review process, privacy notice and encarregado templates, a training-data basis worksheet, and a PL 2338/2023 readiness checklist mapped to the Senate text. Word/PDF + Excel, 2–4 hours to complete, one-company license.",
          ],
        },
      ],
      faq: [
        {
          q: "Does Brazil have an AI law?",
          a: "Not yet. PL 2338/2023 passed the Senate on 10.12.2024 and is still in the Chamber of Deputies — as of November 2026, awaiting the rapporteur's report. Until it is enacted, the LGPD is the binding layer for AI that processes personal data.",
        },
        {
          q: "What does the LGPD require for AI today?",
          a: "A lawful basis for every processing (including training data), transparency, data-subject rights, and the Art. 20 right to request review of solely automated decisions. The ANPD enforces with fines up to 2% of revenue (BRL 50M cap).",
        },
        {
          q: "Can I train models on Brazilians' personal data?",
          a: "Only with a valid legal basis and documented compliance. In 2024 the ANPD restricted Meta's use of Brazilians' data for AI training on exactly these grounds. Map your data, choose the basis, keep records.",
        },
        {
          q: "What will PL 2338/2023 change?",
          a: "The Senate text bans excessive-risk uses, adds duties for high-risk AI (impact assessments, governance, human oversight), creates a national system (SIA) coordinated by the ANPD, and sets penalties up to BRL 50M / 2% of turnover. The risk logic closely follows the EU AI Act.",
        },
        {
          q: "Do I need a lawyer?",
          a: "For typical SaaS — no: the LGPD duties are process and documents, doable with templates. A lawyer makes sense for credit/employment scoring, sensitive data and when PL 2338/2023 is enacted.",
        },
      ],
      cta: {
        title: "Cover Brazil in one evening",
        text: "Run the free check first — see your LGPD obligations and the PL 2338/2023 exposure. Then take the kit: fill in the templates following the instructions.",
        primaryLabel: "Brazil LGPD+AI Kit — R$549",
        primaryHref: "/pay/pt/",
        checkerLabel: "Free check",
        telegramNote: "We track AI-law changes daily —",
        telegramLabel: "Telegram digest",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("lgpd-brasil", "en"),
        { href: "/tools/deadline-calculator", label: "Deadline calculator" },
        { href: "/tools/chatbot-disclosure", label: "Chatbot disclosure generator" },
      ],
      disclaimer:
        "This page provides general information, not legal advice. Dates and requirements are current as of December 2026; verify the current LGPD wording and PL 2338/2023 status before making decisions.",
    },
    meta: {
      title: "Brazil LGPD for AI + PL 2338/2023 status: checklist for providers",
      description:
        "Brazil: LGPD enforced by the ANPD (fines up to 2%, BRL 50M cap), Art. 20 automated-decision review, AI training legal bases; PL 2338/2023 in the Chamber. Checklist and templates in English.",
    },
  },

  "mexico-datos": {
    data: {
      badge: "Updated: December 2026 · new LFPDPPP (DOF 20.03.2025)",
      title: "Mexico's new data protection regime: what AI products must do",
      subtitle:
        "An English map of Mexico's new LFPDPPP — in force from 21.03.2025, with supervision moved from the dissolved INAI to the Secretaría Anticorrupción y Buen Gobierno and fines up to 320,000 UMA — plus what it means for AI training and automated decisions.",
      ogImage: "/og/og-default.png",
      sections: [
        {
          h2: "Key dates",
          bullets: [
            "20.03.2025 — the new Ley Federal de Protección de Datos Personales en Posesión de Sujetos Privados (LFPDPPP) was published in the DOF.",
            "21.03.2025 — the new regime is in force, replacing the 2010 law; INAI is dissolved and supervision moved to the Secretaría Anticorrupción y Buen Gobierno.",
            "Always — ARCO rights (access, rectification, cancellation, opposition) and the right to oppose automated processing with legal or significant effects (Art. 26).",
            "No AI statute yet — Mexico has no AI-specific law; the LFPDPPP does not define AI. Data rules are the practical AI-compliance layer.",
          ],
        },
        {
          h2: "What to do right now",
          bullets: [
            "Refresh your aviso de privacidad to the new law's wording and cover AI use of personal data.",
            "Add the Art. 26 opposition route: people may oppose automated processing that produces legal effects or significantly affects them — offer a manual alternative.",
            "Keep AI training within the purposes stated in the privacy notice; a different purpose requires fresh consent.",
            "Designate the person or department that handles ARCO requests and check the statutory response deadlines.",
            "Map security measures and accountability records — the new regime keeps the principles (lawfulness, purpose limitation, loyalty, quality, proportionality) and adds teeth.",
          ],
        },
        {
          h2: "Liability",
          paragraphs: [
            "Administrative fines run up to 320,000 UMA (roughly MX$36 million) and up to double for violations involving sensitive data, plus public reprimands. Mexico has no AI-specific law — but automated-decision opposition and purpose limits make data protection the enforcement path for AI products.",
          ],
        },
        {
          h2: "How RegKit helps",
          paragraphs: [
            "The Mexico Data+AI Kit (MX$2,490) is a self-service document package: privacy notice template aligned with the new LFPDPPP, Art. 26 automated-processing opposition process, AI-purpose consent addendum, ARCO request templates and a security-measures checklist. Word/PDF + Excel, 2–4 hours to complete, one-company license.",
          ],
        },
      ],
      faq: [
        {
          q: "What changed in Mexico in 2025?",
          a: "The new LFPDPPP (DOF 20.03.2025, in force from 21.03.2025) replaced the 2010 law, INAI was dissolved (constitutional reform of December 2024) and supervision moved to the Secretaría Anticorrupción y Buen Gobierno. Sanctions are counted in UMA instead of the minimum wage.",
        },
        {
          q: "Does Mexico regulate AI?",
          a: "Not by a dedicated statute — there is no AI law and the LFPDPPP does not define AI. But the new law's Art. 26 (opposition to automated processing with legal or significant effects) and purpose limits cover AI products in practice.",
        },
        {
          q: "Can I train AI on personal data in Mexico?",
          a: "Yes, if the use fits the purposes stated in the privacy notice; a different purpose requires fresh consent unless a statutory exception applies. Document the basis and keep the notice current.",
        },
        {
          q: "What are the fines?",
          a: "Up to 320,000 UMA (roughly MX$36M), up to double for sensitive-data violations, plus public warnings — enforced by the Secretaría Anticorrupción y Buen Gobierno.",
        },
        {
          q: "Do I need a lawyer?",
          a: "For typical products — no: the duties are notice, processes and records, doable with templates. A lawyer makes sense for sensitive data at scale and for sector-specific rules (finance, health).",
        },
      ],
      cta: {
        title: "Get Mexico-ready in one evening",
        text: "Run the free check first — see your LFPDPPP obligations mapped to your answers. Then take the kit: fill in the templates following the instructions.",
        primaryLabel: "Mexico Data+AI Kit — MX$2,490",
        primaryHref: "/pay/es/",
        checkerLabel: "Free check",
        telegramNote: "We track AI-law changes daily —",
        telegramLabel: "Telegram digest",
      },
      seeAlso: [
        ...siblingJurisdictionLinks("mexico-datos", "en"),
        { href: "/tools/chatbot-disclosure", label: "Chatbot disclosure generator" },
        { href: "/tools/deadline-calculator", label: "Deadline calculator" },
      ],
      disclaimer:
        "This page provides general information, not legal advice. Dates and requirements are current as of December 2026; verify the current wording of the new LFPDPPP before making decisions.",
    },
    meta: {
      title: "Mexico LFPDPPP 2025: new data regime — AI duties, ARCO, fines",
      description:
        "Mexico's new LFPDPPP in force from 21.03.2025: INAI dissolved, Secretaría Anticorrupción enforces, fines up to 320,000 UMA, Art. 26 automated-processing opposition, AI training within notice purposes. Checklist in English.",
    },
  },
};

export default pages;
