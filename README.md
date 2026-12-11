# AI Compliance Checker

Trilingual (English / Tieng Viet / Russian) lead-magnet web app for a compliance-product
business. Visitors pick a jurisdiction (EU AI Act, Vietnam AI Law + PDPL, or Russia 243-FZ),
answer a short questionnaire and receive an indicative risk verdict, a list of applicable
obligations with effective-date chips, a fines warning, recommended next steps and calls to
action for the paid compliance kit.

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
   Build command: `npx next build`;  Build output directory: `out`.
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

Two pages ship in the export:

- `/` — the free AI Compliance Checker (the app above);
- `/landing` — the RegKit sales page (RU/EN/VI versions toggled by the RU/EN/VN buttons).

The landing auto-selects the language from the URL anchor: `/landing#pricing-en` opens the
English version scrolled to pricing; `#pricing-vi` — Vietnamese; plain `#pricing` — Russian.
The checker's result-screen CTA uses these anchors (see `src/config.ts`), so the funnel
checker → pricing works in every language.

## Updating PRODUCT_LINKS when the storefront is ready

All buy-kit CTAs read from a single place: `src/config.ts`.

```ts
export const PRODUCT_LINKS = {
  eu: { url: "/landing#pricing-en", price: "$149" },
  vn: { url: "/landing#pricing-vi", price: "₫1,9M" },
  ru: { url: "/landing#pricing", price: "₽9 900" },
} as const;
```

Steps:

1. Open `src/config.ts`.
2. For each jurisdiction (`eu`, `vn`, `ru`) replace the interim `/landing#pricing…` anchor
   with the real storefront product URL (absolute `https://...` URL). The primary CTA button
   on the result screen opens it in a new tab automatically when the URL starts with `http`.
3. Adjust `price` strings if the storefront prices differ; the value is interpolated into
   the CTA label ("Get the compliance kit — {price}") in all three languages.
4. The landing's own payment buttons live in `public/landing/index.html` in the `CONFIG`
   object (`tg`, `pay152Ru`, `pay152En`, `payAiRu`, `payAiEn`, `payAiVi`, `paySubRu`,
   `paySubEn`). Interim values are `mailto:` invoice-request links to hello@regkits.com;
   replace them with ЮKassa/СБП (RU) and Paddle/Gumroad (EN/VN) checkout URLs when ready.
5. `CONTACT_MAILTO` and `SITE_URL` in `src/config.ts` are already set to
   hello@regkits.com / https://regkits.com — nothing to change there.
6. Run `npm run build` and redeploy (see above) after any config change.

## Project structure

```
src/
  app/
    layout.tsx        SEO metadata (title, description, OG, robots), root shell
    page.tsx          Single route: renders the checker app
    globals.css       Tailwind theme (navy/amber palette), scrollbars, print styles
  config.ts           SITE_NAME, PRODUCT_LINKS (result-screen CTA), CONTACT_MAILTO, SITE_URL
  types.ts            Shared types (Lang, Jurisdiction, QuizDef, QuizOutcome, Dictionary)
  i18n.ts             Hand-rolled trilingual dictionary (EN default / VI / RU)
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
