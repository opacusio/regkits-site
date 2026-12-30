import type { Lang } from "@/types";

/**
 * Translations for the two project marketing pages: /store/ (Agent Store)
 * and /geo/ (GEO Journal). The legacy root URLs /store/ and /geo/ stay
 * Russian (the projects' home language, same convention as the legacy
 * jurisdiction pages); every other language lives at /{lang}/store/ and
 * /{lang}/geo/. Product names and prices are proper nouns and stay as-is.
 */

export interface StoreDict {
  metaTitle: string;
  metaDesc: string;
  sub: string;
  catalogBtn: string;
  catalogHeading: string;
  p1t: string; p1d: string;
  p2t: string; p2d: string;
  p3t: string; p3d: string;
  p4t: string; p4d: string;
  p5t: string; p5d: string;
  notePre: string;  // text before the @Newagentstorebot link
  notePost: string; // text after the bot link, before the store domain link
  noteDot: string;  // sentence punctuation after the store domain link
}

export interface GeoDict {
  metaTitle: string;
  metaDesc: string;
  h1: string;
  sub: string;
  startCta: string;
  articlesHeading: string;
  a1: string;
  a2: string;
  a3: string;
  notePre: string;  // text before the Agent Store link
  notePost: string; // text after the link
}

export const STORE: Record<Lang, StoreDict> = {
  ru: {
    metaTitle: "Agent Store — Newagentstore | regkits.com",
    metaDesc:
      "Newagentstore — цифровые продукты для эпохи ИИ-агентов: GEO Auditor, Vibe-Code Reviewer, Landing Compliance Checker, SaaS Landing Starter Kit. Оплата криптой, доставка мгновенно. Каталог в Telegram-боте @Newagentstorebot.",
    sub: "Цифровые продукты для эпохи ИИ-агентов. Оплата криптой, доставка мгновенно: купил — применил за 5 минут.",
    catalogBtn: "Каталог в Telegram: @Newagentstorebot",
    catalogHeading: "Каталог — 5 продуктов",
    p1t: "GEO Auditor — аудит цитируемости в ИИ-движках",
    p1d: "Навык для Claude: оценивает статью по 8 факторам цитируемости (ChatGPT, Perplexity, AI Overviews), ставит балл из 80 и переписывает слабые места.",
    p2t: "Vibe-Code Reviewer — аудит ИИ-собранных приложений",
    p2d: "Находит уязвимости в проектах, собранных Lovable/Bolt/v0: утечки ключей, дыры в auth, отсутствие RLS — со сниппетами исправлений.",
    p3t: "Landing Compliance Checker — аудит лендинга на юр-риски",
    p3d: "Проверяет лендинг и рекламные тексты по 10 блокам (согласия у форм, cookie, дисклеймеры, earnings claims, автопродление), ставит балл риска из 100 и даёт готовые формулировки для вставки. Партнёр навыка AI Compliance Checker с regkits.com.",
    p4t: "SaaS Landing Starter Kit",
    p4d: "Готовый тёмный лендинг без зависимостей (чистый HTML/CSS) + мастер-промпт для пересборки в Lovable/Bolt + инструкция по подключению крипто-оплаты.",
    p5t: "Answer-Checklist — 10 пунктов перед публикацией",
    p5d: "Бесплатный навык: чек-лист, который делает статью цитируемой для ChatGPT, Perplexity и Google AI Overviews. Забирайте и делитесь.",
    notePre: "Покупка и выдача файлов — через Telegram-бота ",
    notePost: ": каталог, оплата в криптовалюте, файлы приходят в чат сразу после оплаты. Лендинг магазина — ",
    noteDot: ".",
  },
  en: {
    metaTitle: "Agent Store — Newagentstore | regkits.com",
    metaDesc:
      "Digital products for the AI-agent era: GEO Auditor, Vibe-Code Reviewer, Landing Compliance Checker, SaaS Landing Starter Kit. Crypto payment, instant delivery. Catalog in the Telegram bot @Newagentstorebot.",
    sub: "Digital products for the AI-agent era. Crypto payment, instant delivery: buy — apply in 5 minutes.",
    catalogBtn: "Catalog in Telegram: @Newagentstorebot",
    catalogHeading: "Catalog — 5 products",
    p1t: "GEO Auditor — citability audit for AI engines",
    p1d: "A skill for Claude: scores an article against 8 citability factors (ChatGPT, Perplexity, AI Overviews), gives a score out of 80 and rewrites the weak spots.",
    p2t: "Vibe-Code Reviewer — audit of AI-built apps",
    p2d: "Finds vulnerabilities in projects assembled with Lovable/Bolt/v0: leaked keys, auth holes, missing RLS — with fix snippets.",
    p3t: "Landing Compliance Checker — legal-risk audit of your landing",
    p3d: "Checks a landing page and ad copy across 10 blocks (form consents, cookies, disclaimers, earnings claims, auto-renewal), gives a risk score out of 100 and ready-to-paste wording. Companion to the AI Compliance Checker skill on regkits.com.",
    p4t: "SaaS Landing Starter Kit",
    p4d: "A ready dark landing page with zero dependencies (pure HTML/CSS) + a master prompt to rebuild it in Lovable/Bolt + a crypto-payment setup guide.",
    p5t: "Answer-Checklist — 10 checks before publishing",
    p5d: "Free skill: a checklist that makes an article citable for ChatGPT, Perplexity and Google AI Overviews. Take it and share it.",
    notePre: "Purchase and file delivery — via the Telegram bot ",
    notePost: ": catalog, crypto payment, files arrive in the chat right after payment. Store landing — ",
    noteDot: ".",
  },
  pt: {
    metaTitle: "Agent Store — Newagentstore | regkits.com",
    metaDesc:
      "Produtos digitais para a era dos agentes de IA: GEO Auditor, Vibe-Code Reviewer, Landing Compliance Checker, SaaS Landing Starter Kit. Pagamento em cripto, entrega instantânea. Catálogo no bot do Telegram @Newagentstorebot.",
    sub: "Produtos digitais para a era dos agentes de IA. Pagamento em cripto, entrega instantânea: comprou — aplica em 5 minutos.",
    catalogBtn: "Catálogo no Telegram: @Newagentstorebot",
    catalogHeading: "Catálogo — 5 produtos",
    p1t: "GEO Auditor — auditoria de citabilidade em motores de IA",
    p1d: "Competência para Claude: avalia o artigo segundo 8 fatores de citabilidade (ChatGPT, Perplexity, AI Overviews), dá uma pontuação de 80 e reescreve os pontos fracos.",
    p2t: "Vibe-Code Reviewer — auditoria de apps criados com IA",
    p2d: "Encontra vulnerabilidades em projetos montados com Lovable/Bolt/v0: chaves expostas, falhas de autenticação, ausência de RLS — com trechos de correção.",
    p3t: "Landing Compliance Checker — auditoria jurídica da landing page",
    p3d: "Verifica a landing page e os textos publicitários em 10 blocos (consentimentos dos formulários, cookies, disclaimers, alegações de ganhos, renovação automática), dá uma pontuação de risco de 100 e oferece formulários prontos a inserir. Parceiro da competência AI Compliance Checker do regkits.com.",
    p4t: "SaaS Landing Starter Kit",
    p4d: "Landing page escura pronta a usar sem dependências (HTML/CSS puro) + master prompt para reconstruir no Lovable/Bolt + instruções para ligar pagamentos em cripto.",
    p5t: "Answer-Checklist — 10 verificações antes de publicar",
    p5d: "Competência gratuita: um checklist que torna o artigo citável para ChatGPT, Perplexity e Google AI Overviews. Pegue e partilhe.",
    notePre: "Compra e entrega de ficheiros — através do bot do Telegram ",
    notePost: ": catálogo, pagamento em criptomoeda, os ficheiros chegam ao chat logo após o pagamento. Landing da loja — ",
    noteDot: ".",
  },
  es: {
    metaTitle: "Agent Store — Newagentstore | regkits.com",
    metaDesc:
      "Productos digitales para la era de los agentes de IA: GEO Auditor, Vibe-Code Reviewer, Landing Compliance Checker, SaaS Landing Starter Kit. Pago en cripto, entrega instantánea. Catálogo en el bot de Telegram @Newagentstorebot.",
    sub: "Productos digitales para la era de los agentes de IA. Pago en cripto, entrega instantánea: compras — aplicas en 5 minutos.",
    catalogBtn: "Catálogo en Telegram: @Newagentstorebot",
    catalogHeading: "Catálogo — 5 productos",
    p1t: "GEO Auditor — auditoría de citabilidad en motores de IA",
    p1d: "Habilidad para Claude: evalúa el artículo según 8 factores de citabilidad (ChatGPT, Perplexity, AI Overviews), da una puntuación sobre 80 y reescribe los puntos débiles.",
    p2t: "Vibe-Code Reviewer — auditoría de apps creadas con IA",
    p2d: "Encuentra vulnerabilidades en proyectos montados con Lovable/Bolt/v0: claves filtradas, agujeros de autenticación, ausencia de RLS — con fragmentos de corrección.",
    p3t: "Landing Compliance Checker — auditoría legal de la landing",
    p3d: "Revisa la landing y los textos publicitarios en 10 bloques (consentimientos de formularios, cookies, disclaimers, promesas de ingresos, renovación automática), da una puntuación de riesgo sobre 100 y ofrece textos listos para pegar. Compañero de la habilidad AI Compliance Checker de regkits.com.",
    p4t: "SaaS Landing Starter Kit",
    p4d: "Landing oscura lista para usar sin dependencias (HTML/CSS puro) + master prompt para rearmarla en Lovable/Bolt + guía para conectar pagos en cripto.",
    p5t: "Answer-Checklist — 10 comprobaciones antes de publicar",
    p5d: "Habilidad gratuita: un checklist que hace el artículo citable para ChatGPT, Perplexity y Google AI Overviews. Tómalo y compártelo.",
    notePre: "Compra y entrega de archivos — a través del bot de Telegram ",
    notePost: ": catálogo, pago en criptomonedas, los archivos llegan al chat justo después del pago. Landing de la tienda — ",
    noteDot: ".",
  },
  vi: {
    metaTitle: "Agent Store — Newagentstore | regkits.com",
    metaDesc:
      "Sản phẩm số cho thời đại AI-agent: GEO Auditor, Vibe-Code Reviewer, Landing Compliance Checker, SaaS Landing Starter Kit. Thanh toán crypto, giao hàng tức thì. Danh mục trong bot Telegram @Newagentstorebot.",
    sub: "Sản phẩm số cho thời đại AI-agent. Thanh toán bằng crypto, giao hàng ngay: mua — áp dụng trong 5 phút.",
    catalogBtn: "Danh mục trên Telegram: @Newagentstorebot",
    catalogHeading: "Danh mục — 5 sản phẩm",
    p1t: "GEO Auditor — kiểm tra khả năng được trích dẫn trên công cụ AI",
    p1d: "Kỹ năng dành cho Claude: chấm bài viết theo 8 yếu tố citability (ChatGPT, Perplexity, AI Overviews), cho điểm trên 80 và viết lại các phần yếu.",
    p2t: "Vibe-Code Reviewer — kiểm toán ứng dụng dựng bằng AI",
    p2d: "Phát hiện lỗ hổng trong các dự án dựng bằng Lovable/Bolt/v0: rò rỉ key, lỗi xác thực, thiếu RLS — kèm đoạn mã sửa lỗi.",
    p3t: "Landing Compliance Checker — kiểm tra rủi ro pháp lý của landing page",
    p3d: "Kiểm tra landing page và nội dung quảng cáo theo 10 khối (đồng ý của biểu mẫu, cookie, miễn trừ, cam kết thu nhập, tự động gia hạn), chấm điểm rủi ro trên 100 và đưa ra câu chữ sẵn sàng dán vào. Công cụ đôi với kỹ năng AI Compliance Checker của regkits.com.",
    p4t: "SaaS Landing Starter Kit",
    p4d: "Landing page tối sẵn sàng không phụ thuộc (HTML/CSS thuần) + master prompt để dựng lại trong Lovable/Bolt + hướng dẫn kết nối thanh toán crypto.",
    p5t: "Answer-Checklist — 10 mục kiểm tra trước khi đăng",
    p5d: "Kỹ năng miễn phí: checklist giúp bài viết dễ được trích dẫn bởi ChatGPT, Perplexity và Google AI Overviews. Tải về và chia sẻ.",
    notePre: "Mua hàng và nhận tệp — qua bot Telegram ",
    notePost: ": danh mục, thanh toán bằng tiền mã hóa, tệp gửi vào chat ngay sau khi thanh toán. Landing của cửa hàng — ",
    noteDot: ".",
  },
  ko: {
    metaTitle: "Agent Store — Newagentstore | regkits.com",
    metaDesc:
      "AI 에이전트 시대를 위한 디지털 프로덕트: GEO Auditor, Vibe-Code Reviewer, Landing Compliance Checker, SaaS Landing Starter Kit. 암호화폐 결제, 즉시 전송. 텔레그램 봇 @Newagentstorebot 카탈로그.",
    sub: "AI 에이전트 시대를 위한 디지털 프로덕트. 암호화폐 결제, 즉시 전송: 구매 후 5분 만에 바로 사용.",
    catalogBtn: "텔레그램 카탈로그: @Newagentstorebot",
    catalogHeading: "카탈로그 — 5개 제품",
    p1t: "GEO Auditor — AI 엔진 인용성 감사",
    p1d: "Claude용 스킬: 아티클을 8가지 인용성 요인(ChatGPT, Perplexity, AI Overviews)으로 채점해 80점 만점의 점수를 주고 약한 부분을 다시 씁니다.",
    p2t: "Vibe-Code Reviewer — AI로 만든 앱 감사",
    p2d: "Lovable/Bolt/v0로 조립한 프로젝트의 취약점을 찾습니다: 키 노출, 인증 구멍, RLS 부재 — 수정 스니펫 포함.",
    p3t: "Landing Compliance Checker — 랜딩 법적 리스크 감사",
    p3d: "랜딩과 광고 문구를 10개 블록(폼 동의, 쿠키, 면책 조항, 수익 주장, 자동 갱신)으로 점검하고 100점 만점 위험 점수와 바로 넣을 수 있는 문구를 제공합니다. regkits.com의 AI Compliance Checker 스킬과 짝을 이루는 도구입니다.",
    p4t: "SaaS Landing Starter Kit",
    p4d: "의존성 없는 다크 랜딩 완성본(순수 HTML/CSS) + Lovable/Bolt로 재구성하는 마스터 프롬프트 + 크립토 결제 연동 가이드.",
    p5t: "Answer-Checklist — 게시 전 10가지 점검",
    p5d: "무료 스킬: 아티클을 ChatGPT, Perplexity, Google AI Overviews에 인용되기 쉽게 만드는 체크리스트. 가져가서 공유하세요.",
    notePre: "구매와 파일 전송 — 텔레그램 봇 ",
    notePost: "을 통해: 카탈로그, 암호화폐 결제, 결제 직후 파일이 채팅으로 전송됩니다. 스토어 랜딩 — ",
    noteDot: ".",
  },
  ja: {
    metaTitle: "Agent Store — Newagentstore | regkits.com",
    metaDesc:
      "AIエージェント時代のためのデジタル製品：GEO Auditor、Vibe-Code Reviewer、Landing Compliance Checker、SaaS Landing Starter Kit。暗号資産決済、即時納品。Telegramボット @Newagentstorebot のカタログ。",
    sub: "AIエージェント時代のためのデジタル製品。暗号資産で支払い、即時納品：買ったら5分で使えます。",
    catalogBtn: "Telegramカタログ：@Newagentstorebot",
    catalogHeading: "カタログ — 製品5点",
    p1t: "GEO Auditor — AIエンジン引用性監査",
    p1d: "Claude用スキル：記事を8つの引用性要素（ChatGPT、Perplexity、AI Overviews）で採点し、80点満点で評価、弱点を書き直します。",
    p2t: "Vibe-Code Reviewer — AI構築アプリの監査",
    p2d: "Lovable/Bolt/v0で組み立てたプロジェクトの脆弱性を検出：キーの漏えい、認証の穴、RLSの欠落 — 修正スニペット付き。",
    p3t: "Landing Compliance Checker — ランディングの法的リスク監査",
    p3d: "ランディングと広告文を10ブロック（フォームの同意、Cookie、免責事項、収益主張、自動更新）でチェックし、100点満点のリスクスコアと貼り付けるだけの文面を提供します。regkits.comのAI Compliance Checkerスキルの姉妹ツールです。",
    p4t: "SaaS Landing Starter Kit",
    p4d: "依存関係ゼロで使えるダークランディング完成品（純粋なHTML/CSS）+ Lovable/Boltで再構築するマスタープロンプト + 暗号資産決済の接続ガイド。",
    p5t: "Answer-Checklist — 公開前の10項目チェック",
    p5d: "無料スキル：記事をChatGPT、Perplexity、Google AI Overviewsに引用されやすくするチェックリスト。自由にお持ちください。",
    notePre: "購入とファイルの受け渡し — Telegramボット ",
    notePost: " 経由：カタログ、暗号資産決済、決済確認後すぐにチャットへファイルが届きます。ストアランディング — ",
    noteDot: "。",
  },
  id: {
    metaTitle: "Agent Store — Newagentstore | regkits.com",
    metaDesc:
      "Produk digital untuk era AI-agent: GEO Auditor, Vibe-Code Reviewer, Landing Compliance Checker, SaaS Landing Starter Kit. Bayar kripto, langsung dikirim. Katalog di bot Telegram @Newagentstorebot.",
    sub: "Produk digital untuk era AI-agent. Bayar dengan kripto, langsung dikirim: beli — pakai dalam 5 menit.",
    catalogBtn: "Katalog di Telegram: @Newagentstorebot",
    catalogHeading: "Katalog — 5 produk",
    p1t: "GEO Auditor — audit sitabilitas di mesin AI",
    p1d: "Skill untuk Claude: menilai artikel berdasarkan 8 faktor sitabilitas (ChatGPT, Perplexity, AI Overviews), memberi skor dari 80 dan menulis ulang bagian lemahnya.",
    p2t: "Vibe-Code Reviewer — audit aplikasi yang dibangun dengan AI",
    p2d: "Menemukan kerentanan pada proyek yang dirakit dengan Lovable/Bolt/v0: kunci bocor, celah autentikasi, RLS hilang — lengkap dengan cuplikan perbaikan.",
    p3t: "Landing Compliance Checker — audit risiko hukum landing page",
    p3d: "Memeriksa landing page dan teks iklan di 10 blok (persetujuan formulir, cookie, disclaimers, klaim penghasilan, perpanjangan otomatis), memberi skor risiko dari 100 dan kalimat siap tempel. Pendamping skill AI Compliance Checker di regkits.com.",
    p4t: "SaaS Landing Starter Kit",
    p4d: "Landing page gelap siap pakai tanpa dependensi (HTML/CSS murni) + master prompt untuk membangun ulang di Lovable/Bolt + panduan menyambungkan pembayaran kripto.",
    p5t: "Answer-Checklist — 10 pemeriksaan sebelum publikasi",
    p5d: "Skill gratis: checklist yang membuat artikel mudah dikutip ChatGPT, Perplexity, dan Google AI Overviews. Ambil dan bagikan.",
    notePre: "Pembelian dan pengiriman file — melalui bot Telegram ",
    notePost: ": katalog, pembayaran kripto, file masuk ke chat segera setelah pembayaran. Landing toko — ",
    noteDot: ".",
  },
};

export const GEO: Record<Lang, GeoDict> = {
  ru: {
    metaTitle: "GEO Journal — Generative Engine Optimization | regkits.com",
    metaDesc:
      "Журнал о GEO (Generative Engine Optimization) и ИИ-поиске: как попасть в ответы ChatGPT, Perplexity и Google AI Overviews. Практика цитируемости в ИИ-движках.",
    h1: "Журнал о GEO и ИИ-поиске",
    sub: "ИИ-поиск забрал клики. GEO (Generative Engine Optimization) — о том, как попадать в ответы ChatGPT, Perplexity и Google AI Overviews: практика цитируемости вместо позиций в выдаче.",
    startCta: "Начать с «Что такое GEO»",
    articlesHeading: "Статьи",
    a1: "Что такое GEO (Generative Engine Optimization) простыми словами — 2026",
    a2: "Как попасть в ответы ChatGPT и Perplexity: 8 факторов цитируемости",
    a3: "GEO vs SEO: отличия в таблице и стратегия на 2026 год",
    notePre: "Журнал выходит на восьми языках: русская версия — geo.regkits.com, переводы — regkits.com/journal/. Связанные инструменты: GEO Auditor в ",
    notePost: " и бесплатный Answer-Checklist.",
  },
  en: {
    metaTitle: "GEO Journal — Generative Engine Optimization | regkits.com",
    metaDesc:
      "A journal about GEO (Generative Engine Optimization) and AI search: how to get into the answers of ChatGPT, Perplexity and Google AI Overviews. Citability practice for AI engines.",
    h1: "A journal about GEO and AI search",
    sub: "AI search took the clicks. GEO (Generative Engine Optimization) is about getting into the answers of ChatGPT, Perplexity and Google AI Overviews: citability practice instead of rankings.",
    startCta: "Start with “What is GEO”",
    articlesHeading: "Articles",
    a1: "What is GEO (Generative Engine Optimization) in plain words — 2026",
    a2: "How to get into ChatGPT and Perplexity answers: 8 citability factors",
    a3: "GEO vs SEO: differences in a table and a 2026 strategy",
    notePre: "The journal is published in eight languages: the Russian original at geo.regkits.com, translations at regkits.com/journal/. Related tools: GEO Auditor in ",
    notePost: " and the free Answer-Checklist.",
  },
  pt: {
    metaTitle: "GEO Journal — Generative Engine Optimization | regkits.com",
    metaDesc:
      "Revista sobre GEO (Generative Engine Optimization) e busca com IA: como entrar nas respostas do ChatGPT, Perplexity e Google AI Overviews. Prática de citabilidade em motores de IA.",
    h1: "Revista sobre GEO e busca com IA",
    sub: "A busca com IA levou os cliques. GEO (Generative Engine Optimization) — como entrar nas respostas do ChatGPT, Perplexity e Google AI Overviews: prática de citabilidade em vez de posições na SERP.",
    startCta: "Começar por «O que é GEO»",
    articlesHeading: "Artigos",
    a1: "O que é GEO (Generative Engine Optimization) em palavras simples — 2026",
    a2: "Como entrar nas respostas do ChatGPT e Perplexity: 8 fatores de citabilidade",
    a3: "GEO vs SEO: diferenças em tabela e estratégia para 2026",
    notePre: "A revista é publicada em oito idiomas: o original em russo está em geo.regkits.com e as traduções em regkits.com/journal/. Ferramentas relacionadas: GEO Auditor no ",
    notePost: " e o gratuito Answer-Checklist.",
  },
  es: {
    metaTitle: "GEO Journal — Generative Engine Optimization | regkits.com",
    metaDesc:
      "Revista sobre GEO (Generative Engine Optimization) y búsqueda con IA: cómo entrar en las respuestas de ChatGPT, Perplexity y Google AI Overviews. Práctica de citabilidad en motores de IA.",
    h1: "Revista sobre GEO y búsqueda con IA",
    sub: "La búsqueda con IA se llevó los clics. GEO (Generative Engine Optimization) — cómo entrar en las respuestas de ChatGPT, Perplexity y Google AI Overviews: práctica de citabilidad en vez de posiciones en la SERP.",
    startCta: "Empezar por «Qué es GEO»",
    articlesHeading: "Artículos",
    a1: "Qué es GEO (Generative Engine Optimization) en palabras sencillas — 2026",
    a2: "Cómo entrar en las respuestas de ChatGPT y Perplexity: 8 factores de citabilidad",
    a3: "GEO vs SEO: diferencias en una tabla y estrategia para 2026",
    notePre: "La revista se publica en ocho idiomas: el original en ruso está en geo.regkits.com y las traducciones en regkits.com/journal/. Herramientas relacionadas: GEO Auditor en ",
    notePost: " y el gratuito Answer-Checklist.",
  },
  vi: {
    metaTitle: "GEO Journal — Generative Engine Optimization | regkits.com",
    metaDesc:
      "Tạp chí về GEO (Generative Engine Optimization) và tìm kiếm bằng AI: cách xuất hiện trong câu trả lời của ChatGPT, Perplexity và Google AI Overviews. Thực hành citability trên công cụ AI.",
    h1: "Tạp chí về GEO và tìm kiếm bằng AI",
    sub: "Tìm kiếm bằng AI đã lấy đi các lượt nhấp. GEO (Generative Engine Optimization) — cách xuất hiện trong câu trả lời của ChatGPT, Perplexity và Google AI Overviews: luyện citability thay vì vị trí xếp hạng.",
    startCta: "Bắt đầu từ «GEO là gì»",
    articlesHeading: "Bài viết",
    a1: "GEO (Generative Engine Optimization) là gì, giải thích đơn giản — 2026",
    a2: "Cách xuất hiện trong câu trả lời của ChatGPT và Perplexity: 8 yếu tố citability",
    a3: "GEO vs SEO: khác biệt trong bảng và chiến lược cho 2026",
    notePre: "Tạp chí phát hành bằng tám ngôn ngữ: bản tiếng Nga gốc tại geo.regkits.com, bản dịch tại regkits.com/journal/. Công cụ liên quan: GEO Auditor trong ",
    notePost: " và Answer-Checklist miễn phí.",
  },
  ko: {
    metaTitle: "GEO Journal — Generative Engine Optimization | regkits.com",
    metaDesc:
      "GEO(Generative Engine Optimization)와 AI 검색 저널: ChatGPT, Perplexity, Google AI Overviews 답변에 등장하는 법. AI 엔진 인용성 실전 가이드.",
    h1: "GEO·AI 검색 저널",
    sub: "AI 검색이 클릭을 가져갔습니다. GEO(Generative Engine Optimization) — ChatGPT, Perplexity, Google AI Overviews 답변에 등장하는 법: 순위 대신 인용성을 기르는 실전 노하우.",
    startCta: "«GEO란 무엇인가»부터 시작",
    articlesHeading: "아티클",
    a1: "GEO(Generative Engine Optimization)란 무엇인가 — 2026",
    a2: "ChatGPT·Perplexity 답변에 등장하는 법: 8가지 인용성 요인",
    a3: "GEO vs SEO: 표로 정리한 차이와 2026년 전략",
    notePre: "저널은 8개 언어로 발행됩니다: 러시아어 원문은 geo.regkits.com, 번역본은 regkits.com/journal/에 있습니다. 관련 도구: ",
    notePost: "의 GEO Auditor와 무료 Answer-Checklist.",
  },
  ja: {
    metaTitle: "GEO Journal — Generative Engine Optimization | regkits.com",
    metaDesc:
      "GEO(Generative Engine Optimization)とAI検索のジャーナル：ChatGPT、Perplexity、Google AI Overviewsの回答に引用される方法。AIエンジンでの引用性の実践。",
    h1: "GEOとAI検索のジャーナル",
    sub: "AI検索がクリックを奪いました。GEO(Generative Engine Optimization) — ChatGPT、Perplexity、Google AI Overviewsの回答に引用される方法：順位ではなく引用性を磨く実践ノウハウ。",
    startCta: "「GEOとは何か」から始める",
    articlesHeading: "記事",
    a1: "GEO(Generative Engine Optimization)とは何か、わかりやすく解説 — 2026",
    a2: "ChatGPTとPerplexityの回答に引用される方法：8つの引用性要素",
    a3: "GEO vs SEO：表で見る違いと2026年の戦略",
    notePre: "ジャーナルは8言語で発行しています：ロシア語原文は geo.regkits.com、翻訳版は regkits.com/journal/。関連ツール：",
    notePost: " の GEO Auditor と無料の Answer-Checklist。",
  },
  id: {
    metaTitle: "GEO Journal — Generative Engine Optimization | regkits.com",
    metaDesc:
      "Jurnal tentang GEO (Generative Engine Optimization) dan pencarian AI: cara muncul di jawaban ChatGPT, Perplexity, dan Google AI Overviews. Praktik sitabilitas di mesin AI.",
    h1: "Jurnal tentang GEO dan pencarian AI",
    sub: "Pencarian AI mengambil klik. GEO (Generative Engine Optimization) — cara muncul di jawaban ChatGPT, Perplexity, dan Google AI Overviews: latihan sitabilitas, bukan sekadar peringkat.",
    startCta: "Mulai dari «Apa itu GEO»",
    articlesHeading: "Artikel",
    a1: "Apa itu GEO (Generative Engine Optimization) secara sederhana — 2026",
    a2: "Cara muncul di jawaban ChatGPT dan Perplexity: 8 faktor sitabilitas",
    a3: "GEO vs SEO: perbedaan dalam tabel dan strategi 2026",
    notePre: "Jurnal terbit dalam delapan bahasa: asli bahasa Rusia di geo.regkits.com, terjemahan di regkits.com/journal/. Alat terkait: GEO Auditor di ",
    notePost: " dan Answer-Checklist gratis.",
  },
};
