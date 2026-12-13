import { HREFLANG_PAY, SITE_NAME, SITE_URL } from "@/config";
import type { Metadata } from "next";
import {
  PayGlobalSection,
  PayShell,
  PayCrossLinks,
} from "@/components/pay/Sections";

const SEO_TITLE = "決済と納品 — RegKit(グローバル:メール請求書)";
const SEO_DESCRIPTION =
  "RegKit キットのお支払い:メールで請求書をご請求ください(カード決済 Paddle は準備中)。ファイルは1営業日以内にメールで納品。プロモコード FIRST10 — 先着10社様 20% オフ。";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/pay/ja/",
    languages: HREFLANG_PAY,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/pay/ja/`,
    locale: "ja_JP",
  },
};

export default function PayJaPage() {
  return (
    <PayShell
      badge="決済 — グローバル"
      title="RegKit の決済と納品"
      contactLabel="決済に関するご質問:"
      homeHref="/ja/"
      intro={
        <>
          請求書1通で支払いが完了します — 仲介手数料・サブスク・自動課金はありません。ファイルは1営業日以内にメールで届きます。プロモコード{" "}
          <span className="font-bold text-navy-900">FIRST10</span> — 先着10社限定 20% オフ:
          注文メールにコードをご記入ください。
        </>
      }
    >
      <PayGlobalSection lang="ja" />
      <PayCrossLinks current="ja" />
    </PayShell>
  );
}
