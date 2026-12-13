/**
 * Korean bundle of the three legal documents for regkits.com.
 * Translated from the EN versions in terms.ts / privacy.ts / refund.ts.
 * Facts preserved verbatim: seller = ИП Копылов Андрей Петрович (ИНН 870700356425),
 * payment rails per src/components/pay/globalContent.ts (KO = global invoice flow, /pay/ko/).
 */

import type { LegalDoc, LegalDocsBundle } from "../types";

/** Terms of sale — Korean. */
const TERMS_KO: LegalDoc = {
  title: "판매 약관(공개 제안)",
  updated: "초안 v1.0 · 2026년 12월",
  intro:
    "이 약관은 아래 판매자가 regkits.com을 통해 판매하는 디지털 컴플라이언스 키트(PDF/Word/Excel 문서 세트)의 판매를 규율합니다. 주문 대금을 결제하면 본 약관에 동의한 것입니다. 이 문서는 사이트 소유자를 위한 쉬운 문장의 템플릿이며, 실제 적용 전에 변호사의 검토를 받으시기 바랍니다.",
  sections: [
    {
      h: "1. 판매자",
      p: [
        "판매자: ИП Копылов Андрей Петрович(러시아 개인사업자), ИНН 870700356425. 은행 계좌 정보는 실제로 결제하는 결제 페이지에 표시됩니다(RUB 결제는 СБП를 통한 Sberbank, VND 송금은 BIDV, USD 및 글로벌 주문은 이메일 인보이스).",
        "연락처: hello@regkits.com · Telegram @regkits.",
      ],
    },
    {
      h: "2. 제품 및 전달",
      p: [
        "제품은 디지털 문서 키트입니다. 체크리스트, 등록 대장, 정책 문서, 고지문, 교육 자료로 구성되며, 실물 배송은 없습니다.",
        "결제가 확인되면 파일과 라이선스 안내문을 귀하가 제공한 이메일로 영업일 기준 1일 이내에 발송합니다. 메일이 도착하지 않으면 이메일로 알려 주세요. 전달 문제는 무료로 해결해 드립니다.",
      ],
    },
    {
      h: "3. 주문 및 가격",
      p: [
        "주문은 이메일 또는 Telegram(제품명 + 귀하의 이메일)으로 접수하며, 결제는 결제 페이지의 경로 중 하나, 즉 한국 등 글로벌 주문은 이메일 인보이스(카드 결제 서비스 Paddle은 연동 진행 중, 한국 시장 페이지는 /pay/ko/), RUB는 СБП 또는 은행 송금(/pay/ru/), VND는 VietQR BIDV(/pay/vn/)로 진행합니다.",
        "가격은 결제 페이지에 제품별로 표시됩니다. 프로모션 코드 FIRST10은 첫 10명의 구매자에게 모든 키트를 20% 할인해 드립니다(저희 Telegram 채널에서 공지).",
      ],
    },
    {
      h: "4. 라이선스",
      p: [
        "1회 구매 = 한 회사(구매자의 법인)가 자체 계약서와 웹사이트에 맞게 수정하는 것을 포함해 문서를 내부 용도로 사용할 수 있는 라이선스입니다.",
        "키트를 재판매, 공개 또는 제3자에게 제공하려면 Agency License가 필요합니다. 자료는 정보 제공 목적이며 법률 자문에 해당하지 않습니다.",
      ],
    },
    {
      h: "5. 준거법 및 분쟁",
      p: [
        "러시아 공개 제안(오퍼타)에 따라 인보이스가 발부된 구매에는 러시아 법이 적용되고, 구매자 관할권의 소비자 보호에 관한 강행 규정이 적용되는 범위 내에서 함께 적용됩니다. 국제 주문의 경우 구매자 소재 국가의 강행적 소비자 권리는 영향을 받지 않습니다. 한국 이용자의 경우 한국 법률의 강행 규정(해당하는 경우 개인정보보호법(PIPA) 포함)도 영향을 받지 않습니다.",
        "먼저 이메일로 연락해 주세요. 전달, 파일 형식, 잘못된 제품 같은 실무적 문제는 공식 클레임보다 이메일로 더 빠르게 해결됩니다.",
      ],
    },
  ],
  note: "English version: /legal/terms/ · Русская версия: /legal/ru/terms/ · Tiếng Việt: /legal/vi/terms/ · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/ · 적용 문서: 본 약관 및 regkits.com의 결제 페이지.",
};

/** Privacy policy — Korean. */
const PRIVACY_KO: LegalDoc = {
  title: "개인정보 처리방침",
  updated: "초안 v1.0 · 2026년 12월",
  intro:
    "이 방침은 regkits.com이 어떤 개인정보를 어떤 목적으로 처리하는지 설명합니다. 사이트는 의도적으로 최소화되어 있습니다. 컴플라이언스 체커 자체는 아무것도 수집하지 않습니다. 이 템플릿은 실제 적용 전에 변호사의 검토를 받으시기 바랍니다.",
  sections: [
    {
      h: "1. 개인정보 처리자",
      p: [
        "개인정보 처리자(컨트롤러): ИП Копылов Андрей Петрович(러시아 개인사업자), ИНН 870700356425 — 연락처 hello@regkits.com. 정보주체(개인)의 개인정보 처리자로서 판매자는 러시아 개인정보 법률(152-FZ)을 따릅니다. 다른 국가 방문자에게는 해당되는 범위에서 그 국가의 강행 규정도 적용됩니다. 한국 이용자의 경우 한국 법률의 강행 규정(해당하는 경우 개인정보보호법(PIPA) 포함)은 영향을 받지 않습니다.",
      ],
    },
    {
      h: "2. 수집하는 정보와 목적",
      list: [
        "이메일 주소 — 귀하가 직접 입력하는 경우에만 수집합니다. 키트 주문, 인보이스 요청 또는 보고서·마감일 캘린더 이메일 수신 동의를 위해서입니다. 목적: 전달과 지원, 그리고 동의하신 경우 요청하신 자료 발송.",
        "주문 관련 서신 — 제품명과 결제 스크린샷(첨부한 경우)이 담긴 귀하의 이메일. 목적: 결제 확인 및 파일 전달.",
        "체커 답변 — 수집하지 않습니다. 설문은 전적으로 귀하의 브라우저에서 실행되며, 직접 인쇄하거나 이메일로 보내지 않는 한 결과는 브라우저 밖으로 나가지 않습니다.",
      ],
      p: [
        "이메일 폼은 제3자 폼 서비스(formsubmit.co)가 처리하며, 제출 내용은 판매자의 메일함으로 전달됩니다. 현재 사이트에는 애널리틱스도, 쿠키도, 추적 스크립트도 없습니다.",
      ],
    },
    {
      h: "3. 보관 및 보안",
      p: [
        "주문 관련 이메일은 제품 전달과 지원 업무에 필요한 기간 동안 판매자의 메일함에만 보관되며, 이후 요청 시 또는 12개월 동안 별도 연락이 없으면 삭제됩니다. 데이터베이스도, CRM 내보내기도, 광고용 프로필도 없습니다.",
        "서신 속 귀하의 이메일 삭제는 언제든 요청할 수 있습니다. hello@regkits.com으로 보내 주시면 확인 후 삭제합니다.",
      ],
    },
    {
      h: "4. 귀하의 권리",
      list: [
        "당사가 보유한 귀하의 개인정보(귀하의 이메일) 사본을 요청할 수 있습니다.",
        "정정 또는 삭제를 요청할 수 있습니다.",
        "추가 메일 발송에 대한 동의를 언제든 철회할 수 있습니다.",
        "러시아 법 관련 요청의 경우 Roskomnadzor에도 문의할 수 있으며, 세부 정보는 요청 시 제공합니다.",
      ],
      p: [
        "정보주체의 요청에는 영업일 기준 10일 이내에 답변합니다. 본 방침은 현지 법률의 강행 규정이 부여하는 권리를 제한하지 않습니다.",
      ],
    },
    {
      h: "5. 변경",
      p: [
        "나중에 사이트에 애널리틱스나 뉴스레터 서비스가 추가되면 스크립트를 적용하기 전에 본 방침을 업데이트하고, 수집되는 데이터를 여기에 명시적으로 나열합니다.",
      ],
    },
  ],
  note: "English version: /legal/privacy/ · Русская версия: /legal/ru/privacy/ · Tiếng Việt: /legal/vi/privacy/ · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/ · 연락처: hello@regkits.com.",
};

/** Refund policy — Korean. */
const REFUND_KO: LegalDoc = {
  title: "환불 정책",
  updated: "초안 v1.0 · 2026년 12월",
  intro:
    "RegKit 제품은 이메일로 전달되는 디지털 파일입니다. 이 페이지는 어떤 경우에 환불되는지 정합니다. 본 정책은 판매자의 선택이며, 통신판매 및 소비자 보호에 관한 강행 규정과 충돌하지 않도록 작성되었습니다. 실제 적용 전에 변호사의 검토를 받으시기 바랍니다.",
  sections: [
    {
      h: "1. 환불 기간",
      p: [
        "전달일로부터 7일: 파일을 다운로드하지 않았다면 hello@regkits.com으로 이메일을 보내 주세요. 결제에 사용한 것과 같은 경로(СБП / VietQR / 은행 인보이스)로 전액 환불해 드립니다.",
        "파일을 다운로드한 후에는 판매가 확정되어 제품을 '반품'할 수 없지만, 아래의 경우는 항상 적용됩니다.",
      ],
    },
    {
      h: "2. 항상 환불 또는 무료 처리되는 경우",
      p: [],
      list: [
        "파일이 도착하지 않았거나 손상되어 도착한 경우 — 영업일 기준 1일 이내에 재발송하거나 환불합니다.",
        "실수로 잘못된 키트를 주문했고 아직 다운로드하지 않은 경우 — 올바른 키트로 교환하거나 차액을 환불합니다.",
        "중복 결제 — 초과 금액은 전액 환불됩니다.",
      ],
    },
    {
      h: "3. 요청 방법",
      p: [
        "제품명, 결제일, 결제 참조 정보(또는 스크린샷)를 포함해 hello@regkits.com으로 이메일을 보내 주세요. 영업일 기준 2일 이내에 답변하며, 승인된 환불은 원래 결제 경로로 영업일 기준 7일 이내에 송금합니다.",
        "강행 규정인 소비자 법률에 따라 법정 철회권 또는 보증 관련 권리를 추가로 가질 수 있습니다. 본 정책은 이러한 권리를 제한하지 않습니다.",
      ],
    },
    {
      h: "4. 프로모션 구매",
      p: [
        "FIRST10 주문의 환불은 실제 결제 금액(할인된 가격)을 기준으로 계산됩니다.",
      ],
    },
  ],
  note: "English version: /legal/refund/ · Русская версия: /legal/ru/refund/ · Tiếng Việt: /legal/vi/refund/ · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/ · 연락처: hello@regkits.com · Telegram @regkits.",
};

/** Korean bundle of the three legal docs. */
export const DOCS_KO: LegalDocsBundle = {
  terms: TERMS_KO,
  privacy: PRIVACY_KO,
  refund: REFUND_KO,
};
