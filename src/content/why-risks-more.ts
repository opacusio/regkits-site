import type { WhyRisksContent } from "./why-risks-core";

/**
 * Landing-first locales: ko / ja / id / es / pt. The start-screen landing
 * (why / risks / coverage) is fully localized; the checker UI below falls
 * back to English (see DICTIONARIES in src/i18n.ts).
 */

// ---------------------------------------------------------------------------
// 한국어 (Korea emphasis: AI Basic Act since 22 Jan 2026)
// ---------------------------------------------------------------------------

export const KO: WhyRisksContent = {
  why: {
    kicker: "왜 필요한가",
    title: "AI 규제는 더 이상 초안이 아닙니다 — 이미 시행 중입니다",
    lead: "2025–2026년부터 의무적인 AI 규칙이 세 개 대륙에서 동시에 시행되고 있습니다. \u201c나중에 대응하자\u201d는 선택지는 사라졌습니다. 첫 감사, 시정명령, 과징금이 이미 시작되었습니다. 무엇이 바뀌었는지, 그리고 서류 키트가 어떻게 리스크를 줄이는지 아래에 정리했습니다.",
    items: [
      {
        title: "규칙이 이미 시행 중",
        text: "EU AI Act의 금지 규정은 2025년 2월부터, 투명성 의무(챗봇 고지, AI 콘텐츠 표시)는 2026년 8월 2일부터 적용됩니다. 한국 AI 기본법은 2026년 1월 22일부터 시행되어 고영향 AI와 생성형 AI에 투명성, 인간 감독, 문서화를 요구합니다. 베트남의 AI법은 2026년 3월 1일부터 시행됩니다.",
      },
      {
        title: "과징금이 매출에 비례",
        text: "EU: 금지 행위에 최대 3,500만 유로 또는 글로벌 매출의 7%. 러시아: 개인정보 재유출 시 연매출의 1–3%. 인도네시아: 연매출의 최대 2%. 한국: 위반당시 최대 3,000만 원(과징금 부과 유예기간이 적용되고 있으나 시정명령은 이미 가능합니다).",
      },
      {
        title: "문서가 영업 자산이 되었습니다",
        text: "기업 고객과 조달 심사는 이제 \u201c어떤 AI를 쓰나요, 누가 감독하나요, 정책은 있나요?\u201d라고 묻습니다. AI 목록과 고지 문서가 없으면 공급업체 평가 단계에서 거래가 멈추기 쉽습니다.",
      },
      {
        title: "소규모 팀도 책임 대상",
        text: "대부분의 의무는 모델 공급사가 아니라 사용자(deployer)에게 있습니다. 웹사이트, 고객 지원, 채용, 마케팅에 AI를 쓴다면 규제기관과 고객에게 답해야 할 사람은 당신입니다. 키트는 소규모 팀이 며칠 만에 의무를 갖추도록 돕습니다.",
      },
    ],
  },
  risks: {
    kicker: "리스크",
    title: "아무것도 하지 않으면 생기는 일",
    lead: "규정 위반은 대시보드의 숫자가 아니라 막힌 계약, 정지된 서비스, 뉴스 기사입니다. 구체적인 노출:",
    cards: [
      {
        title: "규제 과징금",
        points: [
          "EU: 3,500만 유로 / 7% (금지 행위), 1,500만 유로 / 3% (투명성 등)",
          "한국: 위반당시 최대 3,000만 원, 시정명령 위반 시 추가 제재",
          "러시아: 유출 규모별 최대 1,500만 루블, 재유출은 연매출의 1–3%",
        ],
      },
      {
        title: "시정명령과 서비스 정지",
        points: [
          "과학기술정보통신부는 안전 위협 서비스에 시정명령·정지 조치를 할 수 있습니다",
          "EU 시장감독당국은 부적합 시스템을 시장에서 철회할 수 있습니다",
          "재위반은 과징금과 감독 강화로 이어집니다",
        ],
      },
      {
        title: "계약과 파트너십 상실",
        points: [
          "B2B 공급업체 설문에 AI·데이터 항목이 포함됩니다",
          "AI 목록과 정책이 없으면 공급업체 평가를 통과하지 못합니다",
          "기업 고객은 계약 전 컴플라이언스 문서를 요구합니다",
        ],
      },
      {
        title: "평판과 신뢰",
        points: [
          "고지 없는 챗봇과 표시 없는 AI 콘텐츠는 신뢰를 훼손합니다",
          "24시간 내 신고되지 않은 유출은 언론 기사가 됩니다",
          "딥페이크 사건 하나로 브랜드 자산이 무너질 수 있습니다",
        ],
      },
    ],
    note: "키트가 과징금을 불가능하게 하지는 않습니다. 어떤 문서도 그럴 수 없습니다. 키트는 \u201c몰랐다\u201d는 유형의 실패를 없앱니다 — 목록, 정책, 고지, 기한이 검사관이나 고객이 묻기 전에 준비됩니다.",
  },
  coverage: {
    kicker: "적용 국가",
    title: "시행 중인 국가와 법률",
    lead: "같은 제품이 여러 규제 체계에 동시에 걸릴 수 있습니다 — AI 규칙은 사용자와 고객을 통해 해외 사업자에게도 적용됩니다.",
    cols: {
      country: "국가",
      law: "법률",
      status: "현황",
      fine: "최대 과징금",
    },
    rows: [
      {
        country: "대한민국",
        law: "AI 기본법",
        status: "2026년 1월 22일 시행 (고영향 AI·생성형 AI 의무)",
        fine: "최대 3,000만 원",
      },
      {
        country: "EU",
        law: "EU AI Act (2024/1689)",
        status: "금지 2025년 2월부터, 투명성 2026년 8월 2일부터, 고위험 2027년 12월 2일부터",
        fine: "최대 3,500만 유로 / 7%",
      },
      {
        country: "베트남",
        law: "Luật AI 134/2025 + PDPL 91/2025",
        status: "AI법 2026년 3월 1일, PDPL 2026년 1월 1일부터 시행",
        fine: "행정처분, 데이터 매매 금지",
      },
      {
        country: "러시아",
        law: "243-FZ(AI 표시) + 152-FZ(개인정보)",
        status: "AI 표시 2027년 3월 1일까지, 유출 과징금 2025년 5월 30일부터",
        fine: "연매출의 1–3%",
      },
      {
        country: "인도네시아",
        law: "PDP법 27/2022 + GR 33/2026",
        status: "시행 중 (2024년 10월부터 집행)",
        fine: "연매출의 최대 2%",
      },
      {
        country: "일본",
        law: "AI 추진법",
        status: "소프트로(강제력 없음), 사업자 가이드라인 제공",
        fine: "과징금 없음",
      },
      {
        country: "미국",
        law: "주별 법률",
        status: "연방법 없음, 주별 규제 (콜로라도, 텍사스, 캘리포니아)",
        fine: "주마다 다름",
      },
    ],
    footnote: "2026년 12월 기준. 일반 정보이며 법률 자문이 아닙니다 — 구체적 의무는 개별 확인이 필요합니다.",
  },
  cta: {
    title: "5분 만에 노출도 확인",
    text: "무료 체커가 EU, 베트남, 러시아에 대해 위험 수준, 의무 목록, 기한을 알려줍니다 — 브라우저에서만 작동하고 답변은 전송되지 않습니다.",
    button: "무료로 검사 시작",
    secondary: "텔레그램 채널",
  },
};

// ---------------------------------------------------------------------------
// 日本語 (Japan emphasis: AI Promotion Act soft law + APPI + export risk)
// ---------------------------------------------------------------------------

export const JA: WhyRisksContent = {
  why: {
    kicker: "なぜ必要か",
    title: "AI規制はすでに施行されています — 監査も始まっています",
    lead: "2025〜2026年から、義務的なAIルールが3つの大陸で同時に施行されています。「後で対応する」という選択肢はなくなりました。監査、是正命令、罰金がすでに始まっています。何が変わったのか、そしてドキュメントキットがどのようにリスクを減らすのかを解説します。",
    items: [
      {
        title: "ルールはすでに施行中",
        text: "EU AI Actの禁止規定は2025年2月から、透明性義務（チャットボットの開示、AIコンテンツの表示）は2026年8月2日から適用されています。日本のAI推進法（2025年）はソフトローですが、事業者向けガイドライン（AI Guidelines for Business）が実務の標準になりつつあります。韓国のAI基本法は2026年1月22日施行、ベトナムのAI法は2026年3月1日施行です。",
      },
      {
        title: "罰金は売上に連動",
        text: "EU: 禁止行為で最大3,500万ユーロまたは全世界売上の7%。ロシア: 個人情報の再流出で年間売上の1〜3%。インドネシア: 年間売上の最大2%。日本はAI専法の罰則がない代わりに、APPI違反、不正競争、契約上の責任リスクが残ります。",
      },
      {
        title: "文書が営業資産に",
        text: "法人顧客や調達の調査票は「どのAIを使うか、誰が監督するか、ポリシーはあるか」を尋ねます。AI台帳と開示文書がなければ、ベンダー評価の段階で取引が止まります。",
      },
      {
        title: "小規模チームも責任主体",
        text: "義務の多くはモデル提供元ではなく利用者側にあります。サイト、サポート、採用、マーケティングでAIを使えば、説明責任を負うのはあなたです。キットなら数日で整備できます。",
      },
    ],
  },
  risks: {
    kicker: "リスク",
    title: "何もしない場合に起こること",
    lead: "不遵守とは罰金の数字だけでなく、止まった契約、停止されたサービス、報道を意味します。具体的なリスク:",
    cards: [
      {
        title: "規制上の罰金",
        points: [
          "EU: 3,500万ユーロ/7%（禁止行為）、1,500万ユーロ/3%（透明性など）",
          "ロシア: 流出規模で最大1,500万ルーブル、再流出は年売上の1〜3%",
          "韓国: 違反ごとに最大3,000万ウォン、インドネシア: 年売上の最大2%",
        ],
      },
      {
        title: "是正命令・提供停止",
        points: [
          "EU当局は不適合システムを市場から引き上げることができます",
          "韓国MSITは安全上の脅威があるサービスに是正命令・停止を科せられます",
          "繰り返し違反は監督強化と罰額の増加につながります",
        ],
      },
      {
        title: "契約・提携の喪失",
        points: [
          "B2Bベンダー調査票にAI・データガバナンスの項目が追加されています",
          "AI台帳とポリシーがなければベンダー評価を通過できません",
          "法人顧客は契約前にコンプライアンス文書を要求します",
        ],
      },
      {
        title: "評判と信頼",
        points: [
          "開示のないチャットボットと無表示のAIコンテンツは信頼を損ないます",
          "24時間以内に報告されない漏えいは報道になります",
          "ディープフェイク事件はブランド資産を毀損します",
        ],
      },
    ],
    note: "キットが罰金を消すわけではありません。消せる文書はありません。キットは「知らなかった」という種類の失敗をなくします — 台帳、ポリシー、開示、期限を、尋ねられる前に揃えます。",
  },
  coverage: {
    kicker: "適用国",
    title: "施行中の国と法律",
    lead: "同じ製品が複数の法制に同時に該当することがあります — AI規制はユーザーと顧客を通じて海外事業者にも及びます。",
    cols: {
      country: "国",
      law: "法律",
      status: "状況",
      fine: "最大罰金",
    },
    rows: [
      {
        country: "日本",
        law: "AI推進法 + AI Guidelines for Business",
        status: "ソフトロー（罰則なし）、事業者指針として運用",
        fine: "罰則なし（APPI等の別途義務あり）",
      },
      {
        country: "EU",
        law: "EU AI Act（2024/1689）",
        status: "禁止2025年2月から、透明性2026年8月2日から、高リスク2027年12月2日から",
        fine: "最大3,500万ユーロ/7%",
      },
      {
        country: "韓国",
        law: "AI基本法",
        status: "2026年1月22日施行",
        fine: "最大3,000万ウォン",
      },
      {
        country: "ベトナム",
        law: "Luật AI 134/2025 + PDPL 91/2025",
        status: "AI法2026年3月1日から、PDPL 2026年1月1日から",
        fine: "行政罰、データ売買禁止",
      },
      {
        country: "ロシア",
        law: "243-FZ（AI表示） + 152-FZ（個人情報）",
        status: "AI表示は2027年3月1日まで、漏えい罰金は2025年5月30日から",
        fine: "年売上の1〜3%",
      },
      {
        country: "インドネシア",
        law: "PDP法27/2022 + GR 33/2026",
        status: "施行中（2024年10月から執行）",
        fine: "年売上の最大2%",
      },
      {
        country: "アメリカ",
        law: "州法（コロラド、テキサス、カリフォルニア）",
        status: "連邦法なし、州ごとの規制",
        fine: "州により異なる",
      },
    ],
    footnote: "2026年12月時点。一般的な情報であり法的助言ではありません — 個別の義務はご自身でご確認ください。",
  },
  cta: {
    title: "5分でリスクを把握",
    text: "無料チェッカーがEU・ベトナム・ロシアのリスク水準、義務リスト、期限を返します — ブラウザ内で完結し、回答は送信されません。",
    button: "無料でチェックする",
    secondary: "Telegramチャンネル",
  },
};

// ---------------------------------------------------------------------------
// Bahasa Indonesia (ID emphasis: UU PDP + PP 33/2026, 2% of revenue)
// ---------------------------------------------------------------------------

export const ID: WhyRisksContent = {
  why: {
    kicker: "Mengapa penting",
    title: "Regulasi AI sudah berlaku — dan sudah dieksekusi",
    lead: "Sejak 2025–2026, aturan AI yang mengikat berlaku bersamaan di tiga benua. Jendela \u201cnanti saja\u201d sudah tertutup: audit, perintah koreksi, dan denda pertama sudah berjalan. Berikut yang berubah dan mengapa satu paket dokumen memangkas sebagian besar risiko.",
    items: [
      {
        title: "Aturannya sudah berlaku",
        text: "Di EU, larangan AI Act berlaku sejak Februari 2025, dan sejak 2 Agustus 2026 setiap chatbot wajib menyatakan dirinya bot serta konten AI wajib diberi label. Di Indonesia, UU PDP 27/2022 sepenuhnya dijalankan dan PP 33/2026 merinci pelaksanaannya. Korea Selatan mengesahkan AI Basic Act sejak 22 Januari 2026; Vietnam sejak 1 Maret 2026.",
      },
      {
        title: "Denda terkait pendapatan",
        text: "Indonesia: hingga 2% pendapatan tahunan menurut UU PDP. EU: hingga €35 juta atau 7% pendapatan global untuk praktik terlarang, €15 juta atau 3% untuk pelanggaran lainnya. Rusia: kebocoran berulang denda 1–3% pendapatan tahunan.",
      },
      {
        title: "Dokumen jadi aset penjualan",
        text: "Klien korporasi dan kuesioner vendor kini bertanya: \u201cAI apa yang Anda pakai, siapa yang mengawasi, di mana kebijakannya?\u201d Tanpa inventaris AI dan pengungkapan, kesepakatan sering berhenti di tahap penilaian vendor.",
      },
      {
        title: "Tim kecil juga bertanggung jawab",
        text: "Sebagian besar kewajiban jatuh pada pengguna AI, bukan vendor model. Jika AI berjalan di situs, dukungan pelanggan, rekrutmen, atau pemasaran Anda — Anda yang menjawab ke regulator. Kit membantu tim kecil memenuhinya dalam hitungan hari.",
      },
    ],
  },
  risks: {
    kicker: "Risiko",
    title: "Yang terjadi bila tidak melakukan apa pun",
    lead: "Ketidakpatuhan bukan sekadar angka denda — tetapi transaksi berhenti, layanan disuspend, dan pemberitaan negatif. Paparan konkret:",
    cards: [
      {
        title: "Denda regulator",
        points: [
          "Indonesia: hingga 2% pendapatan tahunan (UU PDP, PP 33/2026)",
          "EU: €35 juta / 7% (praktik terlarang), €15 juta / 3% (transparansi)",
          "Rusia: kebocoran hingga 15 juta rubel; berulang 1–3% pendapatan",
        ],
      },
      {
        title: "Perintah koreksi dan penghentian",
        points: [
          "Regulator dapat memerintahkan perbaikan atau menghentikan layanan berisiko",
          "EU dapat menarik sistem yang tidak sesuai dari pasar",
          "Pelanggaran berulang meningkatkan denda dan pengawasan",
        ],
      },
      {
        title: "Hilangnya kontrak",
        points: [
          "Kuesioner vendor B2B kini memuat pertanyaan AI dan tata kelola data",
          "Tanpa inventaris AI dan kebijakan — gagal vendor assessment",
          "Klien korporasi menuntut dokumen sebelum kontrak ditandatangani",
        ],
      },
      {
        title: "Reputasi dan kepercayaan",
        points: [
          "Chatbot tanpa pengungkapan dan konten AI tanpa label menurunkan kepercayaan",
          "Kebocoran tanpa laporan 24 jam menjadi berita",
          "Satu skandal deepfake dapat meruntuhkan merek",
        ],
      },
    ],
    note: "Kit tidak meniadakan denda — tidak ada dokumen yang bisa. Kit menghilangkan kelas kegagalan \u201ckami tidak tahu\u201d: inventaris, kebijakan, pengungkapan, dan tenggat siap sebelum ditanya.",
  },
  coverage: {
    kicker: "Berlaku di mana",
    title: "Negara dan undang-undang yang berlaku",
    lead: "Satu produk bisa terkena beberapa rezim sekaligus — aturan AI menjangkau bisnis asing lewat pengguna dan klien.",
    cols: {
      country: "Negara",
      law: "Undang-undang",
      status: "Status",
      fine: "Denda maks",
    },
    rows: [
      {
        country: "Indonesia",
        law: "UU PDP 27/2022 + PP 33/2026",
        status: "Berlaku penuh; penegakan sejak Okt 2024",
        fine: "hingga 2% pendapatan",
      },
      {
        country: "Uni Eropa",
        law: "EU AI Act (2024/1689)",
        status: "Larangan sejak Feb 2025; transparansi sejak 2 Agu 2026; risiko tinggi 2 Des 2027",
        fine: "hingga €35 juta / 7%",
      },
      {
        country: "Vietnam",
        law: "Luật AI 134/2025 + PDPL 91/2025",
        status: "AI 1 Mar 2026; PDPL 1 Jan 2026",
        fine: "denda administratif; jual-beli data dilarang",
      },
      {
        country: "Korea Selatan",
        law: "AI Basic Act",
        status: "Berlaku 22 Jan 2026",
        fine: "hingga ₩30 juta",
      },
      {
        country: "Rusia",
        law: "243-FZ (label AI) + 152-FZ (data pribadi)",
        status: "Label AI sebelum 1 Mar 2027; denda sejak 30 Mei 2025",
        fine: "1–3% pendapatan",
      },
      {
        country: "Brasil",
        law: "LGPD; PL 2338/2023 di parlemen",
        status: "LGPD berlaku; RUU AI menunggu pembahasan",
        fine: "hingga 2%, batas R$50 juta",
      },
      {
        country: "Jepang",
        law: "AI Promotion Act",
        status: "Soft law, tanpa sanksi",
        fine: "tidak ada",
      },
    ],
    footnote: "Status per Desember 2026. Informasi umum, bukan nasihat hukum — pastikan kewajiban untuk kasus Anda.",
  },
  cta: {
    title: "Kenali paparan risiko dalam 5 menit",
    text: "Pemeriksa gratis memberi level risiko, daftar kewajiban, dan tenggat untuk EU, Vietnam, dan Rusia — semuanya di browser, jawaban tidak dikirim ke mana pun.",
    button: "Mulai pemeriksaan gratis",
    secondary: "Kanal Telegram",
  },
};

// ---------------------------------------------------------------------------
// Español (EU/LATAM emphasis: EU AI Act + LATAM data laws)
// ---------------------------------------------------------------------------

export const ES: WhyRisksContent = {
  why: {
    kicker: "Por qué importa",
    title: "La regulación de IA ya no es un borrador — se está aplicando",
    lead: "Desde 2025–2026, normas vinculantes de IA rigen en tres continentes a la vez. La ventana de \u201cya lo veremos\u201d se cerró: ya hay auditorías, requerimientos y multas. Esto es lo que cambió y por qué un kit de documentos elimina la mayor parte del riesgo.",
    items: [
      {
        title: "Las reglas ya están en vigor",
        text: "Las prohibiciones del Reglamento de IA de la UE aplican desde febrero de 2025; desde el 2 de agosto de 2026 todo chatbot debe identificarse y el contenido de IA debe etiquetarse. La Ley Básica de IA de Corea rige desde el 22 de enero de 2026; la ley de IA de Vietnam, desde el 1 de marzo de 2026.",
      },
      {
        title: "Las multas alcanzan la facturación",
        text: "UE: hasta 35 M€ o el 7% de la facturación global por prácticas prohibidas, 15 M€ o el 3% por la mayoría de incumplimientos. Rusia: fugas reiteradas, 1–3% de la facturación anual. Indonesia: hasta el 2% de la facturación anual.",
      },
      {
        title: "La documentación es un activo comercial",
        text: "Clientes corporativos y cuestionarios de procurement preguntan: \u201c¿Qué IA usáis, quién la supervisa, dónde está la política?\u201d Sin inventario de IA ni disclosures, la venta se atasca en la evaluación de proveedor.",
      },
      {
        title: "Los equipos pequeños también responden",
        text: "La mayoría de las obligaciones recaen en quien despliega la IA, no en el proveedor del modelo. Si la IA está en tu web, soporte, selección o marketing, tú respondes ante el regulador. Un kit permite cumplir en días, no en meses.",
      },
    ],
  },
  risks: {
    kicker: "Riesgos",
    title: "Qué pasa si no haces nada",
    lead: "El incumplimiento no es una cifra en un panel: son contratos parados, servicios suspendidos y titulares de prensa. La exposición concreta:",
    cards: [
      {
        title: "Multas regulatorias",
        points: [
          "UE: 35 M€ / 7% (prácticas prohibidas), 15 M€ / 3% (transparencia)",
          "Rusia: fugas hasta 15 M₽; reiteradas, 1–3% de la facturación",
          "Corea: hasta 30 M₩ por infracción; Indonesia: hasta 2% de facturación",
        ],
      },
      {
        title: "Requerimientos y suspensiones",
        points: [
          "Las autoridades de la UE pueden retirar del mercado un sistema no conforme",
          "Los reguladores ordenan corregir y pueden suspender servicios",
          "La reincidencia eleva las multas y la supervisión",
        ],
      },
      {
        title: "Contratos perdidos",
        points: [
          "Los cuestionarios de proveedores ya incluyen preguntas de IA y datos",
          "Sin inventario de IA y política no superas la evaluación de vendor",
          "Los clientes corporativos exigen documentación antes de firmar",
        ],
      },
      {
        title: "Reputación y confianza",
        points: [
          "Chatbots sin aviso y contenido de IA sin etiqueta erosionan la confianza",
          "Una fuga sin informe en 24 horas se convierte en noticia",
          "Un escándalo de deepfake borra años de marca",
        ],
      },
    ],
    note: "Un kit no hace imposible la multa — ningún documento lo hace. Elimina la clase de fallo \u201cno lo sabíamos\u201d: inventario, políticas, disclosures y plazos listos antes de que pregunten.",
  },
  coverage: {
    kicker: "Dónde aplica",
    title: "Países y leyes en vigor",
    lead: "Un mismo producto puede quedar bajo varios regímenes a la vez — las normas de IA alcanzan a empresas extranjeras a través de usuarios y clientes.",
    cols: {
      country: "País",
      law: "Ley",
      status: "Estado",
      fine: "Multa máx.",
    },
    rows: [
      {
        country: "Unión Europea",
        law: "Reglamento de IA (2024/1689)",
        status: "Vigente: prohibiciones desde 02/2025; transparencia desde 02/08/2026; alto riesgo desde 02/12/2027",
        fine: "hasta 35 M€ / 7%",
      },
      {
        country: "España",
        law: "Supervisión AEPD/ENISA del reglamento UE",
        status: "Autoridades nacionales ya preparan la supervisión",
        fine: "según reglamento UE",
      },
      {
        country: "Corea del Sur",
        law: "AI Basic Act",
        status: "Vigente desde el 22/01/2026",
        fine: "hasta 30 M₩",
      },
      {
        country: "Vietnam",
        law: "Luật AI 134/2025 + PDPL 91/2025",
        status: "desde el 01/03/2026 y el 01/01/2026",
        fine: "multas administrativas",
      },
      {
        country: "Rusia",
        law: "243-FZ (etiquetado) + 152-FZ (datos)",
        status: "etiquetas hasta el 01/03/2027; multas desde 30/05/2025",
        fine: "1–3% de facturación",
      },
      {
        country: "Brasil",
        law: "LGPD; PL 2338/2023 en el Congreso",
        status: "LGPD vigente; ley de IA en trámite",
        fine: "hasta 2%, tope R$50 M",
      },
      {
        country: "México y LATAM",
        law: "normas de datos y anteproyectos de IA",
        status: "marco en desarrollo",
        fine: "varía",
      },
    ],
    footnote: "Estado a diciembre de 2026. Información general, no asesoramiento legal — confirma tus obligaciones en cada caso.",
  },
  cta: {
    title: "Conoce tu exposición en 5 minutos",
    text: "El checker gratuito te da nivel de riesgo, lista de obligaciones y plazos para la UE, Vietnam y Rusia — en tu navegador, sin enviar nada.",
    button: "Iniciar comprobación gratuita",
    secondary: "Canal de Telegram",
  },
};

// ---------------------------------------------------------------------------
// Português (PT/BR emphasis: EU AI Act + LGPD + PL 2338)
// ---------------------------------------------------------------------------

export const PT: WhyRisksContent = {
  why: {
    kicker: "Porque importa",
    title: "A regulação de IA deixou de ser projeto — está em aplicação",
    lead: "Desde 2025–2026, regras vinculantes de IA vigoram em três continentes ao mesmo tempo. A janela de \u201cdepois resolvemos\u201d fechou: auditorias, ordens de correção e multas já começaram. Abaixo, o que mudou e por que um kit de documentos elimina a maior parte do risco.",
    items: [
      {
        title: "As regras já estão em vigor",
        text: "As proibições do AI Act da UE aplicam-se desde fevereiro de 2025; desde 2 de agosto de 2026, todo chatbot deve identificar-se e o conteúdo de IA deve ser rotulado. A Lei Básica de IA da Coreia do Sul vigora desde 22 de janeiro de 2026; a lei de IA do Vietnã, desde 1 de março de 2026.",
      },
      {
        title: "As coimas atingem a receita",
        text: "UE: até 35 M€ ou 7% da receita global por práticas proibidas, 15 M€ ou 3% pela maioria das violações. Brasil: LGPD até 2% da receita, teto de R$ 50 milhões por infração. Rússia: fugas reiteradas, 1–3% da receita anual.",
      },
      {
        title: "Documentação virou ativo comercial",
        text: "Clientes corporativos e questionários de procurement perguntam: \u201cQue IA usam, quem supervisiona, onde está a política?\u201d Sem inventário de IA e disclosures, a negociação trava na avaliação de fornecedor.",
      },
      {
        title: "Equipes pequenas também respondem",
        text: "A maioria das obrigações recai sobre quem usa a IA, não sobre o fornecedor do modelo. Se a IA está no seu site, suporte, recrutamento ou marketing, quem responde ao regulador é você. Um kit resolve em dias, não em meses.",
      },
    ],
  },
  risks: {
    kicker: "Riscos",
    title: "O que acontece com quem não faz nada",
    lead: "O incumprimento não é um número num painel — são contratos parados, serviços suspensos e notícias negativas. A exposição concreta:",
    cards: [
      {
        title: "Coimas regulatórias",
        points: [
          "UE: 35 M€ / 7% (práticas proibidas), 15 M€ / 3% (transparência)",
          "Brasil: LGPD até 2% da receita, teto R$ 50 milhões por infração",
          "Coreia: até 30 M₩ por violação; Indonésia: até 2% da receita",
        ],
      },
      {
        title: "Ordens e suspensões",
        points: [
          "Autoridades da UE podem retirar do mercado um sistema não conforme",
          "Reguladores ordenam correção e podem suspender serviços",
          "A reiteração aumenta coimas e fiscalização",
        ],
      },
      {
        title: "Contratos perdidos",
        points: [
          "Questionários de fornecedores já incluem perguntas sobre IA e dados",
          "Sem inventário de IA e política, falha na avaliação de vendor",
          "Clientes corporativos exigem documentação antes de assinar",
        ],
      },
      {
        title: "Reputação e confiança",
        points: [
          "Chatbots sem aviso e conteúdo de IA sem rótulo minam a confiança",
          "Fuga de dados sem relatório em 24 horas vira notícia",
          "Um escândalo de deepfake apaga anos de construção de marca",
        ],
      },
    ],
    note: "Um kit não torna a coima impossível — nenhum documento o faz. Elimina a classe de falha \u201cnão sabíamos\u201d: inventário, políticas, disclosures e prazos prontos antes de perguntarem.",
  },
  coverage: {
    kicker: "Onde se aplica",
    title: "Países e leis em vigor",
    lead: "O mesmo produto pode ficar sob vários regimes ao mesmo tempo — as normas de IA alcançam empresas estrangeiras via usuários e clientes.",
    cols: {
      country: "País",
      law: "Lei",
      status: "Situação",
      fine: "Coima máx.",
    },
    rows: [
      {
        country: "Portugal / UE",
        law: "AI Act (Reg. 2024/1689) + CNPD",
        status: "Vigente: proibições desde 02/2025; transparência desde 02/08/2026; alto risco desde 02/12/2027",
        fine: "até 35 M€ / 7%",
      },
      {
        country: "Brasil",
        law: "LGPD + PL 2338/2023 (em trâmite)",
        status: "LGPD vigente; projeto de lei da IA no Congresso",
        fine: "até 2%, teto R$ 50 milhões",
      },
      {
        country: "Coreia do Sul",
        law: "AI Basic Act",
        status: "Vigor desde 22/01/2026",
        fine: "até 30 M₩",
      },
      {
        country: "Vietnã",
        law: "Luật AI 134/2025 + PDPL 91/2025",
        status: "desde 01/03/2026 e 01/01/2026",
        fine: "multas administrativas",
      },
      {
        country: "Rússia",
        law: "243-FZ (rotulagem) + 152-FZ (dados)",
        status: "rotulagem até 01/03/2027; coimas desde 30/05/2025",
        fine: "1–3% da receita",
      },
      {
        country: "Indonésia",
        law: "UU PDP 27/2022 + PP 33/2026",
        status: "em vigor",
        fine: "até 2% da receita",
      },
      {
        country: "EUA",
        law: "leis estaduais",
        status: "mosaico estadual, sem lei federal",
        fine: "varia por estado",
      },
    ],
    footnote: "Situação em dezembro de 2026. Informação geral, não aconselhamento jurídico — confirme as obrigações do seu caso.",
  },
  cta: {
    title: "Descubra a sua exposição em 5 minutos",
    text: "O verificador gratuito indica o nível de risco, a lista de obrigações e os prazos para a UE, Vietnã e Rússia — no seu navegador, sem enviar nada.",
    button: "Iniciar verificação gratuita",
    secondary: "Canal no Telegram",
  },
};
