#!/usr/bin/env python3
"""Generate public/sitemap.xml for regkits.com — all 8 locales x 8 kits,
pay routes, legal routes and tools. Mirrors jurisdictionHref() logic:
a kit's home language keeps the root URL (/243-fz), the other seven live
under /{lang}/{slug}/. Run from repo root: python3 scripts/generate-sitemap.py
"""
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = "https://regkits.com"

LANGS = ["en", "ru", "vi", "ko", "ja", "id", "es", "pt"]

# kit slug -> home language (root URL serves it)
KITS = {
    "eu-ai-act": "en",
    "us-ai-laws": "en",
    "243-fz": "ru",
    "luat-ai-vn": "vi",
    "korea-ai-act": "ko",
    "japan-ai-act": "ja",
    "uu-pdp": "id",
    "lgpd-brasil": "pt",
    "mexico-datos": "es",
}

TOOLS = ["policy-generator", "chatbot-disclosure", "deadline-calculator", "ai-label"]


def url(loc: str, freq: str, priority: str) -> str:
    return f"  <url><loc>{SITE}{loc}</loc><changefreq>{freq}</changefreq><priority>{priority}</priority></url>"


urls: list[str] = []

# home pages (root = AI Compliance Checker as before; the other two
# regkits.com projects have dedicated pages at /store/ and /geo/)
urls.append(url("/", "weekly", "1.0"))
for lang in LANGS[1:]:
    urls.append(url(f"/{lang}/", "weekly", "0.9"))

# dedicated project pages: home lang keeps the root URL, others /{lang}/...
urls.append(url("/store/", "monthly", "0.7"))
urls.append(url("/geo/", "monthly", "0.7"))
for lang in LANGS:
    if lang != "ru":
        urls.append(url(f"/{lang}/store/", "monthly", "0.6"))
        urls.append(url(f"/{lang}/geo/", "monthly", "0.6"))

# landing variants
urls.append(url("/landing/", "weekly", "0.9"))
for lang in ["ru", "en", "vi"]:
    urls.append(url(f"/landing/{lang}/", "weekly", "0.8"))

# jurisdiction detail pages: root for home lang, /{lang}/{slug}/ otherwise
for slug, home in KITS.items():
    urls.append(url(f"/{slug}/", "monthly", "0.8"))
    for lang in LANGS:
        if lang == home:
            continue
        urls.append(url(f"/{lang}/{slug}/", "monthly", "0.7"))

# pay routes
urls.append(url("/pay/", "monthly", "0.6"))
for lang in ["ru", "vn", "en", "ko", "ja", "id", "es", "pt"]:
    urls.append(url(f"/pay/{lang}/", "monthly", "0.6"))

# legal routes: 8 languages x 3 docs
for lang in LANGS:
    prefix = "/legal" if lang == "en" else f"/legal/{lang}"
    for doc in ["terms", "privacy", "refund"]:
        urls.append(url(f"{prefix}/{doc}/", "yearly", "0.4"))

# tools
for tool in TOOLS:
    urls.append(url(f"/tools/{tool}/", "monthly", "0.7"))

# GEO journal translations (7 languages x 4 pages). Clean URLs (no .html) —
# Cloudflare Pages pretty-URL form. The Russian original lives on
# geo.regkits.com (separate sitemap on the VPS) and is NOT listed here.
JOURNAL_SLUGS = ["", "what-is-geo", "geo-vs-seo", "get-into-chatgpt-answers"]
for lang in ["en", "es", "pt", "vi", "ja", "ko", "id"]:
    for slug in JOURNAL_SLUGS:
        loc = f"/journal/{lang}/" if not slug else f"/journal/{lang}/{slug}"
        urls.append(url(loc, "monthly", "0.5"))

xml = (
    '<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
    + "\n".join(urls)
    + "\n</urlset>\n"
)

out = ROOT / "public" / "sitemap.xml"
out.write_text(xml, encoding="utf-8")
print(f"wrote {out} — {len(urls)} URLs")
