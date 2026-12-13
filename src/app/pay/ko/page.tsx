import { HREFLANG_PAY, SITE_NAME, SITE_URL } from "@/config";
import type { Metadata } from "next";
import {
  PayGlobalSection,
  PayShell,
  PayCrossLinks,
} from "@/components/pay/Sections";

const SEO_TITLE = "결제 및 전달 — RegKit (글로벌: 이메일 인보이스)";
const SEO_DESCRIPTION =
  "RegKit 키트 결제: 이메일로 인보이스를 요청하세요(카드 결제 Paddle 연결 중). 파일은 영업일 기준 1일 이내 이메일 전달. 프로모션 코드 FIRST10 — 첫 10명 20% 할인.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/pay/ko/",
    languages: HREFLANG_PAY,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/pay/ko/`,
    locale: "ko_KR",
  },
};

export default function PayKoPage() {
  return (
    <PayShell
      badge="결제 — 글로벌"
      title="결제 및 전달 — RegKit"
      contactLabel="결제 문의:"
      homeHref="/ko/"
      intro={
        <>
          한 장의 인보이스로 결제가 완료됩니다 — 중개 수수료, 구독, 자동 결제 없음. 파일은
          영업일 기준 1일 이내에 이메일로 전달됩니다. 프로모션 코드{" "}
          <span className="font-bold text-navy-900">FIRST10</span> — 첫 10명 한정 20% 할인:
          주문 이메일에 코드를 적어 보내 주세요.
        </>
      }
    >
      <PayGlobalSection lang="ko" />
      <PayCrossLinks current="ko" />
    </PayShell>
  );
}
