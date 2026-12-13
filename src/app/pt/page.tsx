import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";
import { HREFLANG_HOME, SITE_NAME, SITE_URL } from "@/config";

const SEO_TITLE = "Verifique a conformidade de IA em 5 minutos — AI Act, lei de IA do Vietnã, 243-FZ";
const SEO_DESCRIPTION =
  "Autoavaliação gratuita: um questionário curto e você recebe nível de risco, lista de obrigações e prazos conforme o AI Act da UE, a lei de IA do Vietnã (134/2025/QH15 + PDPL 91/2025) e o 243-FZ da Rússia. Sem cadastro — as respostas não saem do navegador.";

export const metadata: Metadata = {
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/pt",
    languages: HREFLANG_HOME,
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: `${SITE_URL}/pt`,
    locale: "pt_PT",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og/og-default.png"],
  },
};

export default function PtHome() {
  return <CheckerApp initialLang="pt" />;
}
