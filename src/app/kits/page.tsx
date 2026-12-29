import type { Metadata } from "next";
import CheckerApp from "@/components/CheckerApp";
import { HREFLANG_HOME } from "@/config";

/**
 * AI Compliance Checker home (English), preserved at /kits/ after the root
 * of regkits.com became the project hub. The locale checker routes (/ru/,
 * /vi/, ...) are unchanged and serve as the language alternates.
 */

const SEO_DESCRIPTION =
  "Free multilingual self-check for AI compliance: answer a short questionnaire and get an indicative risk verdict, applicable obligations and deadlines under the EU AI Act, Korea's AI Basic Act, Japan's AI Promotion Act, Vietnam's AI Law and PDPL, Indonesia's PDP Law, Brazil's LGPD, Mexico's LFPDPPP or Russia's 243-FZ.";

export const metadata: Metadata = {
  title:
    "AI Compliance Checker — EU AI Act, Korea, Japan, Vietnam, Indonesia, Brazil, Mexico & Russia",
  description: SEO_DESCRIPTION,
  alternates: {
    canonical: "/kits/",
    languages: {
      ...HREFLANG_HOME,
      en: "/kits/",
      "x-default": "/kits/",
    },
  },
};

export default function KitsHome() {
  return <CheckerApp initialLang="en" />;
}
