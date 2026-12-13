import { HREFLANG_PAY, SITE_NAME, SITE_URL } from "@/config";
import type { Metadata } from "next";
import {
  PayGlobalSection,
  PayShell,
  PayCrossLinks,
} from "@/components/pay/Sections";

const SEO_TITLE = "Pagamento e entrega — RegKit (Global: fatura por e-mail)";
const SEO_DESCRIPTION =
  "Pagamento dos kits RegKit: peça a fatura por e-mail (pagamento por cartão Paddle em ligação). Ficheiros entregues num dia útil. Código promocional FIRST10 — 20% de desconto para os dez primeiros compradores.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/pay/pt/",
    languages: HREFLANG_PAY,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/pay/pt/`,
    locale: "pt_PT",
  },
};

export default function PayPtPage() {
  return (
    <PayShell
      badge="Pagamento — Global"
      title="Pagamento e entrega — RegKit"
      contactLabel="Dúvidas sobre o pagamento:"
      homeHref="/pt/"
      intro={
        <>
          Paga uma única fatura — sem intermediários, sem subscrições, sem débitos
          automáticos. Os ficheiros chegam por e-mail no prazo de um dia útil. O código
          promocional <span className="font-bold text-navy-900">FIRST10</span> dá 20% de
          desconto aos dez primeiros compradores: basta indicá-lo no e-mail do pedido.
        </>
      }
    >
      <PayGlobalSection lang="pt" />
      <PayCrossLinks current="pt" />
    </PayShell>
  );
}
