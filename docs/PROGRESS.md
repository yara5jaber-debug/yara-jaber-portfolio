# Yara Jaber Portfolio — Progress

## Implemented

- Multi-page App Router architecture with compact homepage previews (`/`) and dedicated routes (`/about`, `/projects`, `/projects/[slug]`, `/skills`, `/experience`, `/services`, `/lab`, `/contact`, `/recruiter`). English is the default; Arabic RTL, light/dark themes, and reduced-motion support are active across all routes.
- The shared professional title is `Front-End Developer | React.js | Next.js | TypeScript` and the English tagline is “Front-end today. Full-stack tomorrow.”
- Experience & Credentials publishes the verified Approved Technologies practical training (`approved-technologies`), Code Tech certificate (`code-tech-frontend`), AfaaqWare certificate (`afaaqware-frontend`), and Khibra certificate (`khibra-web-ai` · `KH-CERT-2027-EJ5U`), each with working PDF preview/open/download actions. Reserved entries remain hidden.
- Yara Lab provides three published client-side workbenches (RTL & logical CSS, contrast & fluid typography, and educational RBAC simulator). Testimonials render only when approved entries are available.
- Contact submits directly to Web3Forms from the browser using the public key for the registered inbox, with client validation, honeypot protection, email-app fallback, and WhatsApp links. Ask Yara uses Gemini and published portfolio facts.
- The printable Recruiter View lives at `/recruiter` with dedicated metadata and stays outside `sitemap.xml` pending explicit indexing approval.
- The Journal articles remain archived in `docs/archive/journal-articles.json` with permanent redirects to Projects.

## Engineering Hardening

- **Tooling & CI:** ESLint uses a peer-compatible version with direct Babel and plugin dependencies. Linux CI on Node 22 runs `npm ci`, Next.js type generation, lint, unit tests, the production build, and Chromium Playwright.
- **Navigation & Layout:** Native mobile navigation isolates background interaction and restores focus and scroll position. Dedicated routes have semantic H1s and share spacing with case studies and Recruiter View. Legacy `/#gallery` resolves to `/projects#gallery`, and Recruiter View explicitly stays unindexed.
- **Performance & Hydration:** Homepage previews render on the server with both translations available for instant language switching. Only image alt text needs a localized client boundary. The shared Ask Yara trigger loads the chat panel upon activation.
- **Structured Data & Security:** Upgraded homepage JSON-LD in `app/page.tsx` to `ProfilePage` wrapping `Person`. Confirmed `npm audit --omit=dev` reports 0 vulnerabilities.
- **Serverless Rate-Limiter Limitation:** `lib/rate-limit.ts` uses an in-memory fixed-window `Map`. On multi-instance serverless deployments (such as Vercel), each instance maintains separate counters; treat it as a basic abuse brake rather than a distributed quota guarantee.
- **Browser & E2E Coverage:** Playwright checks navigation, focus and scroll restoration, language and theme persistence, actual carousel navigation, mocked Contact and Ask Yara requests, and preview/download of the original Khibra Certificate of Attendance. Axe checks closed pages and open overlays in both languages and themes.

## Refinement verification

- Standard `npm ci` passed in a clean checkout copy on Windows. Next.js type generation, TypeScript, ESLint, and all 10 unit tests also passed locally on Node 22. The production build and all 12 Chromium Playwright tests passed, including 24 axe scans. GitHub Actions has not run remotely for these local changes.
- Lighthouse 13.9.1 ran three cold browser navigations per preset per production build. Runs used matching simulated throttling settings and rotated build order. Scores, total blocking time, and largest contentful paint are medians.

| Preset | `origin/main` | Before refinement fixes | After refinement fixes |
| --- | --- | --- | --- |
| Mobile | 90 / 82 ms / 3599 ms | 99 / 40 ms / 2044 ms | 98 / 66 ms / 2186 ms |
| Desktop | 100 / 0 ms / 322 ms | 100 / 0 ms / 433 ms | 100 / 0 ms / 475 ms |

- The earlier 877 ms mobile TBT did not recur locally. Mobile JavaScript transfer went from 187 to 180 KiB and the median longest task went from 223 to 172 ms, while median TBT and LCP rose slightly compared with the pre-fix branch. Desktop JavaScript transfer went from 238 to 180 KiB. Lighthouse attributed several remaining long tasks to the page and shared JavaScript, which does not identify an individual React component.

## Remaining work

- Verify live Gemini responses and Web3Forms delivery in the deployed environment with configured keys.
- Review and deduplicate legacy TALAQ and Booking screenshots in a dedicated asset pass.
- Complete deployment and custom-domain setup.
- Add the full Career Constellation after additional experience and credentials are verified; Admin Dashboard and portfolio-level Supabase integration remain deferred.
