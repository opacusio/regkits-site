import { HREFLANG_PAY, SITE_NAME, SITE_URL } from "@/config";
import type { Metadata } from "next";
import {
  PayGlobalSection,
  PayShell,
  PayCrossLinks,
} from "@/components/pay/Sections";

const SEO_TITLE = "Pago y entrega — RegKit (Global: factura por correo)";
const SEO_DESCRIPTION =
  "Pago de los kits RegKit: solicite la factura por correo electrónico (pago con tarjeta Paddle en conexión). Archivos entregados en un día laborable. Código promocional FIRST10 — 20% de descuento para los diez primeros compradores.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/pay/es/",
    languages: HREFLANG_PAY,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/pay/es/`,
    locale: "es_ES",
  },
};

export default function PayEsPage() {
  return (
    <PayShell
      badge="Pago — Global"
      title="Pago y entrega — RegKit"
      contactLabel="Dudas sobre el pago:"
      homeHref="/es/"
      intro={
        <>
          Paga una única factura — sin intermediarios, sin suscripciones, sin cargos
          automáticos. Los archivos llegan por correo electrónico en un día laborable. El
          código promocional <span className="font-bold text-navy-900">FIRST10</span> aplica
          un 20% de descuento a los diez primeros compradores: solo indíquelo en su correo
          de pedido.
        </>
      }
    >
      <PayGlobalSection lang="es" />
      <PayCrossLinks current="es" />
    </PayShell>
  );
}
