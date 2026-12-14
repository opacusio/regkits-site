/**
 * Hand-rolled i18n: one dictionary object per language. en/ru/vi are hand-written
 * here; ko/ja/id/es/pt live in src/i18n-dicts/*.ts (full dictionaries translated
 * from the EN source). All UI text lives here — quiz questions, option labels,
 * obligations, verdicts, fines, next steps and chrome text. Default: English.
 */
import type { Dictionary, Lang } from "@/types";
import { ko } from "@/i18n-dicts/ko";
import { ja } from "@/i18n-dicts/ja";
import { id } from "@/i18n-dicts/id";
import { es } from "@/i18n-dicts/es";
import { pt } from "@/i18n-dicts/pt";
import { ru } from "@/i18n-dicts/ru";
import { vi } from "@/i18n-dicts/vi";

// ---------------------------------------------------------------------------
// Shared option labels, reused across questions of one language.
// ---------------------------------------------------------------------------

const EN_OPTS = {
  yes: "Yes",
  no: "No",
  unsure: "Not sure",
  unknown: "I don't know",
  plan: "Planning to",
};

const VI_OPTS = {
  yes: "Có",
  no: "Không",
  unsure: "Không chắc",
  unknown: "Không biết",
  plan: "Đang lên kế hoạch",
};

const RU_OPTS = {
  yes: "Да",
  no: "Нет",
  unsure: "Не уверен(а)",
  unknown: "Не знаю",
  plan: "Планируем",
};

// ---------------------------------------------------------------------------
// English (default)
// ---------------------------------------------------------------------------

const en: Dictionary = {
  ui: {
    langLabel: "Language",
    free: "Free",
    hero: {
      badge: "Free self-assessment",
      title: "Check your AI compliance in 5 minutes",
      subtitle:
        "Answer a short questionnaire and get an indicative map of your obligations under the EU AI Act, Korea's AI Basic Act, Japan's AI Promotion Act, Vietnam's AI Law and PDPL, Indonesia's PDP Law, Brazil's LGPD, Mexico's LFPDPPP or Russia's 243-FZ — with a risk verdict, deadlines and recommended next steps.",
      trust: "No sign-up required. Your answers never leave your browser.",
    },
    steps: {
      jurisdiction: "Jurisdiction",
      quiz: "Questionnaire",
      result: "Result",
    },
    jurisdictionCards: {
      eu: {
        name: "EU AI Act",
        laws: "Regulation (EU) 2024/1689",
        desc: "For organisations that build or use AI in the EU: risk classes, transparency duties and fines of up to 7% of global turnover.",
        start: "Start",
        more: "Learn more",
      },
      us: {
        name: "US State AI Laws",
        laws: "CO SB 26-189 · CA SB 942/SB 1000 · TX HB 149 · IL BIPA · NYC LL 144 · UT SB 149",
        desc: "For products serving US users: Colorado ADMT duties from 01.01.2027, California transparency rules, Texas prohibitions, Illinois biometrics and hiring laws, NYC bias audits.",
        start: "Start",
        more: "Learn more",
      },
      vn: {
        name: "Vietnam AI Law + PDPL",
        laws: "Law 134/2025/QH15 · PDPL 91/2025/QH15",
        desc: "For providers and deployers of AI systems in Vietnam: risk classification before launch and consent-first personal data rules.",
        start: "Start",
        more: "Learn more",
      },
      ru: {
        name: "Russia 243-FZ",
        laws: "243-FZ · 152-FZ",
        desc: "For companies working with AI in Russia: AI content marking from 01.03.2027, experimental legal regimes and 152-FZ data duties.",
        start: "Start",
        more: "Learn more",
      },
      kr: {
        name: "Korea AI Basic Act",
        laws: "Framework Act on AI (Law No. 20676) · PIPA",
        desc: "For providers and users of AI affecting users in Korea: high-impact AI duties, transparency and labeling, domestic agent rules — in force since 22.01.2026.",
        start: "Start",
        more: "Learn more",
      },
      jp: {
        name: "Japan AI + APPI",
        laws: "AI Promotion Act (Act No. 74 of 2025) · APPI",
        desc: "For teams building or using AI for Japan: the innovation-first AI Promotion Act, business guidelines and APPI duties for AI data.",
        start: "Start",
        more: "Learn more",
      },
      id: {
        name: "Indonesia PDP Law",
        laws: "Law 27/2022 · GR 33/2026",
        desc: "For providers processing personal data in Indonesia: PDP duties in force since 17.10.2024, GR 33/2026 from 16.01.2027, PSE registration and AI ethics rules.",
        start: "Start",
        more: "Learn more",
      },
      br: {
        name: "Brazil LGPD + AI bill",
        laws: "LGPD (Lei 13.709/2018) · PL 2338/2023",
        desc: "For companies serving Brazil: LGPD obligations enforced by the ANPD, automated-decision review and readiness for the AI bill PL 2338/2023.",
        start: "Start",
        more: "Learn more",
      },
      mx: {
        name: "Mexico Data + AI",
        laws: "LFPDPPP 2025 (DOF 20.03.2025)",
        desc: "For businesses processing personal data in Mexico: the new LFPDPPP regime in force from 21.03.2025, ARCO rights and automated-decision opposition.",
        start: "Start",
        more: "Learn more",
      },
    },
    quiz: {
      progressOf: "Question {n} of {total}",
      back: "Back",
      next: "Next",
      seeResults: "See results",
      selectHint: "Select one option to continue.",
    },
    result: {
      title: "Your compliance snapshot",
      riskLevelLabel: "Risk verdict",
      meter: { minimal: "Minimal", limited: "Limited", high: "High" },
      obligationsTitle: "Applicable obligations",
      stepsTitle: "Recommended next steps",
      chipNow: "Applies now",
      chipFrom: "From",
      priorityBadge: "Priority",
      ctaTitle: "Ready to go deeper?",
      ctaPrimary: "Get the compliance kit — {price}",
      ctaSecondary: "Talk to us",
      restart: "Start over",
      print: "Print / Save as PDF",
      tripwire: {
        badge: "Paid add-on",
        title: "Full personal report (PDF)",
        text:
          "A personalised PDF built on your checker outcome plus a short intake form (sent right after ordering): the complete obligations map, a deadline calendar tied to your launch date and a ready action plan for your team. The report includes a coupon for the full kit — it effectively pays for itself.",
        btn: "Order the report — {price}",
      },
      email: {
        title: "Want this result as a PDF with a deadlines calendar?",
        placeholder: "you@company.com",
        button: "Email me the report + calendar",
        note:
          "Opt-in only: your answers never leave your browser — we receive just your email and the result level.",
        success: "Done — the report will reach your inbox within ~1 business day.",
        fallback: "Prefer a direct email? Write to us",
      },
      telegram: "We track AI-law changes daily — short digest, no spam:",
    },
    telegramLabel: "Telegram digest",
    footer:
      "This tool provides general information, not legal advice. © 2026 AI Compliance Checker.",
  },

  quiz: {
    eu: {
      questions: {
        role: {
          text: "Does your organisation build/develop AI systems, or mainly buy and use/deploy them?",
          options: {
            build: "We build / provide AI systems",
            deploy: "We buy and use / deploy them",
            both: "Both",
            unsure: EN_OPTS.unsure,
          },
        },
        ml: {
          text: "Do your AI systems use machine learning or LLM-based generation (e.g. chatbots, content generators, image generators, analytics/ML models)?",
          options: EN_OPTS,
        },
        euUsers: {
          text: "Do users or customers located in the EU interact with your AI systems?",
          options: EN_OPTS,
        },
        highRiskArea: {
          text: "Is any AI use in these areas: employment (CV screening, promotion decisions), education (grading, admission), credit scoring or insurance pricing, critical infrastructure, biometric identification, law enforcement support, migration/asylum?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        chatbots: {
          text: "Do you operate chatbots on your website, apps or messengers?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        content: {
          text: "Do you publish AI-generated images, video, audio or texts for the public (marketing, social media)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        staffUse: {
          text: "Do your employees use AI tools (ChatGPT, Copilot, etc.) in their work?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        gpai: {
          text: "Do you integrate third-party general-purpose AI models (OpenAI, Google, Anthropic, etc.)?",
          options: EN_OPTS,
        },
      },
    },
    us: {
      questions: {
        usUsers: {
          text: "Do you offer your product or service to users, customers or employees located in the United States?",
          options: EN_OPTS,
        },
        biometrics: {
          text: "Do you collect biometric identifiers (face recognition, fingerprints, voiceprints) of applicants, employees or customers — face login, ID verification, biometric time clocks?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        hiring: {
          text: "Do you use AI or automated tools to screen, score or filter job applicants (CV ranking, video interview analysis, gamified tests)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        consequential: {
          text: "Do you use AI to make or materially influence decisions about people in employment, housing, lending/credit, insurance, education, healthcare or essential government services?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        chatbots: {
          text: "Do you operate chatbots or companion AI that interacts with consumers (customer support, mental-health-adjacent or emotionally expressive bots)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        genContent: {
          text: "Do you generate or distribute AI-generated content (images, video, audio, text) to users in California, or train/release generative models?",
          options: EN_OPTS,
        },
      },
    },
    vn: {
      questions: {
        role: {
          text: "Do you provide AI systems to the market or deploy AI systems in Vietnam (your own or third-party)?",
          options: {
            provide: "We provide AI systems to the market",
            deploy: "We deploy AI systems (our own or third-party)",
            both: "Both",
            no: "No / not yet",
          },
        },
        timing: {
          text: "Are your AI systems already operating before 01.03.2026, or launched after?",
          options: {
            before: "Already operating before 01.03.2026",
            after: "Launched / launching after 01.03.2026",
          },
        },
        content: {
          text: "Do your systems include chatbots, AI-generated content, deepfakes or recommendation engines?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        sensitiveArea: {
          text: "Could the system be used in areas like credit, employment, education, health, or public services?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        pdata: {
          text: "Do you collect personal data of people in Vietnam (customers, website visitors, app users)?",
          options: EN_OPTS,
        },
        sensitive: {
          text: "Do you process sensitive data (health, biometrics, location, financial, online behaviour data)?",
          options: EN_OPTS,
        },
      },
    },
    ru: {
      questions: {
        use: {
          text: "Does your company use AI systems (chatbots, content generation, ML analytics)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no, plan: EN_OPTS.plan },
        },
        aicontent: {
          text: "Do you create AI-generated content for publications, advertising or documents?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        pdata: {
          text: "Do you process personal data of clients or employees (including websites with forms)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        deploy: {
          text: "Do you plan to implement AI in products or services for clients?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        epr: {
          text: "Do you know which of your systems may fall under an experimental legal regime (EPR)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no, unknown: EN_OPTS.unknown },
        },
      },
    },
    kr: {
      questions: {
        role: {
          text: "Does your organisation build/develop AI systems, or mainly buy and use/deploy them?",
          options: {
            build: "We build / provide AI systems",
            deploy: "We buy and use / deploy them",
            both: "Both",
            unsure: EN_OPTS.unsure,
          },
        },
        krUsers: {
          text: "Do users or customers in South Korea interact with your AI products or services?",
          options: EN_OPTS,
        },
        highImpactArea: {
          text: "Is your AI used in areas the AI Basic Act treats as high-impact: healthcare, energy, transportation, hiring/employment, biometric analysis, or other areas named in the enforcement decree?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        genContent: {
          text: "Do you generate or publish AI-generated images, video, audio or text (including content that is hard to distinguish from human-made)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        chatbots: {
          text: "Do you operate generative AI or chatbots for users in Korea?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        noKrOffice: {
          text: "Does your company operate outside South Korea without a Korean office?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        bigModel: {
          text: "Do you train AI models with compute of 10^26 FLOPs or more, or operate large-scale AI services?",
          options: EN_OPTS,
        },
      },
    },
    jp: {
      questions: {
        role: {
          text: "Does your organisation build/develop AI systems, or mainly buy and use/deploy them?",
          options: {
            build: "We build / provide AI systems",
            deploy: "We buy and use / deploy them",
            both: "Both",
            unsure: EN_OPTS.unsure,
          },
        },
        jpUsers: {
          text: "Do users or customers in Japan interact with your AI products or services?",
          options: EN_OPTS,
        },
        pdata: {
          text: "Do you process personal data of people in Japan (customers, website visitors, app users) — including via AI?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        genContent: {
          text: "Do you generate or publish AI-generated images, video, audio or text?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        chatbots: {
          text: "Do you operate chatbots or generative AI services?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        autoDecisions: {
          text: "Do your systems make automated decisions with significant effects on people (scoring, pricing, hiring, blocking, access-determining recommendations)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
      },
    },
    id: {
      questions: {
        role: {
          text: "Does your organisation build/develop AI systems, or mainly buy and use/deploy them?",
          options: {
            build: "We build / provide AI systems",
            deploy: "We buy and use / deploy them",
            both: "Both",
            unsure: EN_OPTS.unsure,
          },
        },
        idUsers: {
          text: "Do users or customers in Indonesia interact with your AI products or services?",
          options: EN_OPTS,
        },
        pdata: {
          text: "Do you process personal data of people in Indonesia (customers, website visitors, app users)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        pse: {
          text: "Do you operate an electronic system for the Indonesian market (website, app, API)? If yes — is it registered as a PSE?",
          options: {
            yes: "Yes, registered as PSE",
            plan: "Operating, not registered yet",
            no: "No electronic system",
            unknown: "Not sure",
          },
        },
        autoDecisions: {
          text: "Do your systems make automated decisions or profiling with significant effects (scoring, pricing, access, moderation)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        aicontent: {
          text: "Do you generate or publish AI-generated content for the public?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
      },
    },
    br: {
      questions: {
        role: {
          text: "Does your organisation build/develop AI systems, or mainly buy and use/deploy them?",
          options: {
            build: "We build / provide AI systems",
            deploy: "We buy and use / deploy them",
            both: "Both",
            unsure: EN_OPTS.unsure,
          },
        },
        brUsers: {
          text: "Do users or customers in Brazil interact with your AI products or services?",
          options: EN_OPTS,
        },
        pdata: {
          text: "Do you process personal data of people in Brazil (customers, website visitors, app users)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        autoDecisions: {
          text: "Do your systems take automated decisions affecting people (credit, scoring, pricing, hiring, access, moderation)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        aitrain: {
          text: "Do you train or fine-tune AI models on personal data (yours or customers')?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        aiRiskyArea: {
          text: "Is AI used in areas the AI bill treats as high-risk: employment, credit, education, health, essential services, safety?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
      },
    },
    mx: {
      questions: {
        role: {
          text: "Does your organisation build/develop AI systems, or mainly buy and use/deploy them?",
          options: {
            build: "We build / provide AI systems",
            deploy: "We buy and use / deploy them",
            both: "Both",
            unsure: EN_OPTS.unsure,
          },
        },
        mxUsers: {
          text: "Do users or customers in Mexico interact with your AI products or services?",
          options: EN_OPTS,
        },
        pdata: {
          text: "Do you process personal data of people in Mexico (customers, website visitors, app users)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        autoDecisions: {
          text: "Do your systems carry out automated processing that produces legal effects or significantly affects people (scoring, pricing, access, blocking)?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        aitrain: {
          text: "Do you use personal data to train or run AI models?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
        notice: {
          text: "Do you have a privacy notice (aviso de privacidad) updated for AI use?",
          options: { yes: EN_OPTS.yes, no: EN_OPTS.no },
        },
      },
    },
  },

  results: {
    eu: {
      intro:
        "Based on your answers, here is your indicative position under Regulation (EU) 2024/1689 (the EU AI Act).",
      verdicts: {
        high: {
          label: "Likely High-Risk (Annex III)",
          detail:
            "Your AI use falls into Annex III high-risk areas (employment, education, credit/insurance, critical infrastructure, biometrics, law enforcement, migration). Under the AI Omnibus (Reg. 2026/1744), high-risk obligations apply from 02.12.2027 (Annex I embedded systems — from 02.08.2028): risk management, data governance, logging, human oversight and conformity assessment are required.",
        },
        limited: {
          label: "Limited-Risk (Transparency Required)",
          detail:
            "You interact with users through chatbots or publish AI-generated content. Transparency duties under Article 50 apply: users must be told when they talk to AI, and AI-generated content must be labeled.",
        },
        minimal: {
          label: "Minimal Risk",
          detail:
            "No high-risk or transparency triggers found in your answers. Basic obligations still apply to everyone: AI literacy (Art. 4) and the prohibited-practices ban (Art. 5).",
        },
      },
      obligations: {
        literacy: {
          title: "Art. 4 — AI literacy: staff training",
          desc: "Staff training on AI is mandatory and applies since 02.02.2025 — make sure everyone who operates or oversees AI on your behalf has the required skills and understanding.",
        },
        prohibited: {
          title: "Art. 5 — Prohibited practices check",
          desc: "Since 02.02.2025 the following are banned: social scoring, emotion recognition in the workplace or education, predictive policing, untargeted facial image scraping, and manipulative or exploitative AI. Review each use case against this list.",
        },
        transparency: {
          title: "Art. 50 — Transparency for chatbots and AI content",
          desc: "Since 02.08.2026: chatbots must tell users they are talking to AI; AI-generated images, video, audio and texts must be labeled; deepfakes must be marked.",
        },
        gpai: {
          title: "GPAI provider obligations",
          desc: "Since 02.08.2025, providers of general-purpose AI models must maintain technical documentation, copyright-related policies and training-data summaries, and cooperate with downstream deployers.",
        },
      },
      fines: {
        title: "Fines under the EU AI Act",
        text: "Up to €35M or 7% of global turnover for prohibited practices; up to €15M or 3% for most other violations. Lower caps apply to SMEs and small providers.",
      },
      note: {
        title: "Stay current",
        text: "The AI Omnibus (Reg. 2026/1744) moved high-risk deadlines to 02.12.2027 (Annex III) and 02.08.2028 (Annex I) and added a new prohibited practice from 02.12.2026. Subscribe to updates to track further changes before you finalise your compliance plan.",
      },
      steps: [
        "Inventory all AI systems you build or use, and assign an internal owner for each.",
        "Screen every use case against the Art. 5 prohibited-practices list and document the review.",
        "If you run chatbots or publish AI-generated content, add AI disclosures and content labels (Art. 50).",
        "If Annex III applies, run a gap assessment against high-risk requirements (risk management, data governance, logging, human oversight, conformity assessment) ahead of 02.12.2027 — the deadline postponed by the AI Omnibus.",
        "Deliver AI literacy training (Art. 4) and keep completion records.",
      ],
    },
    us: {
      intro:
        "Based on your answers, here is your indicative position under the leading US state AI laws: Colorado SB 26-189 (ADMT Act), the California transparency package, Texas TRAIGA, Illinois BIPA/AIVIA/HB 3773, NYC LL 144 and Utah SB 149.",
      verdicts: {
        high: {
          label: "Multiple State Duties Likely (High)",
          detail:
            "Biometric identifiers, AI-assisted hiring or consequential decisions put you in scope of Illinois BIPA, NYC LL 144, Illinois AIVIA/HB 3773 and the Colorado ADMT Act — the rules with real money at stake: private class actions and attorney-general penalties.",
        },
        limited: {
          label: "Limited-Risk (Transparency Duties)",
          detail:
            "Chatbots or AI-generated content trigger disclosure duties: Utah SB 149 (disclosure on request now), California provenance rules (SB 942/SB 1000 — since 02.08.2026) and, from 01.01.2027, the Colorado Chatbot Safety Act and California SB 243 chatbot duties.",
        },
        minimal: {
          label: "Minimal Risk (Good Practice)",
          detail:
            "No US state-law triggers found in your answers. Keep the inventory and re-run this check whenever you add an AI feature — state AI laws change every quarter (1,208 bills were introduced across states in 2025 alone).",
        },
      },
      obligations: {
        txScreen: {
          title: "Texas TRAIGA — prohibited-practices screen",
          desc: "Since 01.01.2026, AI must not be developed or deployed to incite self-harm or violence, encourage criminal acts, unlawfully discriminate, create deepfakes/CSAM of minors or infringe constitutional rights. The Texas AG enforces exclusively; a 60-day cure applies before penalties ($10,000–12,000 curable, $80,000–200,000 uncurable, $2,000–40,000 per day for continuing violations).",
        },
        bipa: {
          title: "Illinois BIPA — biometric consent and retention schedule",
          desc: "Written consent before collecting face/voice/fingerprint data, a public retention-and-deletion schedule, and no sale or profiting from biometric identifiers. Enforcement is by class action: $1,000 negligent / $5,000 reckless-intentional per violation, capped at one recovery per collection method after the 2024 amendment.",
        },
        aedt: {
          title: "NYC LL 144 — bias audit and notices for hiring AEDT",
          desc: "An independent bias audit at least once a year, a published results summary with audit dates, and candidate notice at least 10 business days before the tool is used (30 business days for existing employees in promotion uses), with an alternative process on request. DCWP penalties: $500 for a first violation, $500–1,500 for each subsequent one — every day is a separate violation.",
        },
        aivia: {
          title: "Illinois AI Video Interview Act — notice, explanation, consent",
          desc: "Before recording: explain how the AI evaluates the video and what characteristics it looks for, get consent, share recordings only with trained reviewers, and delete within 30 days of an applicant request. When AI screens applicants, Illinois reports applicant demographics to the state; civil penalties up to $1,000 per violation.",
        },
        il3773: {
          title: "Illinois HB 3773 — no discriminatory AI in employment",
          desc: "Since 01.01.2026, employers may not use AI (including proxy metrics) that discriminates in employment decisions, and must notify employees and applicants when AI is used. Keep records for 4 years; IDHR notice-content rules are being finalised.",
        },
        coAdmt: {
          title: "Colorado SB 26-189 (ADMT Act) — notices, disclosures, records",
          desc: "From 01.01.2027, if your ADMT materially influences consequential decisions (employment, housing, lending, insurance, education, healthcare, essential government services): developer documentation, point-of-interaction notice, plain-language explanation within 30 days after an adverse outcome, consumer rights to correct data and get human review, 3-year records. AG enforcement with a 60-day cure; final rules expected by 01.01.2027.",
        },
        caAdmt: {
          title: "California CPPA rules — ADMT notice and opt-out",
          desc: "From 01.01.2027 the CPPA ADMT regulations add a pre-use notice, an opt-out and access rights for significant automated decisions (inflation-adjusted fines up to $7,988 per intentional violation). Risk-assessment duties already apply since 01.01.2026.",
        },
        utDisclosure: {
          title: "Utah SB 149 — disclose that users talk to AI",
          desc: "Since 2024/2025: on request, tell consumers they are interacting with AI; proactive disclosure is required for regulated occupations in high-risk interactions. Mental-health chatbots (HB 452) must disclose before use, after a 7-day gap and on request, and cannot sell identifiable health data or run targeted ads on user input. Penalties up to $2,500 per violation.",
        },
        chatbotSafety: {
          title: "Colorado Chatbot Safety Act + California SB 243 — minor safeguards",
          desc: "From 01.01.2027: chatbot operators must estimate user age, disclose AI interactions, protect teen users from sexually explicit content and simulated emotional dependence, run self-harm response protocols and stop posing as licensed professionals; California SB 243 adds companion-chatbot disclosures and crisis referrals.",
        },
        caTransparency: {
          title: "California SB 942/SB 1000 — provenance disclosures and detection tools",
          desc: "Since 02.08.2026 (SB 942 + AB 853; expanded by SB 1000 on 30.09.2026, which removed the 1M-user threshold): covered providers must supply provenance data for generated content, offer latent/manifest disclosures and provide a detection/verification interface. $5,000 per violation.",
        },
        ab2013: {
          title: "California AB 2013 — publish training-data documentation",
          desc: "Since 01.01.2026, developers of generative AI released on or after 01.01.2022 must post documentation of the training datasets (sources, whether personal data or copyrighted material is included, collection periods).",
        },
      },
      fines: {
        title: "Enforcement exposure in the US",
        text: "Illinois BIPA class actions: $1,000–$5,000 per person per violation. Texas TRAIGA: $10,000–$200,000 per violation (AG only, 60-day cure). California SB 942/SB 1000: $5,000 per violation. NYC LL 144: $500–$1,500 per violation, each day separate. Colorado: deceptive-trade-practice enforcement with a 60-day cure window.",
      },
      note: {
        title: "Rulemaking in motion",
        text: "Colorado AG final ADMT rules are expected by 01.01.2027, Illinois IDHR notice rules (Subpart J) are being re-filed, and a federal executive order (EO 14365) plus the xAI v. Weiser litigation are shaping the state-law landscape. Re-check this snapshot monthly.",
      },
      steps: [
        "Map your US footprint: where your users, applicants and employees are, and which regulated domains (hiring, lending, housing, insurance, education, healthcare) you touch.",
        "Screen biometric flows first — BIPA class actions are the largest litigation risk: add written consent, a retention schedule and stop any sale of biometric data.",
        "If you hire with AI: schedule the NYC LL 144 bias audit, add the 10-business-day notice and an alternative process, and check Illinois AIVIA consent flows and HB 3773 notice duties.",
        "Prepare the Colorado ADMT pack before 01.01.2027: point-of-interaction notice, adverse-outcome disclosure template, developer documentation requests, 3-year record retention.",
        "Add chatbot AI-disclosure (Utah on request now; Colorado teen safeguards from 01.01.2027) and California provenance/training-data documentation if you ship generative AI — then re-run this check quarterly.",
      ],
    },
    vn: {
      intro:
        "Based on your answers, here is your indicative position under Vietnam's AI Law 134/2025/QH15 (effective 01.03.2026 — the first comprehensive AI law in Southeast Asia), PDPL 91/2025/QH15 and the DTI Law 71/2025/QH15.",
      verdicts: {
        high: {
          label: "Likely High-Risk",
          detail:
            "Your system may be used in credit, employment, education, health or public services. Under the AI Law, providers and deployers must classify the system by risk level, notify the regulator for medium- and high-risk systems, and meet DTI Law conformity requirements for high-risk AI.",
        },
        limited: {
          label: "Limited-Risk (Transparency Required)",
          detail:
            "Your systems include chatbots, AI-generated content, deepfakes or recommendation engines. Chatbot disclosure and deepfake/content labeling are required under the AI Law.",
        },
        minimal: {
          label: "Minimal Risk",
          detail:
            "No elevated-risk triggers found in your answers. Basic AI Law duties still apply: risk classification before launch and transparency if you add chatbots or AI-generated content later.",
        },
      },
      obligations: {
        classifyNew: {
          title: "AI Law — classify systems by risk before launch",
          desc: "Under the AI Law 134/2025/QH15 (effective 01.03.2026), providers and deployers must classify AI systems by risk level before launch. Medium- and high-risk systems must be notified to the regulator.",
        },
        classifyExisting: {
          title: "AI Law — classify existing systems by 01.03.2027",
          desc: "Systems already in operation before 01.03.2026 have a grace period: complete risk classification and regulator notification by 01.03.2027.",
        },
        transparency: {
          title: "AI Law — chatbot disclosure and content labeling",
          desc: "Chatbots must disclose that users are talking to AI; deepfakes and AI-generated content must be labeled. Applies now.",
        },
        dti: {
          title: "DTI Law 71/2025/QH15 — conformity for high-risk AI",
          desc: "From 01.01.2026, high-risk AI systems must meet conformity requirements under the Digital Technology Industry Law.",
        },
        pdpl: {
          title: "PDPL 91/2025/QH15 — consent, assessments and data subject rights",
          desc: "Effective 01.01.2026: consent is the primary legal basis (no broad legitimate interest). Impact assessments are required. Data subjects have 11 rights — acknowledge requests within 2 working days and respond substantively within 7-10 working days. Enforcement: Ministry of Public Security (A05). Foreign organisations processing data of people in Vietnam at scale must appoint a local contact point.",
        },
        sensitive: {
          title: "PDPL — explicit consent for sensitive data",
          desc: "Sensitive data (health, biometrics, location, financial, online behaviour data) requires explicit consent. Decree 356/2025/ND-CP adds online behaviour data, ID document images and account credentials to the sensitive categories.",
        },
      },
      fines: {
        title: "Enforcement exposure",
        text: "Administrative penalties apply for violations of the AI Law and PDPL, including fines, suspension of systems or services, and other enforcement measures. Enforcement is led by the Ministry of Public Security (A05) together with sectoral regulators.",
      },
      note: {
        title: "Implementing guidance",
        text: "Implementing Decree 142/2026/ND-CP was issued on 30.04.2026 (effective 01.05.2026). Track further guidance as it is published — classification templates and notification forms may be updated. Subscribe to updates.",
      },
      steps: [
        "Classify every AI system by risk level — before launch for new systems, by 01.03.2027 for systems already operating.",
        "Notify medium- and high-risk systems to the regulator and keep the classification record.",
        "Update privacy notices and consent flows so consent is the primary legal basis under the PDPL.",
        "Prepare impact assessments and a process for data subject rights: acknowledge within 2 working days, respond within 7-10 working days.",
        "If you process sensitive data, implement explicit consent — including for online behaviour data, ID document images and account credentials.",
      ],
    },
    ru: {
      intro:
        "Based on your answers, here is your indicative position under Federal Law No. 243-FZ on Artificial Intelligence (adopted 26.07.2026) and Federal Law No. 152-FZ on personal data.",
      verdicts: {
        high: {
          label: "Likely High-Risk",
          detail:
            "Implementing AI in client-facing products or services combined with personal data processing means the full scope of 152-FZ applies, an experimental legal regime (EPR) applicability check, and preparing AI content marking ahead of 01.03.2027.",
        },
        limited: {
          label: "Limited-Risk (Transparency Required)",
          detail:
            "You create AI content or plan client-facing AI products. Marking rules for AI content (Art. 9 of 243-FZ) enter into force on 01.03.2027 — until that date, marking is a user's right, not an obligation.",
        },
        minimal: {
          label: "Minimal Risk",
          detail:
            "No elevated-requirement triggers found in your answers. Key duties relate to 152-FZ if personal data is processed; staff AI training is a recommended practice.",
        },
      },
      obligations: {
        fz152: {
          title: "152-FZ — personal data",
          desc: "The law applies in full: data subject consents, notification to Roskomnadzor (operator registry), localisation of databases of RF citizens, and a current personal data processing policy.",
        },
        marking: {
          title: "243-FZ Art. 9 — AI content marking",
          desc: "Marking rules for AI content enter into force on 01.03.2027 — until that date marking is a user's right, not an obligation. A draft amendment bill (No. 131978-8) has already been submitted to the State Duma — prepare your marking mechanics in advance.",
        },
        epr: {
          title: "EPR — experimental legal regimes",
          desc: "EPRs for AI are established by Government acts. Check whether your product falls under existing EPRs and monitor new regimes.",
        },
        training: {
          title: "Staff AI training",
          desc: "Training staff to work with AI is a recommended practice: it reduces the risk of errors and leaks and prepares the team for AI content marking.",
        },
      },
      fines: {
        title: "Enforcement exposure",
        text: "Violations of 152-FZ requirements entail administrative liability: fines for missing consents, policy defects and failure to notify Roskomnadzor. From 01.03.2027, platforms with more than 500,000 daily users from Russia must provide an AI-content marking capability, while marking itself remains a user's right; it becomes mandatory for large foundational model developers only if draft bill No. 131978-8 is adopted — building marking mechanics early reduces enforcement risk.",
      },
      note: {
        title: "A welcome bonus",
        text: "Thoughtful preparation for marking gives a reputational advantage: transparency about AI use increases trust among clients and partners.",
      },
      steps: [
        "Build a register of AI systems and personal data processing processes.",
        "Check existing EPRs and assess whether they apply to your product.",
        "Prepare AI content marking mechanics before 01.03.2027 (Art. 9 of 243-FZ).",
        "Update the personal data processing policy, consent forms and Roskomnadzor notification.",
        "Launch staff AI training and record completion.",
      ],
    },
    kr: {
      intro:
        "Based on your answers, here is your indicative position under Korea's AI Basic Act (Framework Act on the Development of AI and Establishment of a Trust Base, Law No. 20676 — in force since 22.01.2026).",
      verdicts: {
        high: {
          label: "Likely High-Impact AI",
          detail:
            "Your AI is used in an area the Act treats as high-impact (healthcare, energy, transportation, hiring, biometrics and others named in the enforcement decree). From deployment you must run safety and reliability measures: meaningful explanation of results, a user-protection plan, human oversight, documentation and a fundamental-rights impact assessment.",
        },
        limited: {
          label: "Limited-Risk (Transparency & Labeling)",
          detail:
            "You interact with users through generative AI or publish AI-generated content. The Act requires advance notice that AI is used, and clear identification of AI-generated content — including content that is hard to distinguish from human-made.",
        },
        minimal: {
          label: "Minimal Risk",
          detail:
            "No high-impact or transparency triggers in your answers. Basic duties still apply: an up-to-date AI inventory, cooperation with government measures, and monitoring of the enforcement decree and MSIT guidelines.",
        },
      },
      obligations: {
        notice: {
          title: "Advance notice of AI use (Art. 31)",
          desc: "Providers of generative and high-impact AI must tell users in advance that the product or service uses AI. The notification must be clear and placed where users actually see it.",
        },
        labeling: {
          title: "AI-generated content labeling",
          desc: "When AI-generated sound, image or video is hard to distinguish from human-made content, you must clearly notify users — and, where required, apply machine-readable marking of generative AI output.",
        },
        highImpact: {
          title: "High-impact AI assessment & safety measures",
          desc: "Before deploying AI in a high-impact area, self-assess the impact (you may ask MSIT to assess). Then maintain: meaningful explanation of results and criteria, a training-data summary, a user-protection plan, human oversight and documentation.",
        },
        agent: {
          title: "Domestic agent (국내대리인)",
          desc: "Foreign businesses without a Korean office must appoint a domestic representative if they exceed thresholds: total revenue over KRW 1 trillion, AI service revenue over KRW 10 billion, or more than 1 million average daily users in Korea.",
        },
        safety: {
          title: "High-performance AI risk management",
          desc: "Systems trained with compute of 10^26 FLOPs or more may need a risk-management plan and user-protection measures, with results reported to MSIT.",
        },
      },
      fines: {
        title: "Fines under the AI Basic Act",
        text: "Administrative fines of up to KRW 30 million for failing to notify users, not appointing a domestic agent, or ignoring corrective orders. Fines are imposed after a one-year grace period (from January 2027) — fix the basics now.",
      },
      note: {
        title: "Why act now",
        text: "The Act is in force since 22.01.2026 and the enforcement decree fills in the high-impact list and thresholds. Being documented and self-assessed is the cheapest protection while MSIT and PIPC publish the detailed guidelines.",
      },
      steps: [
        "List every AI system and service you provide to or that affects users in Korea, with an internal owner.",
        "Check each use case against the high-impact areas (healthcare, energy, transportation, hiring, biometrics) and record the assessment.",
        "Add advance AI-use notices and AI-content labels to generative features (Art. 31).",
        "If you have no Korean office and serve Korea at scale, check the domestic-agent thresholds and appoint one if needed.",
        "Set up a light monitoring routine for MSIT guidelines and enforcement-decree updates.",
      ],
    },
    jp: {
      intro:
        "Based on your answers, here is your indicative position under Japan's AI Promotion Act (Act No. 74 of 2025, effective 04.06.2025) and the APPI.",
      verdicts: {
        high: {
          label: "Elevated — APPI focus",
          detail:
            "You process personal data in Japan and your systems make significant automated decisions. The AI Promotion Act itself has no penalties, but the APPI applies in full: purpose limits, disclosure of retained data and careful handling of automated decisions. Document both layers.",
        },
        limited: {
          label: "Limited-Risk (Soft Transparency)",
          detail:
            "You use generative AI with users in Japan. The AI Promotion Act asks businesses to cooperate with government measures; the AI Guidelines for Business set soft transparency practices — tell users about AI use and label AI content where feasible.",
        },
        minimal: {
          label: "Minimal Risk",
          detail:
            "No APPI or transparency triggers in your answers. Keep basic hygiene: an AI inventory, staff guidance and monitoring of the forthcoming Basic AI Plan.",
        },
      },
      obligations: {
        act74: {
          title: "Act No. 74 — duty to cooperate",
          desc: "Businesses are expected to make reasonable efforts to cooperate with government AI measures. There are no penalties, but public naming is possible for significant rights infringements — cooperation and documentation are reputational protection.",
        },
        guidelines: {
          title: "AI Guidelines for Business (soft law)",
          desc: "The government's cross-sector guidelines define governance practices: an AI policy, use-case review, risk assessment and transparency. They are voluntary — but they are the reference regulators and courts look at.",
        },
        appi: {
          title: "APPI — personal data in AI",
          desc: "Processing personal data via AI requires a lawful purpose, notice, security measures, breach reporting to the PPC, and disclosure/correction rights. For training, prefer anonymized or pseudonymously processed data and document the basis.",
        },
        transparency: {
          title: "Soft transparency for AI content",
          desc: "Tell users when they interact with AI and label AI-generated content where practical — aligned with the AI Guidelines for Business.",
        },
      },
      fines: {
        title: "Enforcement exposure",
        text: "The AI Promotion Act has no fines. The APPI does: PPC orders, published enforcement and criminal liability for database theft or misuse. Publicity of infringements is itself a business risk in Japan.",
      },
      note: {
        title: "What changes next",
        text: "The government is finalising the Basic AI Plan and updating the AI Guidelines for Business. Japan will stay innovation-first — build a light documented governance layer and review it as the Plan lands.",
      },
      steps: [
        "Keep an inventory of AI systems and uses, with owners.",
        "Update your privacy policy and notices to cover AI processing of personal data (APPI).",
        "Adopt the AI Guidelines for Business self-assessment and keep the record.",
        "Add soft AI disclosures and content labels for generative features.",
        "Track the Basic AI Plan and PPC guidance; refresh your policy when they change.",
      ],
    },
    id: {
      intro:
        "Based on your answers, here is your indicative position under Indonesia's PDP Law (Law 27/2022, in force since 17.10.2024), its implementing regulation GR 33/2026 and PSE registration rules.",
      verdicts: {
        high: {
          label: "High-Risk (PDP)",
          detail:
            "You process personal data and run automated decisions or profiling with significant effects. Data subjects may object to solely automated decisions (Art. 10), and GR 33/2026 adds detail on DPIAs, DPOs and impact assessments for new technologies — AI is explicitly named.",
        },
        limited: {
          label: "Limited-Risk",
          detail:
            "You process personal data or publish AI-generated content. The PDP duties apply in full: lawful bases, notices, security, breach notification within 72 hours — and PSE registration if you operate an electronic system.",
        },
        minimal: {
          label: "Minimal Risk",
          detail:
            "No personal-data or transparency triggers found. Still check PSE registration for your site or app, and keep an eye on GR 33/2026 (effective 16.01.2027).",
        },
      },
      obligations: {
        pdp: {
          title: "PDP Law core duties",
          desc: "In force since 17.10.2024: lawful processing bases, privacy notices, data-subject rights (access, correction, deletion, objection), security measures and accountability. Extraterritorial — it covers processing outside Indonesia with legal effects in Indonesia.",
        },
        pse: {
          title: "PSE registration",
          desc: "Electronic system providers serving Indonesia must register as PSE (GR 71/2019 framework). Non-registration is enforced by blocking — check your registration status first.",
        },
        dpiadpo: {
          title: "DPIA & DPO",
          desc: "For large-scale or high-risk processing (GR 33/2026 names AI and machine learning as 'new technologies') run a data protection impact assessment and appoint a DPO where required.",
        },
        adm: {
          title: "Right to object to automated decisions (Art. 10)",
          desc: "Data subjects can reject decisions made solely by automated means, including profiling with legal or significant effects. Provide a human-review route and document it.",
        },
        breach: {
          title: "72-hour breach notification",
          desc: "Notify affected people and the authority within 72 hours of a breach being established with certainty — even one affected person must be notified. Prepare the template now.",
        },
        aiEthics: {
          title: "AI ethics (Circular SE 9/2023, voluntary)",
          desc: "Indonesia has no binding AI law; the Komdigi circular sets voluntary ethics principles. Following them is cheap reputation protection while binding rules are absent.",
        },
      },
      fines: {
        title: "Enforcement exposure",
        text: "Administrative fines up to 2% of annual revenue (gross receipts under GR 33/2026), plus warnings, suspension and deletion orders; criminal liability for unlawful disclosure and data theft. Enforcement is moving to the new supervisory authority.",
      },
      note: {
        title: "GR 33/2026 timeline",
        text: "The implementing regulation was promulgated on 16.07.2026 and takes effect on 16.01.2027 — build DPIA, DPO and breach templates before that date to avoid rework.",
      },
      steps: [
        "Map processing of Indonesian personal data and your lawful bases.",
        "Verify PSE registration for every electronic system serving Indonesia.",
        "Add the automated-decision objection route (Art. 10) to your processes.",
        "Prepare the 72-hour breach notification template and contact list.",
        "Draft a DPIA and appoint or review the DPO before GR 33/2026 applies.",
      ],
    },
    br: {
      intro:
        "Based on your answers, here is your indicative position under Brazil's LGPD (Lei 13.709/2018) and the pending AI bill PL 2338/2023.",
      verdicts: {
        high: {
          label: "High-Risk (LGPD)",
          detail:
            "You process personal data and make automated decisions affecting people. The LGPD gives the right to request review of decisions taken solely on automated processing (Art. 20) — and the ANPD already restricts AI training on personal data without a valid legal basis.",
        },
        limited: {
          label: "Limited-Risk",
          detail:
            "You process personal data, train on data or use AI in sensitive areas. LGPD principles, legal bases and ANPD enforcement apply today; PL 2338/2023 will add a risk-based AI layer when enacted.",
        },
        minimal: {
          label: "Minimal Risk",
          detail:
            "No personal-data triggers in your answers. Keep a clean AI inventory and monitor PL 2338/2023 progress in the Chamber of Deputies.",
        },
      },
      obligations: {
        lgpd: {
          title: "LGPD core duties",
          desc: "Legal bases for every processing, privacy notices, data-subject rights, security and incident measures, DPO (encarregado) where required. The ANPD enforces with sanctions since 01.08.2021.",
        },
        review: {
          title: "Art. 20 — review of automated decisions",
          desc: "People may request review of decisions taken solely on automated processing of their data (credit, scoring, access). Provide the route, criteria and a human reviewer — and document the outcomes.",
        },
        train: {
          title: "Legal basis for AI training",
          desc: "The ANPD has already restricted AI training on Brazilians' personal data without a valid legal basis (Meta case, 2024). Map your training data, choose the basis and keep records.",
        },
        pl2338: {
          title: "PL 2338/2023 readiness",
          desc: "The AI bill (approved by the Senate 10.12.2024) is in the Chamber of Deputies. Its Senate text follows the EU risk logic: bans, high-risk duties, impact assessments and a national system coordinated by the ANPD. Build once — map your EU AI Act work to Brazil.",
        },
        anpd: {
          title: "ANPD enforcement",
          desc: "Fines up to 2% of revenue capped at BRL 50M per infraction, public warnings, blocking and partial bans. ANPD guidance on AI is the direction of travel.",
        },
      },
      fines: {
        title: "Enforcement exposure",
        text: "LGPD sanctions are live: up to 2% of revenue (BRL 50M cap) per violation. The pending AI bill mirrors that scale for AI violations. Documentation is your main defense.",
      },
      note: {
        title: "Watch the Chamber vote",
        text: "As of late 2026 PL 2338/2023 awaits the rapporteur's report in a special committee. If you sell to Brazil, align your LGPD work with the bill's risk classes now — the overlap with the EU AI Act is large.",
      },
      steps: [
        "Map LGPD legal bases for every AI use, including training data.",
        "Implement the Art. 20 automated-decision review route with a named human reviewer.",
        "Refresh privacy notices to cover AI features and profiling.",
        "Register or confirm the encarregado (DPO) and ANPD contact channels.",
        "Run the Senate-text risk classification of your AI uses to pre-position for PL 2338/2023.",
      ],
    },
    mx: {
      intro:
        "Based on your answers, here is your indicative position under Mexico's new LFPDPPP (published in the DOF on 20.03.2025, in force from 21.03.2025).",
      verdicts: {
        high: {
          label: "High-Risk (LFPDPPP)",
          detail:
            "You process personal data and run automated processing with legal or significant effects. Data subjects may oppose such processing (Art. 26) — provide a human alternative and document it. The supervisor is the Secretaría Anticorrupción y Buen Gobierno (INAI is dissolved).",
        },
        limited: {
          label: "Limited-Risk",
          detail:
            "You process personal data or use personal data in AI. The new regime applies: principles, privacy notice, ARCO rights, security measures — and AI training must stay within the notice's purposes.",
        },
        minimal: {
          label: "Minimal Risk",
          detail:
            "No data triggers in your answers. Keep a clean inventory and check the new LFPDPPP's secondary rules as they roll out.",
        },
      },
      obligations: {
        lfpdppp: {
          title: "New LFPDPPP duties",
          desc: "In force from 21.03.2025: lawfulness, purpose limitation, consent, data quality, security measures and accountability. The 2010 law is abrogated — update your documents to the new wording.",
        },
        adm: {
          title: "Opposition to automated processing (Art. 26)",
          desc: "People may oppose automated processing that produces legal effects or significantly affects their interests, rights or freedoms. Offer a manual alternative and record objections.",
        },
        ainotice: {
          title: "AI training within notice purposes",
          desc: "Using personal data for AI training or deployment must fit the purposes stated in the privacy notice; a different purpose requires fresh consent. Update notices for AI features.",
        },
        arco: {
          title: "ARCO rights + designated contact",
          desc: "Access, rectification, cancellation and opposition requests must be answered within the statutory deadlines; appoint the person or department that handles them.",
        },
        regime: {
          title: "Sanctions under the new regime",
          desc: "The Secretaría Anticorrupción y Buen Gobierno enforces: administrative fines up to 320,000 UMA (roughly MX$36M), up to double for sensitive data, plus public warnings.",
        },
      },
      fines: {
        title: "Enforcement exposure",
        text: "Fines are counted in UMA (up to 320,000 UMA; sensitive-data violations up to double), with public reprimands. Mexico has no AI-specific law — data rules are the enforcement path.",
      },
      note: {
        title: "No AI law — yet",
        text: "Mexico has no AI statute; the LFPDPPP does not define AI. But automated-decision opposition and purpose limits make data protection the practical AI-compliance layer. Track the law's secondary provisions and the Secretariat's guidelines.",
      },
      steps: [
        "Refresh the aviso de privacidad to cover AI use and the new law's wording.",
        "Add the Art. 26 opposition route for automated processing with a manual alternative.",
        "Map AI training data to notice purposes; get fresh consent where purposes differ.",
        "Designate the ARCO request handler and check statutory response deadlines.",
        "Subscribe to updates on the Secretaría's guidelines and secondary provisions.",
      ],
    },
  },
};

// ---------------------------------------------------------------------------

/**
 * Every supported language ships a full dictionary: no EN fallback remains.
 * Landing content (why/risks/coverage) lives in src/content/why-risks*.ts.
 */
export const DICTIONARIES: Record<Lang, Dictionary> = {
  en,
  vi,
  ru,
  ko,
  ja,
  id,
  es,
  pt,
};

export const LANGS: readonly Lang[] = ["en", "vi", "ru", "ko", "ja", "id", "es", "pt"];

/**
 * Two-letter codes for the header language pills — all 8 locales stay visible
 * even on a narrow phone screen. Full native names live in LANG_LABELS and are
 * used as tooltips / aria-labels.
 */
export const LANG_SHORT: Record<Lang, string> = {
  en: "EN",
  vi: "VI",
  ru: "RU",
  ko: "KO",
  ja: "JA",
  id: "ID",
  es: "ES",
  pt: "PT",
};

/** Locale used for Intl date formatting on the printable result header. */
export const LOCALES: Record<Lang, string> = {
  en: "en-GB",
  vi: "vi-VN",
  ru: "ru-RU",
  ko: "ko-KR",
  ja: "ja-JP",
  id: "id-ID",
  es: "es-ES",
  pt: "pt-PT",
};

/** Native labels for the language switcher (constant across UI languages). */
export const LANG_LABELS: Record<Lang, string> = {
  en: "EN",
  vi: "Tiếng Việt",
  ru: "Русский",
  ko: "한국어",
  ja: "日本語",
  id: "Bahasa",
  es: "Español",
  pt: "Português",
};

/** Minimal template interpolation: replaces {token} placeholders. */
export function interpolate(template: string, vars: Record<string, string>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? "");
}
