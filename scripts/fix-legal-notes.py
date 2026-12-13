#!/usr/bin/env python3
"""Normalize the cross-reference notes in the three legal doc modules:
each note lists all eight language routes + keeps its original tail."""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LEGAL = ROOT / "src" / "components" / "legal"

def cluster(slug: str) -> str:
    return (
        f"English version: /legal/{slug}/"
        f" · Русская версия: /legal/ru/{slug}/"
        f" · Tiếng Việt: /legal/vi/{slug}/"
        f" · 한국어: /legal/ko/{slug}/"
        f" · 日本語: /legal/ja/{slug}/"
        f" · Bahasa Indonesia: /legal/id/{slug}/"
        f" · Español: /legal/es/{slug}/"
        f" · Português: /legal/pt/{slug}/"
    )

REPLACEMENTS = {
    "terms.ts": {
        # en
        'note: "Русская версия: /legal/ru/terms/ · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/ · Tiếng Việt: /legal/vi/terms/ · Governing documents: these terms + the payment pages of regkits.com.",':
            f'note: "{cluster("terms")} · Governing documents: these terms + the payment pages of regkits.com.",',
        # ru
        'note: "English version: /legal/terms/ · 한국어: /legal/ko/terms/ · 日本語: /legal/ja/terms/ · Bahasa Indonesia: /legal/id/terms/ · Español: /legal/es/terms/ · Português: /legal/pt/terms/ · Tiếng Việt: /legal/vi/terms/ · Регулирующие документы: настоящие условия + страницы оплаты regkits.com.",':
            f'note: "{cluster("terms")} · Регулирующие документы: настоящие условия + страницы оплаты regkits.com.",',
    },
    "privacy.ts": {
        # ru (was double-extended)
        'note: "Русская версия: /legal/ru/privacy/ · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/ · Tiếng Việt: /legal/vi/privacy/ · 한국어: /legal/ko/privacy/ · 日本語: /legal/ja/privacy/ · Bahasa Indonesia: /legal/id/privacy/ · Español: /legal/es/privacy/ · Português: /legal/pt/privacy/ · Contact: hello@regkits.com.",':
            f'note: "{cluster("privacy")} · Contact: hello@regkits.com.",',
        # vi (was never extended)
        'note: "English version: /legal/privacy/ · Русская версия: /legal/ru/privacy/ · Liên hệ: hello@regkits.com.",':
            f'note: "{cluster("privacy")} · Liên hệ: hello@regkits.com.",',
    },
    "refund.ts": {
        # ru (was double-extended)
        'note: "Русская версия: /legal/ru/refund/ · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/ · Tiếng Việt: /legal/vi/refund/ · 한국어: /legal/ko/refund/ · 日本語: /legal/ja/refund/ · Bahasa Indonesia: /legal/id/refund/ · Español: /legal/es/refund/ · Português: /legal/pt/refund/ · Contact: hello@regkits.com · Telegram @regkits.",':
            f'note: "{cluster("refund")} · Contact: hello@regkits.com · Telegram @regkits.",',
        # vi (was never extended)
        'note: "English version: /legal/refund/ · Русская версия: /legal/ru/refund/ · Liên hệ: hello@regkits.com · Telegram @regkits.",':
            f'note: "{cluster("refund")} · Liên hệ: hello@regkits.com · Telegram @regkits.",',
    },
}

for fname, pairs in REPLACEMENTS.items():
    path = LEGAL / fname
    src = path.read_text(encoding="utf-8")
    for old, new in pairs.items():
        if old in src:
            src = src.replace(old, new, 1)
            print(f"{fname}: fixed one note")
        else:
            print(f"{fname}: pattern not found (already fixed?)")
    path.write_text(src, encoding="utf-8")
print("done")
