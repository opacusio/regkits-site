#!/usr/bin/env python3
"""Generate the legal route pages for ko/ja/id/es/pt (3 docs each).
EN (/legal/...) and ru/vi routes already exist. Run from repo root:
python3 scripts/generate-legal-routes.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEGAL = ROOT / "src" / "app" / "legal"

LANGS = {
    "ko": {
        "locale": "ko_KR",
        "titles": {
            "terms": "이용약관(판매 조건) — RegKit (공개 제안)",
            "privacy": "개인정보 처리방침 — RegKit",
            "refund": "환불 정책 — RegKit",
        },
    },
    "ja": {
        "locale": "ja_JP",
        "titles": {
            "terms": "販売条件（利用規約）— RegKit（公開オファー）",
            "privacy": "プライバシーポリシー — RegKit",
            "refund": "返金ポリシー — RegKit",
        },
    },
    "id": {
        "locale": "id_ID",
        "titles": {
            "terms": "Syarat penjualan — RegKit (penawaran publik)",
            "privacy": "Kebijakan privasi — RegKit",
            "refund": "Kebijakan pengembalian dana — RegKit",
        },
    },
    "es": {
        "locale": "es_MX",
        "titles": {
            "terms": "Términos de venta — RegKit (oferta pública)",
            "privacy": "Aviso de privacidad — RegKit",
            "refund": "Política de reembolsos — RegKit",
        },
    },
    "pt": {
        "locale": "pt_BR",
        "titles": {
            "terms": "Termos de venda — RegKit (oferta pública)",
            "privacy": "Política de privacidade — RegKit",
            "refund": "Política de reembolso — RegKit",
        },
    },
}

DOCS = {
    "terms": ("TERMS", "terms", "Terms of sale"),
    "privacy": ("PRIVACY", "privacy", "Privacy policy"),
    "refund": ("REFUND", "refund", "Refund policy"),
}

for lang, info in LANGS.items():
    for doc, (record, prop, fallback) in DOCS.items():
        page_dir = LEGAL / lang / doc
        page_dir.mkdir(parents=True, exist_ok=True)
        title = info["titles"][doc]
        src = f'''import type {{ Metadata }} from "next";
import {{ LegalPage }} from "@/components/legal/LegalPage";
import {{ {record} }} from "@/components/legal/{record.lower()}";

export const metadata: Metadata = {{
  title: "{title}",
  description: "{fallback} for regkits.com ({lang}). Digital delivery in one business day, license scope, payment routes and disputes. Draft v1.0, December 2026.",
  alternates: {{ canonical: "/legal/{lang}/{doc}/" }},
  robots: {{ index: true, follow: true }},
}};

export default function {doc.capitalize()}Page() {{
  return <LegalPage doc={{ {record}.{lang} }} lang="{lang}" current="{doc}" homeHref="/{lang}/" />;
}}
'''
        (page_dir / "page.tsx").write_text(src, encoding="utf-8")
        print(f"wrote /legal/{lang}/{doc}/page.tsx")
print("done")
