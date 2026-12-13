"use client";

import { useEffect } from "react";

/**
 * /pay/ language gate: send the visitor to the payment page in their language.
 * Every locale now has a dedicated page (ru=СБП, vn=VietQR, ko=KRW via Paddle,
 * ja=JPY, id=USD, es=MXN, pt=BRL+Pix); the combined page stays reachable via
 * /pay#ru / /pay#vn anchors (older links) — the gate is skipped whenever a
 * hash is present.
 */
export default function PayGate() {
  useEffect(() => {
    if (window.location.hash) return;
    let lang = "en";
    try {
      const stored = localStorage.getItem("regkits.lang");
      if (stored && stored.length === 2) lang = stored;
      else {
        const nav = (navigator.language || "en").toLowerCase();
        const codes = ["ru", "vi", "ko", "ja", "id", "es", "pt"];
        for (const code of codes) {
          if (nav.startsWith(code)) {
            lang = code;
            break;
          }
        }
      }
    } catch {
      /* private mode etc. — stay on the combined page */
    }
    const routes: Record<string, string> = {
      ru: "/pay/ru/",
      vi: "/pay/vn/",
      ko: "/pay/ko/",
      ja: "/pay/ja/",
      id: "/pay/id/",
      es: "/pay/es/",
      pt: "/pay/pt/",
    };
    window.location.replace(routes[lang] ?? "/pay/en/");
  }, []);
  return null;
}
