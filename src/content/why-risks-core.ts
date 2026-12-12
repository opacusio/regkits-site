import type { Lang } from "@/types";

/**
 * Dataiku-style landing content for the start screen: WHY the kits are
 * needed now, WHAT the concrete risks are, and WHERE the rules apply.
 *
 * Facts (status as of December 2026, verified against primary sources):
 *  - EU AI Act: bans since Feb 2025; Article 50 transparency since 2 Aug 2026
 *    (Digital Omnibus kept that date); Annex III high-risk moved to 2 Dec 2027;
 *    fines €35M/7%, €15M/3%, €7.5M/1%.
 *  - South Korea AI Basic Act: in force since 22 Jan 2026; fines up to KRW 30M;
 *    ~1 year grace period before fines are imposed.
 *  - Vietnam: Luật AI 134/2025/QH15 in force 01/03/2026; Nghị định
 *    142/2026/NĐ-CP (mandatory AI-system classification) since 01/05/2026;
 *    PDPL 91/2025/QH15 since 01/01/2026.
 *  - Russia: 243-FZ AI-content labelling (prep deadline 01/03/2027, Art. 9);
 *    leak fines since 30/05/2025 (420-FZ): up to 15M ₽ and turnover-based
 *    1–3% of annual revenue for repeat leaks (cap 500M ₽).
 *  - Indonesia: PDP Law 27/2022 enforced since Oct 2024, fines up to 2% of
 *    annual revenue, implementing GR 33/2026.
 *  - Brazil: LGPD in force (2% of revenue, cap R$50M per infraction);
 *    PL 2338/2023 AI bill still pending in the Chamber of Deputies.
 *  - Japan: AI Promotion Act (2025) is soft law — no penalties.
 */

export interface WhyItem {
  title: string;
  text: string;
}

export interface RiskCard {
  title: string;
  points: string[];
}

export interface CoverageRow {
  country: string;
  law: string;
  status: string;
  fine: string;
}

export interface WhyRisksContent {
  why: { kicker: string; title: string; lead: string; items: WhyItem[] };
  risks: {
    kicker: string;
    title: string;
    lead: string;
    cards: RiskCard[];
    note: string;
  };
  coverage: {
    kicker: string;
    title: string;
    lead: string;
    /** Localized column headers for the coverage table. */
    cols: { country: string; law: string; status: string; fine: string };
    rows: CoverageRow[];
    footnote: string;
  };
  cta: { title: string; text: string; button: string; secondary: string };
}

// ---------------------------------------------------------------------------
// English (default, global/EU emphasis)
// ---------------------------------------------------------------------------

export const EN: WhyRisksContent = {
  why: {
    kicker: "Why this matters",
    title: "AI rules stopped being drafts — they are enforced now",
    lead: "Since 2025–2026, binding AI rules are in force on three continents at once. The window of \u201cwe'll deal with it later\u201d has closed: first audits, corrective orders and fines have already begun. Below is what changed and why a compact kit of documents removes most of the risk.",
    items: [
      {
        title: "The rules are already in force",
        text: "EU AI Act bans apply since February 2025, and since 2 August 2026 every chatbot in the EU must disclose it is a bot and AI content must be labelled. Korea's AI Basic Act took effect on 22 January 2026. Vietnam's AI Law (Luật AI 134/2025/QH15) applies since 1 March 2026, with its first implementing decree (142/2026) since 1 May 2026.",
      },
      {
        title: "Fines reach into turnover",
        text: "EU: up to €35M or 7% of global turnover for banned practices and €15M or 3% for most other breaches. Russia: repeat personal-data leaks cost 1–3% of annual revenue (420-FZ, effective 30 May 2025). Indonesia: up to 2% of annual revenue under the PDP Law.",
      },
      {
        title: "Documents became a sales asset",
        text: "Corporate clients, marketplaces and procurement questionnaires increasingly ask: \u201cWhat AI do you use, who supervises it, where is your policy?\u201d Without an AI inventory and disclosures, deals stall at the vendor-assessment stage.",
      },
      {
        title: "Small teams are accountable too",
        text: "Most duties fall on the deployer, not the model vendor. If AI runs on your website, in support, hiring or marketing — you are the one answering to regulators and clients. A kit lets a small team meet those duties in days, not months.",
      },
    ],
  },
  risks: {
    kicker: "Risks",
    title: "What happens to those who do nothing",
    lead: "Non-compliance is not a number on a dashboard — it is stopped deals, suspended services and press headlines. The concrete exposure:",
    cards: [
      {
        title: "Regulatory fines",
        points: [
          "EU: €35M / 7% turnover (banned practices), €15M / 3% (transparency, governance)",
          "Russia: leaks up to 15M ₽; repeat leaks — 1–3% of annual revenue, cap 500M ₽",
          "Korea: up to ₩30M per violation; Indonesia: up to 2% of annual revenue",
        ],
      },
      {
        title: "Orders, recalls and suspensions",
        points: [
          "EU market-surveillance authorities can withdraw a non-compliant system from the market",
          "Regulators order corrective action and can suspend services that pose a threat",
          "Repeated violations raise future fines and the level of scrutiny",
        ],
      },
      {
        title: "Lost deals and blocked partnerships",
        points: [
          "B2B vendor questionnaires now include AI and data-governance questions",
          "Without an AI inventory and policy you fail the vendor assessment",
          "Corporate clients require compliance documents before signing",
        ],
      },
      {
        title: "Reputation and trust",
        points: [
          "Undisclosed chatbots and unlabelled AI content erode user trust",
          "A personal-data leak without a 24-hour report becomes a news story",
          "One deepfake scandal can undo years of brand building",
        ],
      },
    ],
    note: "A kit does not make fines impossible — no document does. It removes the \u201cwe didn't know\u201d class of failures: inventory, policies, disclosures and deadlines are prepared before the inspector or the client asks.",
  },
  coverage: {
    kicker: "Where it applies",
    title: "Countries and laws in force",
    lead: "The same product can fall under several regimes at once — AI rules reach foreign businesses through users and clients.",
    cols: {
      country: "Country",
      law: "Law",
      status: "Status",
      fine: "Max fine",
    },
    rows: [
      {
        country: "European Union",
        law: "EU AI Act (Reg. 2024/1689)",
        status: "In force: bans since Feb 2025, transparency since 2 Aug 2026; high-risk from 2 Dec 2027",
        fine: "up to €35M / 7%",
      },
      {
        country: "South Korea",
        law: "AI Basic Act",
        status: "In force since 22 Jan 2026; grace period before fines until early 2027",
        fine: "up to ₩30M",
      },
      {
        country: "Vietnam",
        law: "Luật AI 134/2025/QH15 + PDPL 91/2025/QH15",
        status: "AI Law since 1 Mar 2026 (decree 142/2026 since 1 May 2026); PDPL since 1 Jan 2026",
        fine: "admin. fines; data trade banned",
      },
      {
        country: "Russia",
        law: "243-FZ (AI labels) + 152-FZ (personal data)",
        status: "AI labels due by 1 Mar 2027; leak fines active since 30 May 2025",
        fine: "up to 1–3% of revenue",
      },
      {
        country: "Indonesia",
        law: "PDP Law 27/2022 + GR 33/2026",
        status: "In force; enforcement since Oct 2024",
        fine: "up to 2% of revenue",
      },
      {
        country: "Brazil",
        law: "LGPD; PL 2338/2023 in Congress",
        status: "LGPD in force; AI bill pending in the Chamber of Deputies",
        fine: "up to 2%, cap R$50M",
      },
      {
        country: "USA",
        law: "State laws (Colorado, Texas, California)",
        status: "State patchwork; no federal AI act",
        fine: "varies by state",
      },
    ],
    footnote: "Status as of December 2026. General information, not legal advice — confirm duties for your specific case.",
  },
  cta: {
    title: "Find out your exposure in 5 minutes",
    text: "The free checker returns a risk level, a list of obligations and deadlines for the EU, Vietnam and Russia — right in your browser, nothing leaves it.",
    button: "Run the free check",
    secondary: "Telegram digest",
  },
};

// ---------------------------------------------------------------------------
// Русский (RU emphasis: 243-FZ labels, RKN, turnover fines)
// ---------------------------------------------------------------------------

export const RU: WhyRisksContent = {
  why: {
    kicker: "Зачем это нужно",
    title: "Регулирование ИИ уже действует — и уже проверяет",
    lead: "С 2025–2026 года обязательные правила по ИИ работают сразу на трёх континентах. Окно \u201cпотом разберёмся\u201d закрылось: идут первые проверки, предписания и штрафы. Ниже — что изменилось и почему компактный комплект документов снимает большую часть риска.",
    items: [
      {
        title: "Правила уже в силе",
        text: "В ЕС запреты по AI Act действуют с февраля 2025 года, а со 2 августа 2026 каждый чат-бот обязан сообщать, что он бот, и маркировать ИИ-контент. В России закон 243-ФЗ требует маркировки ИИ-контента (срок подготовки — до 01.03.2027, ст. 9). Корейский AI Basic Act действует с 22.01.2026, вьетнамский Luật AI — с 01.03.2026.",
      },
      {
        title: "Штрафы привязаны к выручке",
        text: "За повторные утечки персональных данных — оборотный штраф 1–3% годовой выручки (максимум 500 млн руб., закон 420-ФЗ, действует с 30.05.2025). Неуведомление Роскомнадзора об обработке — 100–300 тыс. руб., сокрытие утечки — 1–3 млн руб. В ЕС — до 35 млн евро или 7% оборота.",
      },
      {
        title: "Документы стали торговым активом",
        text: "Корпоративные клиенты и маркетплейсы в анкетах спрашивают: \u201cКакой ИИ вы используете, кто его контролирует, где ваша политика?\u201d Без реестра ИИ-систем и раскрытий сделка часто стопорится на этапе проверки поставщика.",
      },
      {
        title: "Малые команды тоже отвечают",
        text: "Большинство обязанностей лежит на том, кто использует ИИ, а не на вендоре модели. Если ИИ работает на вашем сайте, в поддержке, найме или рекламе — отвечать вам. Кит позволяет закрыть обязанности силами небольшой команды за дни, а не месяцы.",
      },
    ],
  },
  risks: {
    kicker: "Риски",
    title: "Что происходит с теми, кто ничего не делает",
    lead: "Несоблюдение — это не строчка в таблице штрафов, а остановленные сделки, отключённые сервисы и новости. Конкретные угрозы:",
    cards: [
      {
        title: "Штрафы регуляторов",
        points: [
          "ЕС: 35 млн € / 7% оборота (запретные практики), 15 млн € / 3% (прозрачность)",
          "РФ: утечки до 15 млн руб., повторные — 1–3% годовой выручки (до 500 млн)",
          "Неуведомление РКН: 100–300 тыс. руб.; сокрытие утечки: 1–3 млн руб.",
        ],
      },
      {
        title: "Предписания и блокировки",
        points: [
          "Роскомнадзор требует устранить нарушения, при отказе — ответственность по КоАП",
          "В ЕС власти могут изъять несоответствующую систему с рынка",
          "Повторные нарушения повышают штрафы и внимание надзора",
        ],
      },
      {
        title: "Потерянные сделки",
        points: [
          "Анкеты поставщиков теперь включают вопросы про ИИ и данные",
          "Без реестра ИИ и политики вы не проходите vendor assessment",
          "Корпоративные клиенты требуют документы до подписания договора",
        ],
      },
      {
        title: "Репутация",
        points: [
          "Немаркированный ИИ-контент и скрытые чат-боты подрывают доверие",
          "Утечка без отчёта за 24 часа становится новостью",
          "Один дипфейк-скандал перечёркивает годы работы бренда",
        ],
      },
    ],
    note: "Кит не делает штрафы невозможными — не делает ни один документ. Он убирает класс ошибок \u201cмы не знали\u201d: реестр, политики, раскрытия и дедлайны готовы до визита инспектора или клиента.",
  },
  coverage: {
    kicker: "Где применяется",
    title: "Страны и действующие законы",
    lead: "Один и тот же продукт может попасть под несколько режимов сразу — нормы об ИИ дотягиваются до зарубежных компаний через пользователей и клиентов.",
    cols: {
      country: "Страна",
      law: "Закон",
      status: "Статус",
      fine: "Макс. штраф",
    },
    rows: [
      {
        country: "Россия",
        law: "243-ФЗ (маркировка ИИ-контента) + 152-ФЗ (ПДн)",
        status: "Маркировка до 01.03.2027; оборотные штрафы за утечки с 30.05.2025",
        fine: "до 1–3% выручки",
      },
      {
        country: "ЕС",
        law: "EU AI Act (Рег. 2024/1689)",
        status: "Действует: запреты с 02.2025, прозрачность с 02.08.2026, high-risk с 02.12.2027",
        fine: "до 35 млн € / 7%",
      },
      {
        country: "Вьетнам",
        law: "Luật AI 134/2025 + PDPL 91/2025",
        status: "С 01.03.2026 (NĐ 142/2026 с 01.05.2026); PDPL с 01.01.2026",
        fine: "адм. штрафы; запрет торговли данными",
      },
      {
        country: "Южная Корея",
        law: "AI Basic Act",
        status: "Действует с 22.01.2026; льготный период до начала 2027",
        fine: "до 30 млн вон",
      },
      {
        country: "Индонезия",
        law: "PDP Law 27/2022 + GR 33/2026",
        status: "Действует; правоприменение с 10.2024",
        fine: "до 2% выручки",
      },
      {
        country: "Бразилия",
        law: "LGPD; PL 2338/2023 в Конгрессе",
        status: "LGPD действует; закон об ИИ на рассмотрении Палаты депутатов",
        fine: "до 2%, потолок 50 млн R$",
      },
      {
        country: "США",
        law: "Законы штатов (Колорадо, Техас, Калифорния)",
        status: "Мозаика штатов; федерального акта нет",
        fine: "зависит от штата",
      },
    ],
    footnote: "Статус на декабрь 2026 года. Общая информация, не юридическая консультация — подтвердите обязанности для вашего случая.",
  },
  cta: {
    title: "Узнайте свой риск за 5 минут",
    text: "Бесплатный чекер даст уровень риска, список обязанностей и дедлайны по ЕС, Вьетнаму и России — прямо в браузере, ответы никуда не уходят.",
    button: "Пройти бесплатную проверку",
    secondary: "Телеграм-канал",
  },
};

// ---------------------------------------------------------------------------
// Tiếng Việt — ⚠️ NEEDS NATIVE PROOFREADING (вычитка носителем).
// Весь текст продублирован в download/regkits-vi-copy-review.md для рецензента.
// ---------------------------------------------------------------------------

export const VI: WhyRisksContent = {
  why: {
    kicker: "Tại sao cần làm",
    title: "Quy định về AI đã có hiệu lực — và đã bắt đầu kiểm tra",
    lead: "Từ 2025–2026, quy định bắt buộc về AI đồng thời có hiệu lực trên ba châu lục. Cửa sổ \u201cđể sau tính\u201d đã đóng: các đợt thanh tra, yêu cầu khắc phục và mức phạt đầu tiên đã xuất hiện. Dưới đây là những gì đã thay đổi và vì sao một bộ hồ sơ chuẩn làm giảm phần lớn rủi ro.",
    items: [
      {
        title: "Quy định đã có hiệu lực",
        text: "Ở EU, các hành vi bị cấm theo AI Act áp dụng từ tháng 2/2025; từ 02/08/2026 mọi chatbot phải công bố mình là bot và nội dung AI phải được gắn nhãn. Tại Việt Nam, Luật AI 134/2025/QH15 hiệu lực từ 01/03/2026, Nghị định 142/2026 hướng dẫn phân loại hệ thống AI hiệu lực từ 01/05/2026; Luật Bảo vệ dữ liệu cá nhân 91/2025/QH15 hiệu lực từ 01/01/2026.",
      },
      {
        title: "Mức phạt gắn với doanh thu",
        text: "EU: tới 35 triệu euro hoặc 7% doanh thu toàn cầu với hành vi bị cấm, 15 triệu euro hoặc 3% với phần lớn vi phạm khác. Indonesia: tới 2% doanh thu năm theo UU PDP. Hàn Quốc: tới 30 triệu won cho mỗi vi phạm.",
      },
      {
        title: "Hồ sơ trở thành tài sản bán hàng",
        text: "Khách hàng doanh nghiệp, sàn thương mại và bảng câu hỏi thẩm định ngày càng hỏi: \u201cBạn dùng AI nào, ai giám sát, chính sách ở đâu?\u201d Không có danh mục hệ thống AI và kênh công bố, thương vụ dễ dừng lại ở khâu đánh giá nhà cung cấp.",
      },
      {
        title: "Nhóm nhỏ cũng phải chịu trách nhiệm",
        text: "Phần lớn nghĩa vụ nằm ở bên sử dụng AI, không phải bên bán mô hình. Nếu AI chạy trên website, hỗ trợ khách hàng, tuyển dụng hoặc marketing của bạn — người trả lời cơ quan quản lý là bạn. Bộ kit giúp nhóm nhỏ hoàn tất nghĩa vụ trong vài ngày, không phải vài tháng.",
      },
    ],
  },
  risks: {
    kicker: "Rủi ro",
    title: "Chuyện gì xảy ra nếu không làm gì",
    lead: "Không tuân thủ không chỉ là con số phạt — đó là thương vụ dừng lại, dịch vụ bị đình chỉ và tin xấu trên báo chí. Cụ thể:",
    cards: [
      {
        title: "Phạt hành chính",
        points: [
          "EU: 35 triệu € / 7% doanh thu (hành vi bị cấm), 15 triệu € / 3% (minh bạch)",
          "Việt Nam: xử phạt vi phạm hành chính; mua bán dữ liệu cá nhân bị nghiêm cấm",
          "Hàn Quốc: tới 30 triệu won/vi phạm; Indonesia: tới 2% doanh thu năm",
        ],
      },
      {
        title: "Yêu cầu khắc phục và đình chỉ",
        points: [
          "Cơ quan quản lý EU có thể yêu cầu thu hồi hệ thống không phù hợp khỏi thị trường",
          "Việt Nam: phân loại hệ thống AI trước khi đưa vào sử dụng là bắt buộc (NĐ 142/2026)",
          "Vi phạm lặp lại làm tăng mức phạt và mức độ giám sát",
        ],
      },
      {
        title: "Mất hợp đồng và đối tác",
        points: [
          "Bảng câu hỏi thẩm định B2B nay đã có mục về AI và dữ liệu",
          "Không có danh mục AI và chính sách — trượt vòng đánh giá nhà cung cấp",
          "Khách hàng doanh nghiệp yêu cầu hồ sơ trước khi ký hợp đồng",
        ],
      },
      {
        title: "Uy tín và niềm tin",
        points: [
          "Chatbot không công bố và nội dung AI không gắn nhãn làm xói mòn niềm tin",
          "Sự cố dữ liệu không được báo cáo trong 24 giờ dễ thành tin tức",
          "Một vụ deepfake có thể xoá đi nhiều năm xây dựng thương hiệu",
        ],
      },
    ],
    note: "Kit không làm mức phạt mất đi — không tài liệu nào làm được điều đó. Kit loại bỏ lớp rủi ro \u201ckhông biết\u201d: danh mục, chính sách, kênh công bố và thời hạn đã sẵn sàng trước khi thanh tra hoặc khách hàng hỏi.",
  },
  coverage: {
    kicker: "Áp dụng ở đâu",
    title: "Quốc gia và luật đang có hiệu lực",
    lead: "Cùng một sản phẩm có thể nằm trong diện nhiều chế định cùng lúc — quy định AI áp dụng với doanh nghiệp nước ngoài thông qua người dùng và khách hàng.",
    cols: {
      country: "Quốc gia",
      law: "Luật",
      status: "Trạng thái",
      fine: "Mức phạt",
    },
    rows: [
      {
        country: "Việt Nam",
        law: "Luật AI 134/2025/QH15 + PDPL 91/2025/QH15",
        status: "Luật AI từ 01/03/2026 (NĐ 142/2026 từ 01/05/2026); PDPL từ 01/01/2026",
        fine: "Xử phạt hành chính; cấm mua bán dữ liệu",
      },
      {
        country: "EU",
        law: "EU AI Act (Quy chế 2024/1689)",
        status: "Có hiệu lực: cấm từ 02/2025; minh bạch từ 02/08/2026; rủi ro cao từ 02/12/2027",
        fine: "tới 35 triệu € / 7%",
      },
      {
        country: "Nga",
        law: "243-FZ (gắn nhãn nội dung AI) + 152-FZ (dữ liệu cá nhân)",
        status: "Gắn nhãn trước 01/03/2027; mức phạt rò rỉ dữ liệu từ 30/05/2025",
        fine: "tới 1–3% doanh thu",
      },
      {
        country: "Hàn Quốc",
        law: "AI Basic Act",
        status: "Hiệu lực từ 22/01/2026; thời gian ân hạn trước khi áp phạt đến đầu 2027",
        fine: "tới 30 triệu won",
      },
      {
        country: "Indonesia",
        law: "UU PDP 27/2022 + PP 33/2026",
        status: "Có hiệu lực; xử lý vi phạm từ 10/2024",
        fine: "tới 2% doanh thu",
      },
      {
        country: "Brazil",
        law: "LGPD; PL 2338/2023 đang trình Quốc hội",
        status: "LGPD có hiệu lực; dự luật AI chờ biểu quyết tại Hạ viện",
        fine: "tới 2%, trần 50 triệu R$",
      },
      {
        country: "Mỹ",
        law: "Luật của các bang (Colorado, Texas, California)",
        status: "Mỗi bang một quy định; chưa có đạo luật liên bang",
        fine: "tuỳ bang",
      },
    ],
    footnote: "Cập nhật tháng 12/2026. Thông tin chung, không phải tư vấn pháp lý — hãy xác nhận nghĩa vụ cho trường hợp cụ thể của bạn.",
  },
  cta: {
    title: "Xác định mức rủi ro trong 5 phút",
    text: "Công cụ kiểm tra miễn phí trả về mức rủi ro, danh sách nghĩa vụ và thời hạn cho EU, Việt Nam và Nga — ngay trong trình duyệt, câu trả lời không rời khỏi máy bạn.",
    button: "Kiểm tra miễn phí",
    secondary: "Kênh Telegram",
  },
};

export const WHY_RISKS_CORE: Record<"en" | "ru" | "vi", WhyRisksContent> = {
  en: EN,
  ru: RU,
  vi: VI,
};
