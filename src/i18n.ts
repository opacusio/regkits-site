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
        "Answer a short questionnaire and get an indicative map of your obligations under the EU AI Act, Vietnam's AI Law and PDPL, or Russia's 243-FZ — with a risk verdict, deadlines and recommended next steps.",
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
          "A personalised PDF built on your answers: the complete obligations map, a deadline calendar tied to your launch date and a ready action plan for your team. The report includes a coupon for the full kit — it effectively pays for itself.",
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
          desc: "Marking rules for AI content enter into force on 01.03.2027 — until that date marking is a user's right, not an obligation. Draft amendments are already under discussion — prepare your marking mechanics in advance.",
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
        text: "Violations of 152-FZ requirements entail administrative liability: fines for missing consents, policy defects and failure to notify Roskomnadzor. From 01.03.2027 AI content marking becomes mandatory — building marking mechanics early reduces enforcement risk.",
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
  },
};

// ---------------------------------------------------------------------------
// Tiếng Việt
// ---------------------------------------------------------------------------

const vi: Dictionary = {
  ui: {
    langLabel: "Ngôn ngữ",
    free: "Miễn phí",
    hero: {
      badge: "Tự đánh giá miễn phí",
      title: "Kiểm tra tuân thủ AI của bạn trong 5 phút",
      subtitle:
        "Trả lời một bảng câu hỏi ngắn và nhận bản đồ sơ bộ về nghĩa vụ của bạn theo EU AI Act, Luật AI và PDPL của Việt Nam, hoặc Luật 243-FZ của Nga — kèm đánh giá rủi ro, thời hạn và các bước tiếp theo nên làm.",
      trust: "Không cần đăng ký. Câu trả lời của bạn không rời khỏi trình duyệt.",
    },
    steps: {
      jurisdiction: "Pháp lý",
      quiz: "Câu hỏi",
      result: "Kết quả",
    },
    jurisdictionCards: {
      eu: {
        name: "EU AI Act",
        laws: "Quy định (EU) 2024/1689",
        desc: "Dành cho tổ chức xây dựng hoặc sử dụng AI tại EU: phân loại rủi ro, nghĩa vụ minh bạch và mức phạt lên đến 7% doanh thu toàn cầu.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
      vn: {
        name: "Luật AI Việt Nam + PDPL",
        laws: "Luật 134/2025/QH15 · PDPL 91/2025/QH15",
        desc: "Dành cho nhà cung cấp và bên triển khai hệ thống AI tại Việt Nam: phân loại rủi ro trước khi ra mắt và quy tắc dữ liệu cá nhân dựa trên đồng ý.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
      ru: {
        name: "Nga 243-FZ",
        laws: "243-FZ · 152-FZ",
        desc: "Dành cho doanh nghiệp làm việc với AI tại Nga: gắn nhãn nội dung AI từ 01.03.2027, chế độ pháp lý thử nghiệm và nghĩa vụ dữ liệu theo 152-FZ.",
        start: "Bắt đầu",
        more: "Tìm hiểu thêm",
      },
    },
    quiz: {
      progressOf: "Câu hỏi {n}/{total}",
      back: "Quay lại",
      next: "Tiếp theo",
      seeResults: "Xem kết quả",
      selectHint: "Chọn một phương án để tiếp tục.",
    },
    result: {
      title: "Bức tranh tuân thủ của bạn",
      riskLevelLabel: "Đánh giá rủi ro",
      meter: { minimal: "Tối thiểu", limited: "Giới hạn", high: "Cao" },
      obligationsTitle: "Nghĩa vụ áp dụng",
      stepsTitle: "Các bước tiếp theo nên làm",
      chipNow: "Áp dụng ngay",
      chipFrom: "Từ",
      priorityBadge: "Ưu tiên",
      ctaTitle: "Sẵn sàng đi sâu hơn?",
      ctaPrimary: "Nhận bộ tài liệu tuân thủ — {price}",
      ctaSecondary: "Liên hệ với chúng tôi",
      restart: "Làm lại từ đầu",
      print: "In / Lưu PDF",
      tripwire: {
        badge: "Tiện ích trả phí",
        title: "Báo cáo cá nhân đầy đủ (PDF)",
        text:
          "PDF cá nhân dựa trên câu trả lời của bạn: bản đồ nghĩa vụ đầy đủ, lịch thời hạn gắn với ngày ra mắt sản phẩm và kế hoạch hành động sẵn cho nhóm. Báo cáo kèm mã giảm giá cho bộ kit — về cơ bản tự hoàn vốn.",
        btn: "Đặt báo cáo — {price}",
      },
      email: {
        title: "Nhận kết quả này dạng PDF kèm lịch thời hạn?",
        placeholder: "ban@congty.vn",
        button: "Gửi tôi báo cáo + lịch",
        note:
          "Chỉ khi bạn đồng ý: câu trả lời không rời khỏi trình duyệt — chúng tôi chỉ nhận email và mức rủi ro.",
        success: "Xong — báo cáo sẽ tới hộp thư trong khoảng 1 ngày làm việc.",
        fallback: "Muốn viết trực tiếp? Liên hệ chúng tôi",
      },
      telegram: "Chúng tôi theo dõi thay đổi luật AI hằng ngày — bản tin ngắn, không spam:",
    },
    telegramLabel: "Bản tin Telegram",
    footer:
      "Công cụ này cung cấp thông tin chung, không phải tư vấn pháp lý. © 2026 AI Compliance Checker.",
  },

  quiz: {
    eu: {
      questions: {
        role: {
          text: "Tổ chức của bạn tự xây dựng/phát triển hệ thống AI, hay chủ yếu mua và sử dụng/triển khai chúng?",
          options: {
            build: "Chúng tôi xây dựng / cung cấp hệ thống AI",
            deploy: "Chúng tôi mua và sử dụng / triển khai chúng",
            both: "Cả hai",
            unsure: VI_OPTS.unsure,
          },
        },
        ml: {
          text: "Hệ thống AI của bạn có sử dụng máy học hoặc tạo nội dung dựa trên LLM không (ví dụ: chatbot, công cụ tạo nội dung, tạo hình ảnh, mô hình phân tích/ML)?",
          options: VI_OPTS,
        },
        euUsers: {
          text: "Có người dùng hoặc khách hàng tại EU tương tác với hệ thống AI của bạn không?",
          options: VI_OPTS,
        },
        highRiskArea: {
          text: "Có trường hợp sử dụng AI nào thuộc các lĩnh vực sau không: việc làm (sàng lọc CV, quyết định thăng chức), giáo dục (chấm điểm, tuyển sinh), chấm điểm tín dụng hoặc định giá bảo hiểm, hạ tầng thiết yếu, nhận diện sinh trắc học, hỗ trợ thực thi pháp luật, nhập cư/tỵ nạn?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        chatbots: {
          text: "Bạn có vận hành chatbot trên website, ứng dụng hoặc kênh nhắn tin không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        content: {
          text: "Bạn có công bố hình ảnh, video, âm thanh hoặc văn bản do AI tạo ra cho công chúng (marketing, mạng xã hội) không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        staffUse: {
          text: "Nhân viên của bạn có sử dụng công cụ AI (ChatGPT, Copilot, v.v.) trong công việc không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        gpai: {
          text: "Bạn có tích hợp các mô hình AI đa năng (GPAI) của bên thứ ba (OpenAI, Google, Anthropic, v.v.) không?",
          options: VI_OPTS,
        },
      },
    },
    vn: {
      questions: {
        role: {
          text: "Bạn có cung cấp hệ thống AI ra thị trường hoặc triển khai hệ thống AI tại Việt Nam không (của riêng bạn hoặc của bên thứ ba)?",
          options: {
            provide: "Chúng tôi cung cấp hệ thống AI ra thị trường",
            deploy: "Chúng tôi triển khai hệ thống AI (của mình hoặc của bên thứ ba)",
            both: "Cả hai",
            no: "Không / chưa",
          },
        },
        timing: {
          text: "Hệ thống AI của bạn đã vận hành trước ngày 01.03.2026, hay ra mắt sau ngày này?",
          options: {
            before: "Đã vận hành trước 01.03.2026",
            after: "Ra mắt sau 01.03.2026",
          },
        },
        content: {
          text: "Hệ thống của bạn có bao gồm chatbot, nội dung do AI tạo, deepfake hoặc hệ thống gợi ý (recommendation) không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        sensitiveArea: {
          text: "Hệ thống có thể được sử dụng trong các lĩnh vực như tín dụng, việc làm, giáo dục, y tế hoặc dịch vụ công không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        pdata: {
          text: "Bạn có thu thập dữ liệu cá nhân của người tại Việt Nam không (khách hàng, người truy cập website, người dùng ứng dụng)?",
          options: VI_OPTS,
        },
        sensitive: {
          text: "Bạn có xử lý dữ liệu nhạy cảm không (sức khỏe, sinh trắc học, vị trí, tài chính, dữ liệu hành vi trực tuyến)?",
          options: VI_OPTS,
        },
      },
    },
    ru: {
      questions: {
        use: {
          text: "Công ty của bạn có sử dụng hệ thống AI không (chatbot, tạo nội dung, phân tích ML)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no, plan: VI_OPTS.plan },
        },
        aicontent: {
          text: "Bạn có tạo nội dung bằng AI cho ấn phẩm, quảng cáo hoặc tài liệu không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        pdata: {
          text: "Bạn có xử lý dữ liệu cá nhân của khách hàng hoặc nhân viên không (bao gồm website có biểu mẫu)?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        deploy: {
          text: "Bạn có kế hoạch đưa AI vào sản phẩm hoặc dịch vụ dành cho khách hàng không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no },
        },
        epr: {
          text: "Bạn có biết những hệ thống nào của mình có thể thuộc chế độ pháp lý thử nghiệm (EPR) không?",
          options: { yes: VI_OPTS.yes, no: VI_OPTS.no, unknown: VI_OPTS.unknown },
        },
      },
    },
  },

  results: {
    eu: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo Quy định (EU) 2024/1689 (EU AI Act).",
      verdicts: {
        high: {
          label: "Có khả năng rủi ro cao (Phụ lục III)",
          detail:
            "Trường hợp sử dụng AI của bạn thuộc các lĩnh vực rủi ro cao Phụ lục III (việc làm, giáo dục, tín dụng/bảo hiểm, hạ tầng thiết yếu, sinh trắc học, thực thi pháp luật, nhập cư). Theo AI Omnibus (Quy định 2026/1744), nghĩa vụ rủi ro cao áp dụng từ 02.12.2027 (hệ thống gắn trong Phụ lục I — từ 02.08.2028): yêu cầu quản trị rủi ro, quản trị dữ liệu, ghi nhật ký, giám sát của con người và đánh giá phù hợp.",
        },
        limited: {
          label: "Rủi ro giới hạn (yêu cầu minh bạch)",
          detail:
            "Bạn tương tác với người dùng qua chatbot hoặc công bố nội dung do AI tạo. Nghĩa vụ minh bạch theo Điều 50 áp dụng: người dùng phải được thông báo rằng họ đang trò chuyện với AI, và nội dung do AI tạo phải được gắn nhãn.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố rủi ro cao hay nghĩa vụ minh bạch trong câu trả lời của bạn. Nghĩa vụ cơ bản vẫn áp dụng với mọi tổ chức: năng lực về AI (Điều 4) và lệnh cấm các thực hành bị cấm (Điều 5).",
        },
      },
      obligations: {
        literacy: {
          title: "Điều 4 — Năng lực về AI: đào tạo nhân viên",
          desc: "Đào tạo nhân viên về AI là bắt buộc và áp dụng từ 02.02.2025 — đảm bảo mọi người vận hành hoặc giám sát AI thay mặt bạn có đủ kỹ năng và hiểu biết cần thiết.",
        },
        prohibited: {
          title: "Điều 5 — Rà soát các thực hành bị cấm",
          desc: "Từ 02.02.2025, các hành vi sau bị cấm: chấm điểm xã hội, nhận diện cảm xúc tại nơi làm việc hoặc trong giáo dục, phòng ngừa tội phạm dự đoán, thu thập hình ảnh khuôn mặt hàng loạt không chọn lọc, và AI thao túng hoặc bóc lột. Rà soát từng trường hợp sử dụng theo danh sách này.",
        },
        transparency: {
          title: "Điều 50 — Minh bạch cho chatbot và nội dung AI",
          desc: "Từ 02.08.2026: chatbot phải thông báo cho người dùng rằng họ đang trò chuyện với AI; hình ảnh, video, âm thanh và văn bản do AI tạo phải được gắn nhãn; deepfake phải được đánh dấu.",
        },
        gpai: {
          title: "Nghĩa vụ của nhà cung cấp GPAI",
          desc: "Từ 02.08.2025, nhà cung cấp mô hình AI đa năng phải duy trì tài liệu kỹ thuật, chính sách liên quan đến bản quyền và tóm tắt dữ liệu huấn luyện, đồng thời phối hợp với bên triển khai phía sau.",
        },
      },
      fines: {
        title: "Mức phạt theo EU AI Act",
        text: "Lên đến 35 triệu euro hoặc 7% doanh thu toàn cầu đối với các thực hành bị cấm; lên đến 15 triệu euro hoặc 3% đối với hầu hết các vi phạm khác. Mức trần thấp hơn áp dụng cho doanh nghiệp vừa và nhỏ (SME) và nhà cung cấp nhỏ.",
      },
      note: {
        title: "Cập nhật liên tục",
        text: "AI Omnibus (Quy định 2026/1744) đã đẩy các thời hạn rủi ro cao sang 02.12.2027 (Phụ lục III) và 02.08.2028 (Phụ lục I), đồng thời bổ sung một thực hành bị cấm mới từ 02.12.2026. Đăng ký nhận cập nhật để theo dõi thay đổi trước khi hoàn thiện kế hoạch tuân thủ.",
      },
      steps: [
        "Lập danh mục mọi hệ thống AI bạn xây dựng hoặc sử dụng, và chỉ định người phụ trách cho từng hệ thống.",
        "Rà soát từng trường hợp sử dụng theo danh sách thực hành bị cấm tại Điều 5 và lưu hồ sơ kiểm tra.",
        "Nếu bạn vận hành chatbot hoặc công bố nội dung do AI tạo, bổ sung thông báo AI và gắn nhãn nội dung (Điều 50).",
        "Nếu áp dụng Phụ lục III, thực hiện đánh giá khoảng cách với các yêu cầu rủi ro cao (quản trị rủi ro, quản trị dữ liệu, ghi nhật ký, giám sát của con người, đánh giá phù hợp) trước 02.12.2027 — thời hạn đã được dời theo AI Omnibus.",
        "Tổ chức đào tạo năng lực về AI (Điều 4) và lưu hồ sơ hoàn thành.",
      ],
    },
    vn: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo Luật AI 134/2025/QH15 của Việt Nam (hiệu lực từ 01.03.2026 — luật AI toàn diện đầu tiên tại Đông Nam Á), PDPL 91/2025/QH15 và Luật Công nghiệp công nghệ số 71/2025/QH15.",
      verdicts: {
        high: {
          label: "Có khả năng rủi ro cao",
          detail:
            "Hệ thống của bạn có thể được sử dụng trong tín dụng, việc làm, giáo dục, y tế hoặc dịch vụ công. Theo Luật AI, nhà cung cấp và bên triển khai phải phân loại hệ thống theo mức độ rủi ro, thông báo cho cơ quan quản lý đối với hệ thống rủi ro trung bình và cao, và đáp ứng yêu cầu phù hợp theo Luật Công nghiệp công nghệ số đối với AI rủi ro cao.",
        },
        limited: {
          label: "Rủi ro giới hạn (yêu cầu minh bạch)",
          detail:
            "Hệ thống của bạn có chatbot, nội dung do AI tạo, deepfake hoặc hệ thống gợi ý. Luật AI yêu cầu công khai chatbot và gắn nhãn deepfake/nội dung do AI tạo.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố rủi ro cao trong câu trả lời của bạn. Nghĩa vụ cơ bản theo Luật AI vẫn áp dụng: phân loại rủi ro trước khi ra mắt và minh bạch khi bổ sung chatbot hoặc nội dung AI sau này.",
        },
      },
      obligations: {
        classifyNew: {
          title: "Luật AI — phân loại theo mức rủi ro trước khi ra mắt",
          desc: "Theo Luật AI 134/2025/QH15 (hiệu lực 01.03.2026), nhà cung cấp và bên triển khai phải phân loại hệ thống AI theo mức độ rủi ro trước khi ra mắt. Hệ thống rủi ro trung bình và cao phải được thông báo cho cơ quan quản lý.",
        },
        classifyExisting: {
          title: "Luật AI — phân loại hệ thống đang vận hành trước 01.03.2027",
          desc: "Hệ thống đã vận hành trước 01.03.2026 có thời gian chuyển tiếp: hoàn tất phân loại rủi ro và thông báo cho cơ quan quản lý trước 01.03.2027.",
        },
        transparency: {
          title: "Luật AI — công khai chatbot và gắn nhãn nội dung",
          desc: "Chatbot phải thông báo rằng người dùng đang trò chuyện với AI; deepfake và nội dung do AI tạo phải được gắn nhãn. Áp dụng ngay.",
        },
        dti: {
          title: "Luật Công nghiệp công nghệ số 71/2025/QH15 — phù hợp cho AI rủi ro cao",
          desc: "Từ 01.01.2026, hệ thống AI rủi ro cao phải đáp ứng yêu cầu phù hợp theo Luật Công nghiệp công nghệ số.",
        },
        pdpl: {
          title: "PDPL 91/2025/QH15 — đồng ý, đánh giá tác động và quyền của chủ thể dữ liệu",
          desc: "Hiệu lực 01.01.2026: đồng ý là căn cứ pháp lý chính (không có căn cứ lợi ích hợp pháp rộng). Yêu cầu đánh giá tác động. Chủ thể dữ liệu có 11 quyền — xác nhận yêu cầu trong 2 ngày làm việc và phản hồi nội dung trong 7-10 ngày làm việc. Cơ quan thực thi: Bộ Công an (A05). Tổ chức nước ngoài xử lý dữ liệu của người tại Việt Nam với khối lượng lớn phải bổ nhiệm đầu mối liên hệ tại Việt Nam.",
        },
        sensitive: {
          title: "PDPL — đồng ý rõ ràng cho dữ liệu nhạy cảm",
          desc: "Dữ liệu nhạy cảm (sức khỏe, sinh trắc học, vị trí, tài chính, hành vi trực tuyến) yêu cầu đồng ý rõ ràng. Nghị định 356/2025/NĐ-CP bổ sung dữ liệu hành vi trực tuyến, hình ảnh giấy tờ tùy thân và thông tin đăng nhập vào nhóm dữ liệu nhạy cảm.",
        },
      },
      fines: {
        title: "Rủi ro bị xử phạt",
        text: "Vi phạm Luật AI và PDPL có thể dẫn đến xử phạt hành chính, bao gồm tiền phạt, tạm ngừng hệ thống hoặc dịch vụ và các biện pháp chế tài khác. Bộ Công an (A05) chủ trì thực thi cùng các cơ quan quản lý ngành.",
      },
      note: {
        title: "Văn bản hướng dẫn",
        text: "Nghị định 142/2026/NĐ-CP đã được ban hành ngày 30/4/2026 (hiệu lực từ 01/5/2026). Theo dõi các hướng dẫn tiếp theo khi được công bố — biểu mẫu phân loại và thông báo có thể được cập nhật. Đăng ký nhận cập nhật.",
      },
      steps: [
        "Phân loại mọi hệ thống AI theo mức độ rủi ro — trước khi ra mắt với hệ thống mới, trước 01.03.2027 với hệ thống đang vận hành.",
        "Thông báo cho cơ quan quản lý về hệ thống rủi ro trung bình và cao, lưu hồ sơ phân loại.",
        "Cập nhật thông báo quyền riêng tư và luồng đồng ý để đồng ý là căn cứ pháp lý chính theo PDPL.",
        "Chuẩn bị đánh giá tác động và quy trình xử lý quyền chủ thể dữ liệu: xác nhận trong 2 ngày làm việc, phản hồi trong 7-10 ngày làm việc.",
        "Nếu xử lý dữ liệu nhạy cảm, triển khai đồng ý rõ ràng — bao gồm dữ liệu hành vi trực tuyến, hình ảnh giấy tờ tùy thân và thông tin đăng nhập.",
      ],
    },
    ru: {
      intro:
        "Dựa trên câu trả lời của bạn, đây là định vị sơ bộ của bạn theo Luật liên bang số 243-FZ về trí tuệ nhân tạo (thông qua 26.07.2026) và Luật liên bang số 152-FZ về dữ liệu cá nhân.",
      verdicts: {
        high: {
          label: "Có khả năng rủi ro cao",
          detail:
            "Đưa AI vào sản phẩm hoặc dịch vụ cho khách hàng kết hợp với xử lý dữ liệu cá nhân đồng nghĩa với áp dụng toàn bộ yêu cầu của 152-FZ, cần kiểm tra khả năng áp dụng chế độ pháp lý thử nghiệm (EPR) và chuẩn bị gắn nhãn nội dung AI trước 01.03.2027.",
        },
        limited: {
          label: "Rủi ro giới hạn (yêu cầu minh bạch)",
          detail:
            "Bạn tạo nội dung AI hoặc dự kiến sản phẩm AI cho khách hàng. Quy định gắn nhãn nội dung AI (Điều 9, luật 243-FZ) có hiệu lực từ 01.03.2027 — trước ngày này, gắn nhãn là quyền của người dùng chứ không phải nghĩa vụ.",
        },
        minimal: {
          label: "Rủi ro tối thiểu",
          detail:
            "Không phát hiện yếu tố yêu cầu nâng cao trong câu trả lời của bạn. Nghĩa vụ chính liên quan đến 152-FZ khi xử lý dữ liệu cá nhân; đào tạo nhân viên về AI là thực hành được khuyến nghị.",
        },
      },
      obligations: {
        fz152: {
          title: "152-FZ — dữ liệu cá nhân",
          desc: "Luật áp dụng đầy đủ: sự đồng ý của chủ thể dữ liệu, thông báo cho Roskomnadzor (đưa vào sổ đăng ký bên xử lý), nội địa hóa cơ sở dữ liệu của công dân Nga và chính sách xử lý dữ liệu cá nhân cập nhật.",
        },
        marking: {
          title: "243-FZ Điều 9 — gắn nhãn nội dung AI",
          desc: "Quy định gắn nhãn nội dung AI có hiệu lực từ 01.03.2027 — trước ngày này, gắn nhãn là quyền của người dùng chứ không phải nghĩa vụ. Dự án sửa đổi đang được thảo luận — hãy chuẩn bị sẵn cơ chế gắn nhãn.",
        },
        epr: {
          title: "EPR — chế độ pháp lý thử nghiệm",
          desc: "Chế độ thử nghiệm (EPR) cho AI được thiết lập bằng văn bản của Chính phủ. Kiểm tra xem sản phẩm của bạn có thuộc EPR hiện hành nào không và theo dõi các chế độ mới.",
        },
        training: {
          title: "Đào tạo nhân viên về làm việc với AI",
          desc: "Đào tạo nhân viên làm việc với AI là thực hành được khuyến nghị: giảm rủi ro sai sót và rò rỉ, đồng thời giúp đội ngũ sẵn sàng cho việc gắn nhãn nội dung AI.",
        },
      },
      fines: {
        title: "Rủi ro bị xử phạt",
        text: "Vi phạm yêu cầu của 152-FZ làm phát sinh trách nhiệm hành chính: phạt vì thiếu sự đồng ý, chính sách không đầy đủ hoặc không thông báo cho Roskomnadzor. Từ 01.03.2027, gắn nhãn nội dung AI trở thành bắt buộc — xây dựng cơ chế gắn nhãn sớm giúp giảm rủi ro bị xử lý.",
      },
      note: {
        title: "Điểm cộng đáng chú ý",
        text: "Chuẩn bị kỹ cho việc gắn nhãn tạo lợi thế uy tín: minh bạch về việc sử dụng AI làm tăng niềm tin của khách hàng và đối tác.",
      },
      steps: [
        "Lập danh mục các hệ thống AI và quy trình xử lý dữ liệu cá nhân.",
        "Kiểm tra các chế độ pháp lý thử nghiệm (EPR) hiện hành và đánh giá khả năng áp dụng với sản phẩm của bạn.",
        "Chuẩn bị cơ chế gắn nhãn nội dung AI trước 01.03.2027 (Điều 9, luật 243-FZ).",
        "Cập nhật chính sách xử lý dữ liệu cá nhân, biểu mẫu đồng ý và thông báo cho Roskomnadzor.",
        "Triển khai đào tạo nhân viên về làm việc với AI và lưu kết quả.",
      ],
    },
  },
};

// ---------------------------------------------------------------------------
// Русский
// ---------------------------------------------------------------------------

const ru: Dictionary = {
  ui: {
    langLabel: "Язык",
    free: "Бесплатно",
    hero: {
      badge: "Бесплатная самопроверка",
      title: "Проверьте соответствие требованиям к ИИ за 5 минут",
      subtitle:
        "Ответьте на короткую анкету и получите ориентировочную карту ваших обязанностей по EU AI Act, закону Вьетнама об ИИ и PDPL или закону 243-ФЗ — с оценкой риска, сроками и рекомендуемыми шагами.",
      trust: "Без регистрации. Ваши ответы не покидают браузер.",
    },
    steps: {
      jurisdiction: "Юрисдикция",
      quiz: "Анкета",
      result: "Результат",
    },
    jurisdictionCards: {
      eu: {
        name: "EU AI Act",
        laws: "Регламент (ЕС) 2024/1689",
        desc: "Для организаций, которые создают или используют ИИ в ЕС: классы риска, требования прозрачности и штрафы до 7% мирового оборота.",
        start: "Начать",
        more: "Подробнее",
      },
      vn: {
        name: "Закон Вьетнама об ИИ + PDPL",
        laws: "Закон 134/2025/QH15 · PDPL 91/2025/QH15",
        desc: "Для поставщиков и пользователей ИИ-систем во Вьетнаме: классификация рисков до запуска и правила работы с персональными данными на основе согласия.",
        start: "Начать",
        more: "Подробнее",
      },
      ru: {
        name: "Россия, 243-ФЗ",
        laws: "243-ФЗ · 152-ФЗ",
        desc: "Для компаний, работающих с ИИ в России: маркировка ИИ-контента с 01.03.2027, экспериментальные правовые режимы и требования 152-ФЗ.",
        start: "Начать",
        more: "Подробнее",
      },
    },
    quiz: {
      progressOf: "Вопрос {n} из {total}",
      back: "Назад",
      next: "Далее",
      seeResults: "Показать результат",
      selectHint: "Выберите один вариант, чтобы продолжить.",
    },
    result: {
      title: "Ваш профиль соответствия",
      riskLevelLabel: "Оценка риска",
      meter: { minimal: "Минимальный", limited: "Ограниченный", high: "Высокий" },
      obligationsTitle: "Применимые требования",
      stepsTitle: "Рекомендуемые следующие шаги",
      chipNow: "Действует сейчас",
      chipFrom: "С",
      priorityBadge: "Приоритет",
      ctaTitle: "Готовы двигаться дальше?",
      ctaPrimary: "Получить комплект документов — {price}",
      ctaSecondary: "Обсудить с нами",
      restart: "Пройти заново",
      print: "Печать / Сохранить в PDF",
      tripwire: {
        badge: "Платное дополнение",
        title: "Полный персональный отчёт (PDF)",
        text:
          "Персональный PDF по вашим ответам: полная карта обязанностей, календарь дедлайнов, привязанный к дате запуска, и готовый план действий для команды. Внутри — купон на полный кит: отчёт фактически окупается.",
        btn: "Заказать отчёт — {price}",
      },
      email: {
        title: "Прислать этот результат PDF-ом с календарём дедлайнов?",
        placeholder: "you@company.ru",
        button: "Отправить мне отчёт + календарь",
        note:
          "Только с вашего согласия: ответы остаются в браузере — нам уходит лишь e-mail и уровень риска.",
        success: "Готово — отчёт придёт на почту в течение ~1 рабочего дня.",
        fallback: "Удобнее написать напрямую? Пишите нам",
      },
      telegram: "Мы ежедневно отслеживаем изменения законов об ИИ — короткий дайджест, без спама:",
    },
    telegramLabel: "Telegram-дайджест",
    footer:
      "Этот инструмент предоставляет общую информацию и не является юридической консультацией. © 2026 AI Compliance Checker.",
  },

  quiz: {
    eu: {
      questions: {
        role: {
          text: "Ваша организация самостоятельно разрабатывает ИИ-системы или в основном покупает и использует/внедряет их?",
          options: {
            build: "Мы разрабатываем / предоставляем ИИ-системы",
            deploy: "Мы покупаем и используем / внедряем их",
            both: "И то и другое",
            unsure: RU_OPTS.unsure,
          },
        },
        ml: {
          text: "Используют ли ваши ИИ-системы машинное обучение или генерацию на основе LLM (например, чат-боты, генераторы контента, генераторы изображений, аналитические/ML-модели)?",
          options: RU_OPTS,
        },
        euUsers: {
          text: "Взаимодействуют ли с вашими ИИ-системами пользователи или клиенты, находящиеся в ЕС?",
          options: RU_OPTS,
        },
        highRiskArea: {
          text: "Используется ли ИИ в следующих областях: занятость (скрининг резюме, решения о повышении), образование (оценка знаний, приём), кредитный скоринг или страховое ценообразование, критическая инфраструктура, биометрическая идентификация, поддержка правоохранительных органов, миграция/убежище?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no },
        },
        chatbots: {
          text: "Работают ли на вашем сайте, в приложениях или мессенджерах чат-боты?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no },
        },
        content: {
          text: "Публикуете ли вы созданные ИИ изображения, видео, аудио или тексты для публики (маркетинг, соцсети)?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no },
        },
        staffUse: {
          text: "Используют ли ваши сотрудники ИИ-инструменты (ChatGPT, Copilot и т. п.) в работе?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no },
        },
        gpai: {
          text: "Интегрируете ли вы сторонние ИИ-модели общего назначения (OpenAI, Google, Anthropic и т. п.)?",
          options: RU_OPTS,
        },
      },
    },
    vn: {
      questions: {
        role: {
          text: "Поставляете ли вы ИИ-системы на рынок или разворачиваете ИИ-системы во Вьетнаме (собственные или сторонние)?",
          options: {
            provide: "Мы поставляем ИИ-системы на рынок",
            deploy: "Мы разворачиваем ИИ-системы (свои или сторонние)",
            both: "И то и другое",
            no: "Нет / пока нет",
          },
        },
        timing: {
          text: "Ваши ИИ-системы уже работают до 01.03.2026 или будут запущены после этой даты?",
          options: {
            before: "Уже работают до 01.03.2026",
            after: "Запуск после 01.03.2026",
          },
        },
        content: {
          text: "Включают ли ваши системы чат-ботов, ИИ-контент, дипфейки или рекомендательные системы?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no },
        },
        sensitiveArea: {
          text: "Может ли система использоваться в таких областях, как кредитование, занятость, образование, здравоохранение или государственные услуги?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no },
        },
        pdata: {
          text: "Собираете ли вы персональные данные людей, находящихся во Вьетнаме (клиенты, посетители сайта, пользователи приложения)?",
          options: RU_OPTS,
        },
        sensitive: {
          text: "Обрабатываете ли вы чувствительные данные (здоровье, биометрия, геолокация, финансовые данные, данные о поведении в интернете)?",
          options: RU_OPTS,
        },
      },
    },
    ru: {
      questions: {
        use: {
          text: "Использует ли ваша компания ИИ-системы (чат-боты, генерация контента, ML-аналитика)?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no, plan: RU_OPTS.plan },
        },
        aicontent: {
          text: "Создаёте ли вы ИИ-контент для публикаций, рекламы или документов?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no },
        },
        pdata: {
          text: "Обрабатываете ли персональные данные клиентов или сотрудников (включая сайты с формами)?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no },
        },
        deploy: {
          text: "Планируете ли внедрение ИИ в продуктах или сервисах для клиентов?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no },
        },
        epr: {
          text: "Известно ли вам, какие из ваших систем могут попасть в экспериментальный правовой режим (ЭПР)?",
          options: { yes: RU_OPTS.yes, no: RU_OPTS.no, unknown: RU_OPTS.unknown },
        },
      },
    },
  },

  results: {
    eu: {
      intro:
        "Исходя из ваших ответов, вот ориентировочная позиция вашей организации по Регламенту (ЕС) 2024/1689 (EU AI Act).",
      verdicts: {
        high: {
          label: "Вероятно, высокий риск (Приложение III)",
          detail:
            "Ваше применение ИИ относится к областям высокого риска Приложения III (занятость, образование, кредитование/страхование, критическая инфраструктура, биометрия, правоохранительные органы, миграция). По AI Omnibus (Регламент 2026/1744) требования к системам высокого риска применяются с 02.12.2027 (встроенные системы Приложения I — с 02.08.2028): необходимы управление рисками, управление данными, логирование, человеческий контроль и оценка соответствия.",
        },
        limited: {
          label: "Ограниченный риск (требуется прозрачность)",
          detail:
            "Вы взаимодействуете с пользователями через чат-ботов или публикуете ИИ-контент. Применяются требования прозрачности по статье 50: пользователи должны быть уведомлены, что общаются с ИИ, а ИИ-контент должен маркироваться.",
        },
        minimal: {
          label: "Минимальный риск",
          detail:
            "В ваших ответах не выявлено триггеров высокого риска или требований прозрачности. Базовые обязательства всё равно действуют для всех: ИИ-грамотность (ст. 4) и запрет запрещённых практик (ст. 5).",
        },
      },
      obligations: {
        literacy: {
          title: "Ст. 4 — ИИ-грамотность: обучение сотрудников",
          desc: "Обучение сотрудников работе с ИИ обязательно и применяется с 02.02.2025 — убедитесь, что все, кто работает с ИИ или контролирует его от вашего имени, обладают необходимыми навыками и пониманием.",
        },
        prohibited: {
          title: "Ст. 5 — Проверка запрещённых практик",
          desc: "С 02.02.2025 запрещены: социальный скоринг, распознавание эмоций на рабочем месте и в образовании, предиктивная полиция, неселективный сбор изображений лиц, манипулятивный или эксплуатирующий ИИ. Проверьте каждый сценарий использования по этому списку.",
        },
        transparency: {
          title: "Ст. 50 — Прозрачность чат-ботов и ИИ-контента",
          desc: "С 02.08.2026: чат-боты должны сообщать пользователям, что они общаются с ИИ; созданные ИИ изображения, видео, аудио и тексты должны маркироваться; дипфейки должны помечаться.",
        },
        gpai: {
          title: "Обязанности провайдеров GPAI",
          desc: "С 02.08.2025 провайдеры ИИ-моделей общего назначения обязаны вести техническую документацию, политики в сфере авторского права и сводки данных обучения, а также взаимодействовать с последующими пользователями (деплоерами).",
        },
      },
      fines: {
        title: "Штрафы по EU AI Act",
        text: "До 35 млн евро или 7% мирового оборота за запрещённые практики; до 15 млн евро или 3% за большинство других нарушений. Для МСП и небольших провайдеров действуют пониженные лимиты.",
      },
      note: {
        title: "Следите за изменениями",
        text: "AI Omnibus (Регламент 2026/1744) перенёс сроки по системам высокого риска на 02.12.2027 (Приложение III) и 02.08.2028 (Приложение I) и добавил новую запрещённую практику с 02.12.2026. Подпишитесь на обновления, чтобы отслеживать изменения до финализации плана соответствия.",
      },
      steps: [
        "Составьте реестр всех ИИ-систем, которые вы создаёте или используете, и назначьте ответственного за каждую.",
        "Проверьте каждый сценарий использования по списку запрещённых практик (ст. 5) и зафиксируйте результат проверки.",
        "Если вы используете чат-ботов или публикуете ИИ-контент, добавьте уведомления об ИИ и маркировку контента (ст. 50).",
        "Если применимо Приложение III, проведите оценку разрыва с требованиями к системам высокого риска (управление рисками, управление данными, логирование, человеческий контроль, оценка соответствия) до 02.12.2027 — срок перенесён AI Omnibus.",
        "Проведите обучение сотрудников ИИ-грамотности (ст. 4) и сохраните записи о прохождении.",
      ],
    },
    vn: {
      intro:
        "Исходя из ваших ответов, вот ориентировочная позиция по закону Вьетнама об ИИ 134/2025/QH15 (вступил в силу 01.03.2026 — первый комплексный закон об ИИ в Юго-Восточной Азии), PDPL 91/2025/QH15 и закону о цифровых технологиях 71/2025/QH15.",
      verdicts: {
        high: {
          label: "Вероятно, высокий риск",
          detail:
            "Ваша система может использоваться в кредитовании, занятости, образовании, здравоохранении или государственных услугах. По закону об ИИ провайдеры и деплоеры обязаны классифицировать систему по уровню риска, уведомить регулятора для среднего и высокого риска и выполнить требования соответствия по закону о цифровых технологиях (DTI) для ИИ высокого риска.",
        },
        limited: {
          label: "Ограниченный риск (требуется прозрачность)",
          detail:
            "Ваши системы включают чат-ботов, ИИ-контент, дипфейки или рекомендательные системы. Закон об ИИ требует раскрытия использования чат-ботов и маркировки дипфейков и ИИ-контента.",
        },
        minimal: {
          label: "Минимальный риск",
          detail:
            "Триггеров повышенного риска в ваших ответах не выявлено. Базовые обязанности по закону об ИИ всё равно действуют: классификация перед запуском и прозрачность при добавлении чат-ботов или ИИ-контента.",
        },
      },
      obligations: {
        classifyNew: {
          title: "Закон об ИИ — классификация по уровню риска до запуска",
          desc: "По закону об ИИ 134/2025/QH15 (вступил в силу 01.03.2026) провайдеры и деплоеры обязаны классифицировать ИИ-системы по уровню риска до запуска. Системы среднего и высокого риска должны быть уведомлены регулятору.",
        },
        classifyExisting: {
          title: "Закон об ИИ — классифицировать существующие системы до 01.03.2027",
          desc: "Системы, уже работавшие до 01.03.2026, получают переходный период: завершите классификацию рисков и уведомление регулятора до 01.03.2027.",
        },
        transparency: {
          title: "Закон об ИИ — раскрытие чат-ботов и маркировка контента",
          desc: "Чат-боты должны сообщать, что пользователь общается с ИИ; дипфейки и ИИ-контент должны маркироваться. Действует сейчас.",
        },
        dti: {
          title: "Закон о цифровых технологиях 71/2025/QH15 — соответствие для ИИ высокого риска",
          desc: "С 01.01.2026 системы ИИ высокого риска должны соответствовать требованиям закона об индустрии цифровых технологий (DTI).",
        },
        pdpl: {
          title: "PDPL 91/2025/QH15 — согласия, оценки и права субъектов данных",
          desc: "С 01.01.2026: согласие — основное правовое основание (широкого основания «законный интерес» нет). Требуются оценки воздействия на защиту данных. Субъекты данных имеют 11 прав — подтверждение запроса в течение 2 рабочих дней, содержательный ответ в течение 7-10 рабочих дней. Контроль: Министерство общественной безопасности (A05). Иностранные организации, обрабатывающие данные жителей Вьетнама в значительном объёме, должны назначить локальный контакт.",
        },
        sensitive: {
          title: "PDPL — явное согласие на чувствительные данные",
          desc: "Чувствительные данные (здоровье, биометрия, геолокация, финансы, поведение в интернете) требуют явного согласия. Decree 356/2025/ND-CP добавляет данные о поведении в интернете, изображения документов, удостоверяющих личность, и учётные данные к чувствительным категориям.",
        },
      },
      fines: {
        title: "Контроль и ответственность",
        text: "За нарушения закона об ИИ и PDPL предусмотрены административные наказания, включая штрафы, приостановку работы систем или сервисов и иные меры. Контроль ведёт Министерство общественной безопасности (A05) совместно с отраслевыми регуляторами.",
      },
      note: {
        title: "Подзаконные акты",
        text: "Реализующий декрет 142/2026/NĐ-CP издан 30.04.2026 (в силе с 01.05.2026). Отслеживайте дальнейшие руководства — шаблоны классификации и формы уведомлений могут обновляться. Подпишитесь на обновления.",
      },
      steps: [
        "Классифицируйте каждую ИИ-систему по уровню риска — до запуска для новых, до 01.03.2027 для уже работающих.",
        "Уведомите регулятора о системах среднего и высокого риска и сохраните запись о классификации.",
        "Обновите политики и формы согласий, чтобы согласие стало основным правовым основанием по PDPL.",
        "Подготовьте оценки воздействия и процесс обработки прав субъектов: подтверждение за 2 рабочих дня, ответ за 7-10 рабочих дней.",
        "При обработке чувствительных данных внедрите явное согласие — включая данные о поведении в интернете, изображения документов и учётные данные.",
      ],
    },
    ru: {
      intro:
        "Исходя из ваших ответов, вот ориентировочная позиция вашей компании по Федеральному закону № 243-ФЗ об искусственном интеллекте (принят 26.07.2026) и Федеральному закону № 152-ФЗ о персональных данных.",
      verdicts: {
        high: {
          label: "Вероятно, повышенный риск",
          detail:
            "Внедрение ИИ в продукты или сервисы для клиентов в сочетании с обработкой персональных данных означает полный объём требований 152-ФЗ, необходимость проверить применимость ЭПР и подготовить маркировку ИИ-контента к 01.03.2027.",
        },
        limited: {
          label: "Ограниченный риск (требуется прозрачность)",
          detail:
            "Вы создаёте ИИ-контент или планируете клиентские ИИ-продукты. Нормы о маркировке ИИ-контента (ст. 9 243-ФЗ) вступают в силу 01.03.2027 — до этой даты маркировка является правом пользователя, а не обязанностью.",
        },
        minimal: {
          label: "Минимальный риск",
          detail:
            "Триггеров повышенных требований в ваших ответах не выявлено. Ключевые обязанности связаны с 152-ФЗ при обработке персональных данных; обучение сотрудников работе с ИИ — рекомендуемая практика.",
        },
      },
      obligations: {
        fz152: {
          title: "152-ФЗ — персональные данные",
          desc: "Закон действует в полном объёме: согласия субъектов, уведомление Роскомнадзора (включение в реестр операторов), локализация баз данных граждан РФ, актуальная политика обработки персональных данных.",
        },
        marking: {
          title: "243-ФЗ, ст. 9 — маркировка ИИ-контента",
          desc: "Нормы о маркировке ИИ-контента вступают в силу 01.03.2027 — до этой даты маркировка является правом пользователя, а не обязанностью. Проект о внесении поправок уже обсуждается — подготовьте механику маркировки заранее.",
        },
        epr: {
          title: "ЭПР — экспериментальные правовые режимы",
          desc: "ЭПР для ИИ устанавливаются актами Правительства. Проверьте, не попадает ли ваш продукт в действующие ЭПР, и отслеживайте новые режимы.",
        },
        training: {
          title: "Обучение сотрудников работе с ИИ",
          desc: "Обучение сотрудников работе с ИИ — рекомендуемая практика: снижает риски ошибок и утечек и готовит команду к маркировке ИИ-контента.",
        },
      },
      fines: {
        title: "Ответственность",
        text: "Нарушения требований 152-ФЗ влекут административную ответственность: штрафы за отсутствие согласий, дефекты политики и неуведомление Роскомнадзора. С 01.03.2027 маркировка ИИ-контента становится обязательной — заранее выстроенная механика маркировки снизит риск претензий.",
      },
      note: {
        title: "Приятный бонус",
        text: "Продуманная подготовка к маркировке даёт репутационное преимущество: прозрачность использования ИИ повышает доверие клиентов и партнёров.",
      },
      steps: [
        "Составьте реестр ИИ-систем и процессов обработки персональных данных.",
        "Проверьте действующие ЭПР и оцените применимость к вашему продукту.",
        "Подготовьте механику маркировки ИИ-контента до 01.03.2027 (ст. 9 243-ФЗ).",
        "Обновите политику обработки персональных данных, формы согласий и уведомление Роскомнадзора.",
        "Запустите обучение сотрудников работе с ИИ и зафиксируйте результаты.",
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
