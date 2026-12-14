/**
 * Localized copy for the GLOBAL payment route per language (/pay/en/, /pay/ko/,
 * /pay/ja/, /pay/id/, /pay/es/, /pay/pt/). The global flow = invoice by e-mail
 * (card checkout via Paddle is being connected — see CHECKOUT in src/config.ts).
 * RU keeps /pay/ru/ (СБП) and VN keeps /pay/vn/ (VietQR BIDV): those rails are
 * regional and stay on their dedicated pages.
 */

export interface PayGlobalCopy {
  /** Page badge. */
  badge: string;
  /** H1. */
  title: string;
  /** Intro, split around the FIRST10 promo chip (rendered bold). */
  introBefore: string;
  introAfter: string;
  /** Label before the contact links. */
  contactLabel: string;
  /** Global section heading + body. */
  sectionHeading: string;
  sectionBody: string;
  /** Buttons. */
  orderButton: string;
  telegramButton: string;
  /** Price-list heading and rows (name, price, description). */
  pricesHeading: string;
  prices: Array<[string, string, string]>;
  /** One-line note under the section (checkout status). */
  note: string;
}

export const PAY_GLOBAL: Record<"en" | "ko" | "ja" | "id" | "es" | "pt", PayGlobalCopy> = {
  en: {
    badge: "Payment — Global",
    title: "Payment and delivery — RegKit",
    introBefore:
      "You pay a single invoice — no middlemen, no subscriptions, no auto-charges. Files arrive by e-mail within one business day. Promo code",
    introAfter:
      "gives the first ten buyers 20% off: just mention it in your order e-mail.",
    contactLabel: "Payment questions:",
    sectionHeading: "Global — invoice by e-mail (USD)",
    sectionBody:
      "Card checkout (Paddle) is being connected. To order right now, e-mail hello@regkits.com — we reply with an invoice (card payment link or bank transfer) and deliver the files within one business day. Every product below ships in English; Russian- and Vietnamese-language checkouts live on their own pages.",
    orderButton: "Order by e-mail",
    telegramButton: "Ask on Telegram",
    pricesHeading: "Products (USD, EN)",
    prices: [
      ["EU AI Act Kit Core", "$149", "6 files: checklist, register, policy, Art. 50 notices, Art. 4 training, vendor clauses"],
      ["US State AI Kit", "$79", "Colorado ADMT (SB 26-189) + CA transparency (SB 942/SB 1000, AB 2013) + TX TRAIGA + IL BIPA/AIVIA + NYC LL 144: law map, notices, impact-assessment template, register"],
      ["Personal compliance report", "$24", "based on your checker outcome + a short intake form: obligations map + deadline calendar"],
      ["Art. 4 AI Literacy Pack", "$39", "training deck, quiz and certificates for your team"],
      ["RegKit Monitor", "$29/mo", "legal-monitoring subscription: law changes, updated files"],
      ["Agency License", "$399/yr", "pass the kits to your clients + 20% affiliate share"],
    ],
    note: "Paddle checkout link will be pasted here as soon as the account is approved — the button switches to instant card payment automatically. In parallel, a Gumroad storefront with the same products is being opened — e-mail orders keep working as usual.",
  },
  ko: {
    badge: "결제 — 글로벌",
    title: "RegKit 결제 및 전달",
    introBefore:
      "한 장의 인보이스로 결제합니다 — 중개 수수료, 구독, 자동 결제 없음. 파일은 영업일 기준 1일 이내에 이메일로 전달됩니다. 프로모션 코드",
    introAfter:
      "를 주문 이메일에 적어 보내시면 첫 10명 한정 20% 할인이 적용됩니다.",
    contactLabel: "결제 문의:",
    sectionHeading: "글로벌 — 이메일 인보이스 (USD)",
    sectionBody:
      "카드 결제(Paddle) 연결이 진행 중입니다. 지금 주문하시려면 hello@regkits.com으로 이메일을 보내 주세요. 인보이스(카드 결제 링크 또는 계좌 이체)를 회신드리고, 영업일 기준 1일 이내에 파일을 전달합니다. 아래 모든 제품은 영어로 제공됩니다. 러시아(СБП)와 베트남(VietQR) 결제는 별도 페이지에서 진행됩니다.",
    orderButton: "이메일로 주문하기",
    telegramButton: "텔레그램으로 문의",
    pricesHeading: "제품 가격 (USD, 영어판)",
    prices: [
      ["EU AI Act Kit Core", "$149", "6개 파일: 체크리스트, 등록부, 정책, 제50조 공지, 제4조 교육, 벤더 계약 조항"],
      ["US State AI Kit", "$79", "콜로라도 ADMT(SB 26-189) + 캘리포니아 투명성(SB 942/SB 1000, AB 2013) + 텍사스 TRAIGA + 일리노이 BIPA/AIVIA + NYC LL 144: 법률 맵, 통지서, 영향평가 템플릿, 등록부"],
      ["맞춤 컴플라이언스 보고서", "$24", "체커 결과와 짧은 입력 양식 기반: 의무 맵 + 기한 캘린더"],
      ["Art. 4 AI 리터러시 팩", "$39", "교육 자료, 퀴즈, 수료증 템플릿"],
      ["RegKit Monitor", "$29/월", "법령 모니터링 구독: 개정 사항과 업데이트 파일 제공"],
      ["Agency License", "$399/년", "고객사에 키트 제공 가능 + 20% 제휴 수익 공유"],
    ],
    note: "Paddle 체크아웃 링크는 계정 승인되는 대로 연결됩니다 — 버튼이 자동으로 즉시 카드 결제로 전환됩니다. 동시에 동일한 제품의 Gumroad 스토어가 열리는 중입니다 — 이메일 주문은 평소와 같이 진행됩니다.",
  },
  ja: {
    badge: "決済 — グローバル",
    title: "RegKit の決済と納品",
    introBefore:
      "請求書1通で支払いが完了します — 仲介手数料・サブスク・自動課金はありません。ファイルは1営業日以内にメールで届きます。プロモコード",
    introAfter:
      "を注文メールにご記入いただくと、先着10社限定で20%オフになります。",
    contactLabel: "決済に関するご質問:",
    sectionHeading: "グローバル — メール請求書(USD)",
    sectionBody:
      "カード決済(Paddle)は準備中です。今すぐご注文の場合は hello@regkits.com までメールください。請求書(カード決済リンクまたは銀行振込)を返信し、1営業日以内にファイルを納品します。以下の製品はすべて英語版です。ロシア(СБП)とベトナム(VietQR)のお支払いは専用ページをご利用ください。",
    orderButton: "メールで注文する",
    telegramButton: "Telegramで質問する",
    pricesHeading: "製品価格(USD、英語版)",
    prices: [
      ["EU AI Act Kit Core", "$149", "6ファイル: チェックリスト、登録簿、ポリシー、第50条通知、第4条研修、ベンダー条項"],
      ["US State AI Kit", "$79", "コロラドADMT(SB 26-189) + カリフォルニア透明性(SB 942/SB 1000、AB 2013) + テキサスTRAIGA + イリノイBIPA/AIVIA + NYC LL 144: 法マップ、通知書、影響評価テンプレート、登録簿"],
      ["個人向けコンプライアンス報告書", "$24", "チェッカーの結果と短いインテークフォームに基づく義務マップ + 締切カレンダー"],
      ["Art. 4 AIリテラシーパック", "$39", "研修資料、クイズ、修了証テンプレート"],
      ["RegKit Monitor", "$29/月", "法改正モニタリング購読: 改正情報と更新ファイル"],
      ["Agency License", "$399/年", "顧客へのキット提供権 + 20%アフィリエイト報酬"],
    ],
    note: "Paddle決済リンクはアカウント承認後すぐに反映されます — ボタンは自動的に即時カード決済に切り替わります。並行して、同じ製品を取り扱う Gumroad ストアを開設中です — メールでのご注文は通常どおり承ります。",
  },
  id: {
    badge: "Pembayaran — Global",
    title: "Pembayaran dan pengiriman RegKit",
    introBefore:
      "Anda membayar satu invoice — tanpa perantara, tanpa langganan, tanpa pemotongan otomatis. File dikirim ke e-mail Anda dalam satu hari kerja. Kode promo",
    introAfter:
      "memberi potongan 20% untuk sepuluh pembeli pertama: cukup sebutkan di e-mail pesanan Anda.",
    contactLabel: "Pertanyaan pembayaran:",
    sectionHeading: "Global — invoice via e-mail (USD)",
    sectionBody:
      "Pembayaran kartu (Paddle) sedang dihubungkan. Untuk memesan sekarang, kirim e-mail ke hello@regkits.com — kami membalas dengan invoice (tautan pembayaran kartu atau transfer bank) dan mengirim file dalam satu hari kerja. Semua produk di bawah dikirim dalam bahasa Inggris; pembayaran untuk Rusia (СБП) dan Vietnam (VietQR) ada di halamannya masing-masing.",
    orderButton: "Pesan via e-mail",
    telegramButton: "Tanya via Telegram",
    pricesHeading: "Daftar produk (USD, EN)",
    prices: [
      ["EU AI Act Kit Core", "$149", "6 file: checklist, register, kebijakan, pemberitahuan Art. 50, pelatihan Art. 4, klausul vendor"],
      ["US State AI Kit", "$79", "ADMT Colorado (SB 26-189) + transparansi California (SB 942/SB 1000, AB 2013) + Texas TRAIGA + Illinois BIPA/AIVIA + NYC LL 144: peta hukum, pemberitahuan, templat penilaian dampak, register"],
      ["Laporan kepatuhan personal", "$24", "berdasarkan hasil checker Anda plus formulir isian singkat: peta kewajiban + kalender tenggat"],
      ["Art. 4 AI Literacy Pack", "$39", "materi pelatihan, kuis, dan sertifikat untuk tim Anda"],
      ["RegKit Monitor", "$29/bln", "langganan pemantauan hukum: perubahan regulasi, file terbaru"],
      ["Agency License", "$399/thn", "teruskan kit ke klien Anda + bagi hasil afiliasi 20%"],
    ],
    note: "Tautan checkout Paddle akan dipasang begitu akun disetujui — tombol otomatis beralih ke pembayaran kartu instan. Paralel, toko Gumroad dengan produk yang sama sedang dibuka — pesanan via e-mail tetap berjalan seperti biasa.",
  },
  es: {
    badge: "Pago — Global",
    title: "Pago y entrega — RegKit",
    introBefore:
      "Paga una única factura — sin intermediarios, sin suscripciones, sin cargos automáticos. Los archivos llegan por correo electrónico en un día laborable. El código promocional",
    introAfter:
      "aplica un 20% de descuento a los diez primeros compradores: solo indíquelo en su correo de pedido.",
    contactLabel: "Dudas sobre el pago:",
    sectionHeading: "Global — factura por correo electrónico (USD)",
    sectionBody:
      "El pago con tarjeta (Paddle) está en proceso de conexión. Para pedir ahora mismo, escriba a hello@regkits.com — respondemos con una factura (enlace de pago con tarjeta o transferencia bancaria) y entregamos los archivos en un día laborable. Todos los productos siguientes se entregan en inglés; los pagos para Rusia (СБП) y Vietnam (VietQR) tienen sus propias páginas.",
    orderButton: "Pedir por correo",
    telegramButton: "Preguntar por Telegram",
    pricesHeading: "Productos (USD, EN)",
    prices: [
      ["EU AI Act Kit Core", "$149", "6 archivos: checklist, registro, política, avisos art. 50, formación art. 4, cláusulas para proveedores"],
      ["US State AI Kit", "$79", "ADMT de Colorado (SB 26-189) + transparencia de California (SB 942/SB 1000, AB 2013) + Texas TRAIGA + Illinois BIPA/AIVIA + NYC LL 144: mapa de leyes, avisos, plantilla de evaluación de impacto, registro"],
      ["Informe personal de cumplimiento", "$24", "basado en el resultado del checker y un breve formulario: mapa de obligaciones + calendario de plazos"],
      ["Art. 4 AI Literacy Pack", "$39", "material de formación, test y certificados para su equipo"],
      ["RegKit Monitor", "$29/mes", "suscripción de seguimiento legal: cambios normativos y archivos actualizados"],
      ["Agency License", "$399/año", "entregue los kits a sus clientes + 20% de comisión de afiliado"],
    ],
    note: "El enlace de Paddle se incorporará en cuanto se apruebe la cuenta — el botón cambiará automáticamente al pago instantáneo con tarjeta. En paralelo abrimos una tienda en Gumroad con los mismos productos — los pedidos por correo siguen funcionando con normalidad.",
  },
  pt: {
    badge: "Pagamento — Global",
    title: "Pagamento e entrega — RegKit",
    introBefore:
      "Paga uma única fatura — sem intermediários, sem subscrições, sem débitos automáticos. Os ficheiros chegam por e-mail no prazo de um dia útil. O código promocional",
    introAfter:
      "dá 20% de desconto aos dez primeiros compradores: basta indicá-lo no e-mail do pedido.",
    contactLabel: "Dúvidas sobre o pagamento:",
    sectionHeading: "Global — fatura por e-mail (USD)",
    sectionBody:
      "O pagamento por cartão (Paddle) está a ser ligado. Para encomendar já, escreva para hello@regkits.com — respondemos com uma fatura (link de pagamento por cartão ou transferência bancária) e entregamos os ficheiros num dia útil. Todos os produtos abaixo são entregues em inglês; os pagamentos para a Rússia (СБП) e o Vietname (VietQR) têm páginas próprias.",
    orderButton: "Encomendar por e-mail",
    telegramButton: "Perguntar no Telegram",
    pricesHeading: "Produtos (USD, EN)",
    prices: [
      ["EU AI Act Kit Core", "$149", "6 ficheiros: checklist, registo, política, avisos art. 50.º, formação art. 4.º, cláusulas para fornecedores"],
      ["US State AI Kit", "$79", "ADMT do Colorado (SB 26-189) + transparência da Califórnia (SB 942/SB 1000, AB 2013) + Texas TRAIGA + Illinois BIPA/AIVIA + NYC LL 144: mapa de leis, avisos, modelo de avaliação de impacto, registo"],
      ["Relatório pessoal de conformidade", "$24", "baseado no resultado do checker e num breve formulário: mapa de obrigações + calendário de prazos"],
      ["Art. 4 AI Literacy Pack", "$39", "materiais de formação, quiz e certificados para a equipa"],
      ["RegKit Monitor", "$29/mês", "subscrição de monitorização legal: alterações legislativas e ficheiros atualizados"],
      ["Agency License", "$399/ano", "entregue os kits aos seus clientes + 20% de partilha de afiliado"],
    ],
    note: "O link de checkout Paddle será inserido assim que a conta for aprovada — o botão passa automaticamente a pagamento instantâneo por cartão. Em paralelo estamos a abrir uma loja Gumroad com os mesmos produtos — as encomendas por e-mail continuam a funcionar normalmente.",
  },
};
