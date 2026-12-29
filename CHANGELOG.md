# Changelog — regkits.com (compliance-checker)

All notable changes to the public site. Dates use DD.MM.YYYY.

## v1.2.2 — 29.12.2026 — Cross-links on the checker footer

- The checker footer (root page + all eight locale routes) now carries a
  **"regkits.com projects"** row with links to `/store/` (Agent Store) and
  `/geo/` (GEO Journal). Clicks are tracked as `project_link_click` with a
  `target` prop; the checker itself is unchanged.
- The dedicated pages keep their own top nav strip (Laws · Agent Store ·
  GEO Journal), so the three projects are now reachable from every page.

## v1.2.1 — 29.12.2026 — Store page synced with the 5-product catalog

- `/store/` now lists **5 products**: the new **Landing Compliance Checker**
  ($19, Claude-skill audit of landing pages and ad copy for legal/platform
  risks — companion to the AI Compliance Checker) joins GEO Auditor,
  Vibe-Code Reviewer, SaaS Landing Starter Kit and the free Answer-Checklist.
- Catalog description updated (5 продуктов). Store side deployed in lockstep:
  bot catalog.json (5 products), landing page (5 cards) and the new product
  zip are live on the VPS; the @Newagentstorebot poller crash-loop on stale
  NOWPayments invoices is fixed.

## v1.2.0 — 29.12.2026 — Root restored to the checker; dedicated project pages

- **Root is the AI Compliance Checker again**, exactly as before the
  29.12.2026 hub experiment: language gate, canonical `/`, hreflang cluster.
- **Project hub removed.** The expat/invoice cards (and the hub page itself)
  are gone; expat.regkits.com and invoice.regkits.com remain separate,
  untouched projects.
- **Dedicated pages for the three regkits.com projects:**
  - `/store/` — Agent Store (Newagentstore): 4-product catalog, CTA to
    store.regkits.com and the @Newagentstorebot Telegram catalog.
  - `/geo/` — GEO journal: articles list, CTA to geo.regkits.com.
- `/kits/` now only redirects to `/` (meta-refresh stub plus `_redirects`
  301 rules on Cloudflare Pages).
- sitemap.xml regenerated: 123 URLs, `/kits/` out, `/store/` + `/geo/` in.

## v1.1.1 — 14.12.2026 — Regulatory wording patch: RU 243-FZ Art. 9 (marking)

- **Accurate Art. 9 framing in all 8 UI languages + landing pages.** The old
  copy said AI-content marking "becomes mandatory" on 01.03.2027. The law
  (243-FZ, in force since 01.09.2026) actually makes marking a user's right;
  from 01.03.2027 the duty falls on platforms (500K+ daily users from Russia)
  to PROVIDE a labeling capability. Mandatory labeling for large foundational
  model developers applies only if draft bill No. 131978-8 (submitted to the
  State Duma in August 2026) is adopted. Fixed in i18n.ts + 7 dicts,
  deadline-calculator, ai-label tool, and the landing stat blocks.
- **RU kit rebuilt to v1.1** (checklist PDF + policy docx + EN versions +
  personal report template): added the December 2026 status of the secondary
  legislation — the Ministry of Digital Development package of draft bylaws
  (sovereign/national model statuses, access to state data systems) is under
  public consultation; no new duties for AI users yet. Timeline and 90-day
  plan updated accordingly; sources verified 14.12.2026 (Garant, ppt.ru,
  Consultant, ComNews).

## v1.1.0 — 14.12.2026 — US jurisdiction + US State AI Kit in the storefront

- **New checker jurisdiction: `us` (US state AI laws).** 6 questions covering
  Colorado SB 26-189 (ADMT Act, from 01.01.2027), California SB 942/SB 1000 +
  AB 2013 (training-data documentation, provenance), Texas TRAIGA (HB 149, in
  force since 01.01.2026), Illinois BIPA / AI Video Interview Act / HB 3773,
  NYC LL 144 (bias audits) and Utah SB 149 + HB 452. Facts verified against
  primary sources on 13.12.2026 (see the SOURCES file in the kit).
- **New product: US State AI Kit — $79** (recommended range from the US market
  research: $49–99). Wired into `CHECKOUT.us` (mailto invoice via /pay/en/
  until Paddle is approved), `ORDER_MAILTO`, `PADDLE_CHECKOUT.us`, tripwire.
- **New SEO page `/us-ai-laws`** (EN root) + localized versions at
  /{ru,vi,ko,ja,id,es,pt}/us-ai-laws — 8 languages, full hreflang clusters.
- **Storefront coverage:** the US kit appears on the start screen (9
  jurisdiction cards), on every pay page pricelist (/pay/en/ + 5 market pages),
  and the result screen offers it after the US flow.
- **Honest report wording (P0 fix from the December audit):** the $24 personal
  report is now described as "built on your checker outcome + a short intake
  form (sent right after ordering)" in all 8 languages and all pay pages — the
  old "built on your answers" copy contradicted the privacy note that answers
  never leave the browser.
- Sitemap regenerated: 121 URLs. package.json bumped to 1.1.0.

## v1.0.0 — December 2026 — public launch

- Compliance checker: 8 questions × 8 jurisdictions (EU AI Act, Vietnam AI Law
  + PDPL, Russia 243-FZ, Korea AI Basic Act, Japan AI Promotion Act + APPI,
  Indonesia PDP Law, Brazil LGPD, Mexico LFPDPPP), private in-browser
  evaluation, verdict + obligations map + fines + 5 steps, email capture.
- 8 UI languages with hreflang + x-default; localized pay pages (СБП QR for
  RU, VietQR BIDV for VN, KRW/JPY/MXN/BRL/USD invoice flows).
- 4 free tools: chatbot disclosure generator, AI content label generator,
  deadline calculator, AI usage policy generator.
- Jurisdiction SEO pages in 8 languages; legal docs (Terms/Privacy/Refund) in
  8 languages; landing variants for en/ru/vi.
- Payment plumbing: CHECKOUT/PADDLE_CHECKOUT/TRIPWIRE maps with "PENDING"
  fallback to invoice-by-email; FIRST10 promo.
