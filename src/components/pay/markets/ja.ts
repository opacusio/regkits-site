/**
 * Japanese payment-page copy for the Japan market (see marketContent.ts).
 */
import type { PayMarketCopy } from "../marketContent";

export const PAY_JA: PayMarketCopy = {
  title: "決済と納品 — RegKit（日本：Paddle経由のJPY決済）",
  description:
    "日本から RegKit のキットをご購入いただけます：Paddle のチェックアウトで JPY 建て、クレジット/デビットカード（JCB含む）と PayPal に対応。ファイルは1営業日以内にメールで届きます。プロモコード FIRST10 は先着10名様限定の20%オフ。",
  badge: "決済 — 日本",
  heading: "RegKit の決済と納品",
  introBefore:
    "請求書1通で支払いが完了します — 仲介手数料・サブスク・自動課金はありません。ファイルは1営業日以内にメールで届きます。プロモコード",
  introAfter:
    "を注文メールにご記入いただくと、先着10社限定で20%オフになります。",
  contactLabel: "決済に関するお問い合わせ:",
  marketHeading: "日本 — Paddle決済（JPY）",
  marketChip: "JP · ¥",
  methodsHeading: "お支払い方法",
  methods: [
    {
      name: "Paddle決済（接続中）",
      note: "Paddle アカウントの承認後、この場所に直接の決済リンクが表示されます。それまではメールでご注文いただき、請求書のリンクからカードでお支払いください。",
    },
    {
      name: "クレジット/デビットカード（JCB含む）",
      note: "Paddle は JPY 建てのチェックアウトに対応し、消費税は Merchant of Record である Paddle が処理します。",
    },
    {
      name: "PayPal",
      note: "Paddle のチェックアウトで JPY 建てにてご利用いただけます。",
    },
    {
      name: "請求書/銀行振込",
      note: "正式な請求書が必要な法人向け：注文メールにご返信いただければ発行いたします。",
    },
  ],
  stepsHeading: "キット入手の流れ",
  steps: [
    "hello@regkits.com までメール（または Telegram @regkits）でご連絡ください：ご希望のキットと納品先のメールアドレスをお知らせください。20%の発売割引をご希望の場合は FIRST10 にご言及ください。",
    "こちらから請求書とカード決済リンク（法人のご注文の場合は銀行振込情報）を返信します。",
    "お支払いいただくと — 領収書が購入証明となります。",
    "キット（PDF/Word/Excel + ライセンスメモ）は1営業日以内に届きます。",
  ],
  pricesHeading: "価格（JPY / USD）",
  prices: [
    [
      "Japan AI Kit Core",
      "¥23,000",
      "AI事業者ガイドラインに沿ったAI利用ポリシー、APPI 通知テンプレート、自動意思決定チェックリスト、AI基本計画トラッカー — PDF/Word/Excel",
    ],
    [
      "個人向けコンプライアンス報告書",
      "¥3,200",
      "チェッカーの結果と短いインテークフォームに基づく義務マップ + 締切カレンダー",
    ],
    [
      "EU AI Act Kit Core (EN)",
      "$149",
      "第50条の透明性 + 第4条の研修。JPY 相当額は請求書で確定します",
    ],

    [
      "US State AI Kit (EN)",
      "$79",
      "コロラドADMT + カリフォルニア透明性 + テキサスTRAIGA + イリノイBIPA/AIVIA + NYC LL 144: 法マップ、通知書、影響評価テンプレート、登録簿",
    ],
    [
      "Agency License",
      "$399/yr",
      "顧客へのキット提供権 + 20%アフィリエイト報酬",
    ],
  ],
  note: "Paddle決済リンクはアカウント承認後すぐにここに反映されます — ボタンは自動的に即時カード決済に切り替わります。並行して、同じ製品を取り扱う Gumroad ストアを開設中です — メールでのご注文は通常どおり承ります。",
};
