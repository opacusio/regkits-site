#!/usr/bin/env python3
"""Extract ru/vi dictionaries from src/i18n.ts into src/i18n-dicts/{ru,vi}.ts.

Mirrors the structure of the existing ko/ja/id/es/pt dict files so that
per-language translation work can happen in separate files without conflicts.
Run from the repo root: python3 scripts/extract-dicts.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "src" / "i18n.ts"
DICTS = ROOT / "src" / "i18n-dicts"

lines = SRC.read_text(encoding="utf-8").splitlines(keepends=True)

def block(start: int, end: int) -> str:
    """1-based inclusive line range -> string."""
    return "".join(lines[start - 1 : end])

vi_opts = block(26, 32)   # const VI_OPTS = {...};
ru_opts = block(34, 40)   # const RU_OPTS = {...};
vi_dict = block(910, 1269)
ru_dict = block(1275, 1634)
exports = block(1636, 1698)

assert vi_dict.lstrip().startswith("const vi: Dictionary = {"), vi_dict[:60]
assert ru_dict.lstrip().startswith("const ru: Dictionary = {"), ru_dict[:60]
assert "export const DICTIONARIES" in exports

vi_file = (
    "/**\n"
    " * Vietnamese dictionary (full UI text: chrome, quiz, results for all\n"
    " * jurisdictions). Extracted from i18n.ts so per-language work stays in its\n"
    " * own file; imported by src/i18n.ts.\n"
    " */\n"
    'import type { Dictionary } from "@/types";\n\n'
    + vi_opts
    + "\n"
    + vi_dict.replace("const vi: Dictionary = {", "export const vi: Dictionary = {", 1)
)
ru_file = (
    "/**\n"
    " * Russian dictionary (full UI text: chrome, quiz, results for all\n"
    " * jurisdictions). Extracted from i18n.ts so per-language work stays in its\n"
    " * own file; imported by src/i18n.ts.\n"
    " */\n"
    'import type { Dictionary } from "@/types";\n\n'
    + ru_opts
    + "\n"
    + ru_dict.replace("const ru: Dictionary = {", "export const ru: Dictionary = {", 1)
)

(DICTS / "vi.ts").write_text(vi_file, encoding="utf-8")
(DICTS / "ru.ts").write_text(ru_file, encoding="utf-8")

# Rebuild i18n.ts: keep imports (1-12) + EN comment/opts (13-44), add dict
# imports, keep only the en dict (42-904 incl. its comment block) and exports.
head = block(1, 12)
en_part = block(13, 904)
new_imports = 'import { ru } from "@/i18n-dicts/ru";\nimport { vi } from "@/i18n-dicts/vi";\n'

# head currently ends with the ko/ja/id/es/pt dict imports; insert ru/vi after them
assert 'import { pt } from "@/i18n-dicts/pt";' in head
head = head.replace(
    'import { pt } from "@/i18n-dicts/pt";\n',
    'import { pt } from "@/i18n-dicts/pt";\n' + new_imports,
)

new_src = head + en_part + "\n" + exports
SRC.write_text(new_src, encoding="utf-8")
print("done: i18n.ts", len(new_src.splitlines()), "lines; vi.ts", len(vi_file.splitlines()), "lines; ru.ts", len(ru_file.splitlines()), "lines")
