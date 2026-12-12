"use client";

import { useEffect } from "react";

/**
 * /pay/ language gate: send the visitor to the payment page in their language.
 * Landing-first locales (ko/ja/id/es/pt) have no dedicated payment page yet —
 * they land on the English one. The combined page stays reachable via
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
    if (lang === "ru") window.location.replace("/pay/ru/");
    else if (lang === "vi") window.location.replace("/pay/vn/");
    else window.location.replace("/pay/en/");
  }, []);
  return null;
}
