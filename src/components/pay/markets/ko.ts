/**
 * Korean payment-page copy for the Korea market (see marketContent.ts).
 */
import type { PayMarketCopy } from "../marketContent";

export const PAY_KO: PayMarketCopy = {
  title: "결제 및 전달 — RegKit (한국: KRW · Paddle)",
  description:
    "한국에서 RegKit 키트 결제: Paddle 체크아웃으로 KRW 결제 — KakaoPay, Naver Pay, Payco, Samsung Pay, 한국 카드 지원. 파일은 영업일 기준 1일 이내에 이메일로 도착합니다. 프로모 코드 FIRST10 — 선착순 10명 20% 할인.",
  badge: "결제 — 한국",
  heading: "RegKit 결제 및 전달",
  introBefore:
    "결제는 한 장의 인보이스로 이루어집니다 — 중개자도, 구독도, 자동 청구도 없습니다. 파일은 영업일 기준 1일 이내에 이메일로 도착합니다. 프로모 코드 ",
  introAfter:
    " 코드를 언급하면 선착순 10명에게 20% 할인이 적용됩니다: 주문 이메일에 코드만 적어 주시면 됩니다.",
  contactLabel: "결제 문의:",
  marketHeading: "한국 — Paddle 체크아웃 (KRW)",
  marketChip: "KR · ₩",
  methodsHeading: "결제 수단",
  methods: [
    {
      name: "Paddle 체크아웃(연결 중)",
      note: "Paddle 계정이 승인되는 대로 직접 결제 링크가 여기에 표시됩니다; 그동안은 이메일로 주문하고 인보이스의 결제 링크에서 카드로 지불해 주세요.",
    },
    {
      name: "한국 로컬 결제",
      note: "KakaoPay, Naver Pay, Payco, Samsung Pay와 한국 신용/체크카드 — Paddle이 KRW로 지원합니다; 한국 부가가치세(VAT)는 merchant of record인 Paddle이 처리합니다.",
    },
    {
      name: "국제 카드 + PayPal",
      note: "Visa, Mastercard, Amex, JCB와 PayPal — KRW 또는 USD로 결제할 수 있습니다.",
    },
    {
      name: "인보이스 / 계좌 이체",
      note: "정식 인보이스가 필요한 기업용입니다: 주문 이메일에 회신 주시면 발행해 드립니다.",
    },
  ],
  stepsHeading: "키트를 받는 방법",
  steps: [
    "hello@regkits.com으로 이메일(또는 Telegram @regkits)을 보내 주세요: 원하는 키트와 전달받을 이메일 주소를 알려 주시면 됩니다. 20% 런칭 할인을 받으려면 FIRST10을 언급하세요.",
    "저희가 인보이스와 카드 결제 링크(법인 주문은 계좌 이체 정보)를 회신으로 보내 드립니다.",
    "결제하세요 — 영수증이 구매 증빙입니다.",
    "키트(PDF/Word/Excel + 라이선스 안내)는 영업일 기준 1일 이내에 도착합니다.",
  ],
  pricesHeading: "가격 (KRW / USD)",
  prices: [
    [
      "Korea AI Kit Core",
      "₩199,000",
      "고영향 자가 평가, AI 사용 고지, AI 콘텐츠 라벨링 가이드, 국내대리인 체크리스트와 등록부, PIPA 매핑 — PDF/Word/Excel",
    ],
    [
      "개인 맞춤 컴플라이언스 보고서",
      "₩29,000",
      "체커 결과와 짧은 입력 양식 기반: 의무 지도 + 기한 캘린더",
    ],
    [
      "EU AI Act Kit Core (EN)",
      "$149",
      "제50조 투명성 + 제4조 교육; KRW 환산액은 인보이스에서 확정됩니다",
    ],

    [
      "US State AI Kit (EN)",
      "$79",
      "콜로라도 ADMT + 캘리포니아 투명성 + 텍사스 TRAIGA + 일리노이 BIPA/AIVIA + NYC LL 144: 법률 맵, 통지서, 영향평가 템플릿, 등록부",
    ],
    [
      "Agency License",
      "$399/yr",
      "키트를 고객사에 전달할 수 있는 라이선스 + 20% 제휴 수익 공유",
    ],
  ],
  note: "Paddle 계정이 승인되는 대로 체크아웃 링크를 여기에 붙여 넣습니다 — 버튼은 자동으로 즉시 결제로 전환됩니다. 동시에 동일한 제품의 Gumroad 스토어를 준비 중입니다 — 이메일 주문은 평소와 같이 진행됩니다.",
};
