"use client";

import { useEffect } from "react";

/**
 * /pay/ language gate: send the visitor to the payment page in their language.
 * The combined page stays reachable via /pay#ru / /pay#vn anchors (older links)
 * — the gate is skipped whenever a hash is present.
 */
export default function PayGate() {
  useEffect(() => {
    if (window.location.hash) return;
    let lang = "en";
    try {
      const stored = localStorage.getItem("regkits.lang");
      if (stored === "ru" || stored === "vi" || stored === "en") {
        lang = stored;
      } else {
        const nav = (navigator.language || "en").toLowerCase();
        if (nav.startsWith("ru")) lang = "ru";
        else if (nav.startsWith("vi")) lang = "vi";
      }
    } catch {
      /* private mode etc. — stay on the combined page */
    }
    if (lang === "ru") window.location.replace("/pay/ru/");
    else if (lang === "vi") window.location.replace("/pay/vn/");
  }, []);
  return null;
}
