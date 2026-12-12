import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";
import { HREFLANG_HOME, SITE_NAME, SITE_URL } from "@/config";

const SEO_TITLE = "Comprueba tu cumplimiento de IA en 5 minutos — EU AI Act, ley de IA de Vietnam, 243-FZ";
const SEO_DESCRIPTION =
  "Autoevaluación gratuita: un cuestionario breve y obtienes nivel de riesgo, lista de obligaciones y plazos según el Reglamento de IA de la UE, la ley de IA de Vietnam (134/2025/QH15 + PDPL 91/2025) y el 243-FZ de Rusia. Sin registro — las respuestas no salen de tu navegador.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/es",
    languages: HREFLANG_HOME,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/es`,
    locale: "es_ES",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og/og-default.png"],
  },
};

export default function EsHome() {
  return <CheckerApp initialLang="es" />;
}
