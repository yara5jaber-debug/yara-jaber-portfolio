# Yara Jaber Portfolio — Decisions

## Approved Identity
- YARA JABER / يارا جبر currently works in front-end development. The portfolio title is `Front-End Developer | React.js | Next.js | TypeScript`.
- The English tagline is “Front-end today. Full-stack tomorrow.” The Arabic tagline is “مطوّرة واجهات أمامية اليوم، ومطوّرة Full-Stack غدًا.” Ask Yara describes full-stack development as her future career goal.
- Project names TALAQ and EduTrack remain Latin letters in every locale.

## Approved Visual Decisions
- Soft Beige `#F3E6D5`, Berry Wine `#70152F`, Dark Cocoa `#2D1C18`.
- Premium editorial direction, asymmetrical compositions, distinctive typography, restrained animation.
- CSS variables in `app/globals.css` are the shared theme-token source.
- Tailwind CSS v4 utilities and section-specific `.css` files coexist; the workspace does not currently use CSS Module imports.
- No generic template or excessive decoration.

## Localization and Theme Decisions
- English is the default language.
- Arabic is full RTL, with Arabic-specific fonts and independent composition rules.
- One `PrefsProvider` owns language/theme state.
- `yj-lang` and `yj-theme` are the local-storage keys.
- The pre-paint boot script prevents preference flashes.
- One signature and one navigation system serve both locales.

## Data and Architecture Decisions
- `lib/site.ts` is the public identity/site source of truth.
- `lib/i18n.ts` owns UI strings.
- `lib/projects.ts` owns featured project and case-study data.
- `lib/gallery.ts` owns secondary gallery data and publication status.
- `lib/skills.ts` owns skill taxonomy and project relationships derived from real data.
- Gallery items are omitted unless `published` and complete.
- Media readiness is explicit; missing media is never represented with fake screenshots.

## Project Constraints
- Removed projects are not retained in planned portfolio features or public source data.
- TALAQ and EduTrack are primary featured projects.
- EduTrack authentication is a demo flow; it is not production authentication.
- TALAQ and EduTrack live and source links are maintained in project data.
- Location disclosure is privacy-sensitive: do not add geographic detail to Hero/About beyond approved copy.

## Engineering Conventions
- Strict TypeScript and Next.js App Router.
- `*.tsbuildinfo` files are generated cache artifacts and must remain ignored.
- `AGENTS.md` is a tracked repository instruction file and must not be ignored.
- No dependency or package manifest changes unless explicitly necessary and approved.
- Use existing dependencies and architecture; avoid unnecessary packages/upgrades.
- Keep components reusable and content-data driven.
- Use semantic HTML and accessible controls.
- Respect `prefers-reduced-motion`.
- Preserve existing approved components and sections.
- Do not invent personal details, qualifications, achievements, or project features.
- Do not expose secrets or sensitive information.

## Missing/Unverified Information
- Verified content for Experience, Journal, and Contact.
- Any approved product copy replacing the current temporary location label.
- Final deployment/domain details beyond the repository links in existing documentation.

## Deferred Design: Experience — "YARA — CAREER CONSTELLATION" (approved concept, awaiting content)
- Interactive constellation of connected star nodes. Career stations: AfaaqWare, Masar, Avatar, Summer Training, Code Tech. Clicking a star reveals an animated detail panel.
- A Credential Constellation presents certificates, with an interactive certificate preview viewer.
- Elegant connections, subtle glowing stars, refined animations and meaningful interactions. Premium editorial feel with a strong WOW factor. No traditional timeline, generic cards or CV-style layout (the timeline Experience was rejected).
- Content: verified experience and certificate data only. Do not show "Student" or emphasise student status; present the academic background without implying graduation; never invent dates, qualifications or experience. Focus on professional identity, technical capabilities, projects, training and achievements.
- Closing statement: "Every experience adds a new point to the person I am becoming."
- Preserve brand colours and typography, section numbering (Experience = 05), EN/AR with RTL/LTR, light/dark, responsive design and reduced motion. Replace only the Experience implementation; do not touch Nav, Hero or Journal.
- Status: DEFERRED until the owner provides verified content and assets.

## Journal
- Types, visibility rules, sorting, reading-time calculation, and date formatting live in `lib/journal.ts`; article entries live in `lib/journal-data.ts` (`journalArticles`); `lib/journal-source.ts` provides an async data-access seam (`listSummaries`, `listSlugs`, `getArticle`, `getNext`) ready for future Supabase migration.
- Only `published` entries with a non-empty slug, valid date, and both EN and AR title/excerpt are rendered in production; `draft` entries are visible only when `NODE_ENV !== 'production'`. Section number is 06; article pages live at `/journal/[slug]`.
- Journal UI copy (statement, empty state) is provisional and needs owner approval alongside real published articles.

## Accessibility & Error Boundaries (P1)
- Scroll-reveal and intro hidden states in `app/reveal.css` and `app/globals.css` are gated behind `html[data-js="1"]` (set by the `boot` script in `app/layout.tsx`) and overridden under `@media (prefers-reduced-motion: reduce)`, ensuring content remains readable if JavaScript fails or motion is reduced.
- Branded bilingual `app/not-found.tsx`, `app/error.tsx`, and `components/Footer.tsx` reuse existing brand tokens, `Nav`, and `PrefsProvider` conventions.

## Quality, SEO, Performance & Security (P2)
- Returning Arabic visitors (`yj-lang === 'ar'`) suppress the initial English SSR body paint briefly via `html[data-lang-sync="pending"]` (with a 1500ms safety timeout) until `PrefsProvider` commits the Arabic state, preventing an English-to-Arabic text flash without breaking static generation (`SSG`) or hydration.
- `next.config.ts` sets `turbopack.root` to the repository directory and configures baseline security headers (`X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `X-DNS-Prefetch-Control`, and a non-breaking `Content-Security-Policy` compatible with the inline boot script and JSON-LD).
- Client-side `localStorage` language switching keeps one canonical URL per route (EN SSR metadata with `alternateLocale: ['ar']`); it does not create separately indexable `/ar` URLs.
- Focused zero-dependency tests use Node's built-in `node --test` runner in `tests/portfolio.test.mjs`; ESLint package installation (`eslint`, `eslint-config-next`) awaits owner approval.

## Contact delivery, Ask Yara, Lab, Recruiter (pre-Supabase)
- Contact submits to Web3Forms from the browser using its free client-side integration. The public access key determines the inbox. The form rejects a checked honeypot before sending and reports success only on a successful HTTP response with `success: true`. The Content Security Policy permits connections to the Web3Forms API.
- Contact spam protection: same-origin check, 8 KB cap, honeypot, minimum fill time, link cap, control-character stripping, plain-text email body, and in-memory rate limits (3 per 10 minutes and 8 per day per hashed IP, 200 per day global). The in-memory limiter is a basic brake on serverless hosts; a shared store replaces it later.
- The reply email is optional; without it Yara cannot answer.
- Ask Yara is an interface only; `lib/ask.ts` documents the future contract and never produces answers.
- Lab uses local typed data and labelled drafts that never render in production. Recruiter Mode contains no experience, certificates, education dates or student label.
- Hero location is removed by emptying the translation; the markup cleanup is pending.

## Experience & Credentials (05 — Verified Subset Implemented)
- Replaced `#experience` placeholder with `ExperienceCredentials` (`components/ExperienceCredentials.tsx`, `lib/credentials.ts`, `lib/credentials-source.ts`, `app/credentials.css`) displaying only verified documents: Approved Technologies W.L.L. practical training (explicitly distinguished from permanent employment, with owner-authorized original Arabic PDF) and Code Tech `FrontEnd Web Development` certificate (`120` hours).
- Two additional credential slots (`reserved-credential-1`, `reserved-credential-2`) are reserved internally with `status: 'reserved'` and never rendered. Document links are omitted automatically if a PDF is missing on disk (`existsSync` check in `lib/credentials-source.ts`).
- `next.config.ts` permits same-origin PDF preview (`X-Frame-Options: SAMEORIGIN`, `frame-ancestors 'self'`) on `/files/credentials/:path*`. The full Career Constellation concept above remains preserved for future expansion once remaining verified items are supplied.

## Yara Lab Interactive Workbenches (08)
- Replaced placeholder draft slots in `lib/lab-data.ts` with 3 published inline interactive experiments driven by `Experiment.interactive` (`'rtl' | 'contrast' | 'rbac'`) and modular components under `components/lab/`, backed by pure TypeScript helpers in `lib/lab-simulators.ts`.
- Access Control Simulator (`AccessControlLab.tsx`) runs deterministic client-side RBAC rule evaluation for `Customer`, `Agent`, and `Manager` roles and is explicitly labelled as an educational simulation rather than live authentication, backend authorization, or Supabase RLS.
- Responsive `.lab-stage` height replaces the rigid `4/3` aspect-ratio on interactive workbenches while retaining `aspect-ratio: 4/3` for empty/generative art fallback states.

## Ask Yara Server-Side Backend (Zero-Dependency Gemini REST)
- Connected `lib/ask.ts` (`ASK_ENDPOINT = '/api/ask'`) to `app/api/ask/route.ts`, calling the Google Gemini REST `generateContent` endpoint directly via native `fetch` with a 12s `AbortSignal.timeout` and `x-goog-api-key` header (server-side `GEMINI_API_KEY`, optional `ASK_MODEL` defaulting to `gemini-2.5-flash`).
- Grounded context is generated per language strictly from verified `published` local modules (`buildPortfolioKnowledge(lang)` in `lib/knowledge.ts`), excluding draft Journal entries, reserved credential slots, geographic references, and unverified claims.
- Requests enforce same-origin validation, `application/json`, `2500`-byte body cap, `500`-character sanitized question limit (`lib/ask-validation.ts`), strict `'en' | 'ar'` check, isolated `allowAsk` rate limits (`6 / 10min`, `25 / 24h`, `300 / 24h` global in `lib/rate-limit.ts`), and `503` graceful `mailto:` fallback when unconfigured.

## Portfolio refinement

- Keep compact homepage previews on the server. Render their bilingual copy together and use the document language to select the visible copy. The existing preference provider still owns language switching and local storage. Only the two project image alt strings use a small client boundary.
- Load the Ask Yara panel when the shared trigger is activated. Put mobile navigation in a native modal dialog so the top layer and background inertness also cover the Ask Yara trigger and panel.
- Use direct lint dependencies with ESLint 9 and the Babel parser to retain the existing rules alongside the TypeScript 7 CLI. Generate Next.js route types before the independent CI type check.
