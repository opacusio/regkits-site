# AI Compliance Checker

Eight-language (English / Русский / Tiếng Việt / 한국어 / 日本語 / Bahasa Indonesia / Español / Português) lead-magnet web app for a compliance-product
business. Visitors pick a jurisdiction (EU AI Act, Vietnam AI Law + PDPL, or Russia 243-FZ),
answer a short questionnaire and receive an indicative risk verdict, a list of applicable
obligations with effective-date chips, a fines warning, recommended next steps and calls to
action for the paid compliance kit.

Every locale ships a full dictionary (quiz + results + chrome) — no English fallback remains.
Legal pages (/legal/terms, /legal/privacy, /legal/refund) exist in the three payment locales
(en, ru, vi) and are linked from every payment page. Payment pages exist per locale:
/pay/ru/ (СБП), /pay/vn/ (VietQR), /pay/en|ko|ja|id|es|pt/ (global invoice flow).

Pure client-side logic: no database, no API keys, no backend calls. Next.js 16 (App Router)
+ Tailwind CSS 4, TypeScript, npm.

## Getting started

```bash
npm install
npm run dev      # dev server on 0.0.0.0:3000, log: ./dev.log when started per below
npm run build    # production build (must pass clean)
npm run lint     # ESLint
```

Dev server started detached (survives the shell session, hot reload enabled):

```bash
cd compliance-checker && setsid nohup npm run dev > dev.log 2>&1 < /dev/null &
```

## Deploying to Cloudflare Pages (regkits.com)

Repo: `github.com/opacusio/regkits-site` (private). Two deployment options:

### Option A — Cloudflare Git integration (recommended, zero maintenance)

Cloudflare builds and deploys automatically on every push to `main`. One-time setup:

1. dash.cloudflare.com → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
   → authorize GitHub (GitHub App) → pick repo **regkits-site** → **Begin setup**.
2. Build settings: Framework preset **None**;
   Build command: `npm run build` (runs the landing-variants generator, then `next build`);
   Build output directory: `out`.
   (`.node-version` = 22 pins the Node runtime; nothing else to configure.)
3. Move the custom domain: in the OLD project (upload-assets mode) →
   **Custom domains** → regkits.com → **Remove**; then in the NEW project →
   **Custom domains** → **Set up a custom domain** → `regkits.com`. DNS and SSL are
   re-issued automatically in a few minutes. The old project can be deleted afterwards.
4. Every subsequent deploy = push to `main` (no Cloudflare dashboard needed).

### Option B — GitHub Actions + wrangler (keeps the existing project)

`.github/workflows/deploy-pages.yml` deploys on push, but only when repository secrets are
set. Add two secrets (repo → Settings → Secrets and variables → Actions):

- `CLOUDFLARE_API_TOKEN` — Cloudflare → My Profile → API Tokens → template
  **Cloudflare Pages — Edit** (account resource: your account);
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare dashboard → Workers & Pages → right sidebar.

With this option the existing `regkits` project and its custom domain stay untouched.

### Fallback — manual upload (still works anytime)

```bash
npm run build && cd out && zip -r ../regkits-site-upload.zip . && cd ..
```

Then in dash.cloudflare.com → Workers & Pages → regkits → **Create deployment** →
**Upload assets** → drag `regkits-site-upload.zip`. After deploying, do a hard refresh
(Ctrl+Shift+R) — browsers cache the previous JS chunks, a normal reload can show a mix of
old and new code.

The export ships these pages (each with its own canonical + hreflang cluster):

- `/` — AI Compliance Checker (EN default), plus per-locale routes `/ru`, `/vi`, `/ko`,
  `/ja`, `/id`, `/es`, `/pt` — all fully localized (quiz included);
  the header switcher navigates between the locale URLs;
- `/landing` — the RegKit sales page with the in-page RU/EN/VN switcher (legacy
  anchors like `/landing#pricing-en` still work), plus per-language variants
  `/landing/ru/`, `/landing/en/`, `/landing/vi/` generated at build time by
  `scripts/build-landing-variants.mjs` (the master stays the single source of truth);
- `/pay` — payment and delivery overview; per-locale pages `/pay/ru/` (RU: Sber SBP QR +
  ИП requisites), `/pay/vn/` (VN: VietQR BIDV) and `/pay/en/`, `/pay/ko/`, `/pay/ja/`,
  `/pay/id/`, `/pay/es/`, `/pay/pt/` (global invoice flow, localized);
- `/legal/terms/`, `/legal/privacy/`, `/legal/refund/` — legal documents (en, ru, vi
  variants under `/legal/ru/…` and `/legal/vi/…`), draft v1.0, linked from payment pages;
- `/243-fz`, `/eu-ai-act`, `/luat-ai-vn` — jurisdiction deep-dives;
- `/tools/deadline-calculator`, `/tools/ai-label`, `/tools/chatbot-disclosure`,
  `/tools/policy-generator` — free generators (the last one is the RU 152-FZ
  privacy-policy draft generator feeding the «152-ФЗ Сайт» kit).

The landing auto-selects the language from the URL anchor: `/landing#pricing-en` opens the
English version scrolled to pricing; `#pricing-vi` — Vietnamese; plain `#pricing` — Russian.
The checker's result-screen CTA uses these anchors (see `src/config.ts`), so the funnel
checker → pricing works in every language. Kit CTAs on the jurisdiction pages point at
the matching locale variant (`/landing/ru/#pricing`, `/landing/en/#pricing-en`,
`/landing/vi/#pricing-vi`).

## Updating payment links when checkouts are ready

All buy-kit CTAs read from a single place: `src/config.ts`.

- `CHECKOUT` — primary kit per jurisdiction (`eu` Paddle `$149` — while `url: "PENDING"`,
  the button falls back to `ORDER_MAILTO`; `vn` → `/pay/vn/` VietQR BIDV; `ru` → `/pay/ru/`
  СБП/transfer to the ИП). Paste a real `https://` checkout URL (e.g. the ЮKassa payment
  link) and the result-screen button opens it in a new tab automatically. Payment pages are
  split per language: `/pay/ru/` (СБП + реквизиты ИП), `/pay/vn/` (VietQR BIDV),
  `/pay/en/` (invoice) — `/pay/` remains the combined overview and auto-routes RU/VI
  visitors unless a `#ru`/`#vn` anchor is present.
- `TRIPWIRE` / `TRIPWIRE_MAILTO` — the personal-report offer (same PENDING → mailto logic).
- `FORM_ENDPOINT` — e-mail capture (formsubmit.co; click the activation email once).
- `ANALYTICS` / `SITE_VERIFICATION` — paste IDs; while `"PENDING"` nothing is rendered.
- The landing's own payment buttons live in `public/landing/index.html` in the `CONFIG`
  object (`tg`, `pay152Ru`, `pay152En`, `payAiRu`, `payAiEn`, `payAiVi`, `paySubRu`,
  `paySubEn`, …). RU/VN buttons already point at `/pay/ru/` / `/pay/vn/`; EN buttons are
  `mailto:` invoice requests — replace them with Paddle checkout URLs when ready.
- `TELEGRAM_CHANNEL` / `TELEGRAM_SUPPORT` = https://t.me/regkits (created).
- Run `npm run build` and redeploy (see above) after any config change.

## Project structure

```
src/
  app/
    layout.tsx        SEO metadata (title, description, OG, robots), root shell
    page.tsx          Single route: renders the checker app
    globals.css       Tailwind theme (navy/amber palette), scrollbars, print styles
  config.ts           SITE_NAME, SITE_URL, HREFLANG_*, CHECKOUT/TRIPWIRE/ORDER_MAILTO, FORM_ENDPOINT
  types.ts            Shared types (Lang, Jurisdiction, QuizDef, QuizOutcome, Dictionary)
  i18n.ts             Dictionary registry; en/ru/vi hand-written
  i18n-dicts/         Full dictionaries for ko/ja/id/es/pt (translated from EN, type-checked)
  quiz/
    eu.ts  vn.ts  ru.ts   One data-driven QUIZ definition per jurisdiction + result logic
    index.ts              QUIZZES registry
  components/
    CheckerApp.tsx    Funnel state machine: jurisdiction -> quiz -> result
    Header.tsx        Logo + language switcher (sticky, hidden in print)
    LanguageSwitcher.tsx
    StepIndicator.tsx 3-step progress (hidden in print)
    StartScreen.tsx   Hero + three jurisdiction cards
    Quiz.tsx          One question at a time, radio options, progress bar, Back/Next
    Result.tsx        Risk meter, obligations with status chips, fines block, next
                      steps, note, primary/secondary CTA, print/restart
    Footer.tsx        Disclaimer + copyright on every screen
```

## Content notes

- All UI text lives in `src/i18n.ts` (three dictionary objects). Quiz definitions in
  `src/quiz/*.ts` contain only ids and evaluation logic; text is resolved through the
  dictionary, so translations stay in one file. Every jurisdiction's result text mentions
  only that jurisdiction's laws (EU → Regulation (EU) 2024/1689, VN → Law 134/2025/QH15 +
  PDPL 91/2025/QH15, RU → 243-FZ + 152-FZ) in all three UI languages.
- The header brand ("AI Compliance Checker") is the home button: clicking it returns the
  user to the start screen from any step (the app lives on a single URL, so the click must
  reset the funnel state explicitly).
- Status chips: "Applies now" / "From <date>" (`chipNow` / `chipFrom` in the dictionary).
- Result logic follows the supplied legal fact sheets; for Vietnam and Russia the verdict
  mapping (high / limited / minimal) is analogous to the EU flow and is documented in the
  header comments of `src/quiz/vn.ts` and `src/quiz/ru.ts`.
- Printing the result screen (Print / Save as PDF button or Ctrl+P) hides the header,
  step bar and CTA buttons via the `.print-hide` utility in `globals.css`.
- No analytics, cookies or external scripts; answers never leave the browser.
