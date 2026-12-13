import type { Metadata, Viewport } from "next";
import { ANALYTICS, SITE_NAME, SITE_URL, SITE_VERIFICATION } from "@/config";
import "./globals.css";

const SEO_TITLE =
  "AI Compliance Checker — EU AI Act, Korea, Japan, Vietnam, Indonesia, Brazil, Mexico & Russia";
const SEO_DESCRIPTION =
  "Free multilingual self-check for AI compliance: answer a short questionnaire and get an indicative risk verdict, applicable obligations and deadlines under the EU AI Act, Korea's AI Basic Act, Japan's AI Promotion Act, Vietnam's AI Law and PDPL, Indonesia's PDP Law, Brazil's LGPD, Mexico's LFPDPPP or Russia's 243-FZ.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SEO_TITLE,
  description: SEO_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "AI compliance checker",
    "EU AI Act",
    "Regulation (EU) 2024/1689",
    "Korea AI Basic Act",
    "Japan AI Promotion Act",
    "Vietnam AI Law",
    "Law 134/2025/QH15",
    "Vietnam PDPL",
    "Indonesia PDP Law",
    "Brazil LGPD",
    "Mexico LFPDPPP",
    "Russia 243-FZ",
    "152-FZ",
    "AI compliance self-assessment",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    url: SITE_URL,
    locale: "en_GB",
    alternateLocale: ["vi_VN", "ru_RU", "ko_KR", "ja_JP", "id_ID", "es_MX", "pt_BR"],
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_TITLE,
    description: SEO_DESCRIPTION,
    images: ["/og/og-default.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: SITE_VERIFICATION.google === "PENDING" ? undefined : SITE_VERIFICATION.google,
    yandex: SITE_VERIFICATION.yandex === "PENDING" ? undefined : SITE_VERIFICATION.yandex,
    other:
      SITE_VERIFICATION.bing === "PENDING"
        ? undefined
        : { "msvalidate.01": SITE_VERIFICATION.bing },
  },
};

export const viewport: Viewport = {
  themeColor: "#0F2A5C",
};

/** Yandex.Metrika init snippet — rendered only when an ID is configured. */
function ymSnippet(id: string): string {
  return `(function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};m[i].l=1*new Date();k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})(window,document,"script","https://mc.yandex.ru/metrika/tag.js","ym");ym(${id},"init",{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:false});`;
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-white text-slate-700">
        {children}
        {/* Analytics — rendered only when IDs are set in src/config.ts. */}
        {ANALYTICS.plausibleDomain !== "PENDING" && (
          <script
            defer
            data-domain={ANALYTICS.plausibleDomain}
            src="https://plausible.io/js/script.js"
          />
        )}
        {ANALYTICS.ga4 !== "PENDING" && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS.ga4}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ANALYTICS.ga4}');`,
              }}
            />
          </>
        )}
        {ANALYTICS.yandexMetrica !== "PENDING" && (
          <script dangerouslySetInnerHTML={{ __html: ymSnippet(ANALYTICS.yandexMetrica) }} />
        )}
      </body>
    </html>
  );
}
