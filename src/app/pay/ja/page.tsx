import { HREFLANG_PAY, SITE_NAME, SITE_URL } from "@/config";
import type { Metadata } from "next";
import { PayShell, PayMarketSection, PayCrossLinks } from "@/components/pay/Sections";
import { PAY_MARKETS } from "@/components/pay/marketContent";

const c = PAY_MARKETS.ja;

export const metadata: Metadata = {
  title: c.title,
  description: c.description,
  alternates: {
    canonical: "/pay/ja/",
    languages: HREFLANG_PAY,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: c.title,
    description: c.description,
    url: `${SITE_URL}/pay/ja/`,
    locale: "ja_JP",
  },
};

export default function PayJaPage() {
  return (
    <PayShell
      badge={c.badge}
      title={c.heading}
      contactLabel={c.contactLabel}
      homeHref="/ja/"
      intro={
        <>
          {c.introBefore}
          <span className="font-bold text-navy-900">FIRST10</span>
          {c.introAfter}
        </>
      }
    >
      <PayMarketSection lang="ja" />
      <PayCrossLinks current="ja" />
    </PayShell>
  );
}
