#!/usr/bin/env python3
"""Patch the three legal doc modules to merge per-language bundles.

- renames the inline Record (en/ru/vi) to a *_BASE const,
- adds imports of the five translated bundles (docs/{ko,ja,id,es,pt}.ts),
- appends the full eight-language export,
- extends the en/ru/vi cross-reference notes with the five new language routes.
Run from repo root: python3 scripts/patch-legal-docs.py
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEGAL = ROOT / "src" / "components" / "legal"

FILES = {
    "terms.ts": ("TERMS", "terms"),
    "privacy.ts": ("PRIVACY", "privacy"),
    "refund.ts": ("REFUND", "refund"),
}

IMPORTS = (
    'import { DOCS_KO } from "./docs/ko";\n'
    'import { DOCS_JA } from "./docs/ja";\n'
    'import { DOCS_ID } from "./docs/id";\n'
    'import { DOCS_ES } from "./docs/es";\n'
    'import { DOCS_PT } from "./docs/pt";\n'
)

# extend existing en/ru/vi notes with the new language routes
NOTE_EXT = {
    "terms": {
        "/legal/terms/": " · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/",
        "/legal/ru/terms/": " · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/",
        "/legal/vi/terms/": " · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/",
    },
    "privacy": {
        "/legal/privacy/": " · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/",
        "/legal/ru/privacy/": " · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/",
        "/legal/vi/privacy/": " · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/",
    },
    "refund": {
        "/legal/refund/": " · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/",
        "/legal/ru/refund/": " · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/",
        "/legal/vi/refund/": " · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/",
    },
}

for fname, (const, slug) in FILES.items():
    path = LEGAL / fname
    src = path.read_text(encoding="utf-8")

    # 1) rename inline record -> BASE (skip if already renamed)
    old_decl = f'export const {const}: Record<LegalLang, LegalDoc> = {{'
    new_decl = f'const {const}_BASE: Record<"en" | "ru" | "vi", LegalDoc> = {{'
    if old_decl in src:
        src = src.replace(old_decl, new_decl, 1)
    else:
        assert f"{const}_BASE" in src, f"{fname}: neither declaration nor BASE found"

    # 2) add imports after the types import (if missing)
    types_import = 'import type { LegalDoc, LegalLang } from "./types";'
    assert types_import in src or 'from "./types"' in src, f"{fname}: types import not found"
    if "DOCS_KO" not in src:
        src = src.replace(types_import, types_import + "\n" + IMPORTS, 1)

    # 3) append merged export at the end (if missing)
    if f"export const {const}:" not in src:
        merge = (
            f"\n/** Full eight-language {slug} record (en/ru/vi inline + translated bundles). */\n"
            f"export const {const}: Record<LegalLang, LegalDoc> = {{\n"
            f"  ...{const}_BASE,\n"
            f"  ko: DOCS_KO.{slug},\n"
            f"  ja: DOCS_JA.{slug},\n"
            f"  id: DOCS_ID.{slug},\n"
            f"  es: DOCS_ES.{slug},\n"
            f"  pt: DOCS_PT.{slug},\n"
            f"}};\n"
        )
        src = src.rstrip("\n") + "\n" + merge

    # 4) extend notes (idempotent: skip if already extended)
    for anchor, ext in NOTE_EXT[slug].items():
        if anchor + ext not in src and anchor in src:
            src = src.replace(anchor + " ·", anchor + ext + " ·", 1)
            src = src.replace(anchor + "\"", anchor + ext + "\"", 1)

    path.write_text(src, encoding="utf-8")
    print(f"patched {fname}")

print("done")
