import { HREFLANG_PAY, SITE_NAME, SITE_URL } from "@/config";
import type { Metadata } from "next";
import {
  PayGlobalSection,
  PayShell,
  PayCrossLinks,
} from "@/components/pay/Sections";

const SEO_TITLE = "Pembayaran dan pengiriman — RegKit (Global: invoice e-mail)";
const SEO_DESCRIPTION =
  "Pembayaran kit RegKit: minta invoice via e-mail (pembayaran kartu Paddle sedang dihubungkan). File dikirim dalam satu hari kerja. Kode promo FIRST10 — diskon 20% untuk 10 pembeli pertama.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/pay/id/",
    languages: HREFLANG_PAY,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/pay/id/`,
    locale: "id_ID",
  },
};

export default function PayIdPage() {
  return (
    <PayShell
      badge="Pembayaran — Global"
      title="Pembayaran dan pengiriman RegKit"
      contactLabel="Pertanyaan pembayaran:"
      homeHref="/id/"
      intro={
        <>
          Anda membayar satu invoice — tanpa perantara, tanpa langganan, tanpa pemotongan
          otomatis. File dikirim ke e-mail Anda dalam satu hari kerja. Kode promo{" "}
          <span className="font-bold text-navy-900">FIRST10</span> — potongan 20% untuk
          sepuluh pembeli pertama: cukup sebutkan di e-mail pesanan Anda.
        </>
      }
    >
      <PayGlobalSection lang="id" />
      <PayCrossLinks current="id" />
    </PayShell>
  );
}
