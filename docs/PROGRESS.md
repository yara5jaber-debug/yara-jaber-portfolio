# Yara Jaber Portfolio — Progress

## Completed
- [x] Next.js App Router project setup.
- [x] Removed `tsconfig.tsbuildinfo` from Git tracking and added `*.tsbuildinfo` to `.gitignore`.
- [x] Removed `AGENTS.md` from `.gitignore` so it can be tracked.
- [x] Verified all five documentation files exist and match the workspace.
- [x] Documented architecture, UI style, and implementation planning.
- [x] Verified TypeScript and production build.
- [x] Centralized site identity and portrait configuration.
- [x] Custom animated signature intro.
- [x] Responsive Hero and social links.
- [x] Initial About section.
- [x] English/Arabic dictionary and RTL support.
- [x] Light/dark preference system.
- [x] Scroll reveals and reduced-motion handling.
- [x] TALAQ and EduTrack featured showcases.
- [x] TALAQ/EduTrack dedicated case-study routes.
- [x] Published secondary gallery: Prayer Times, Photography Booking, and User Management System.
- [x] Interactive skills groups and project relationships.
- [x] CV PDF and portrait assets.

- [x] P0 fixes: removed Hero location reference, aligned title/metadata to `Full-Stack Developer & Computer Systems Engineer`, fixed `ProjectShowcase.tsx` `<ol>` list markup, and gitignored root diagnostic `.txt` logs.
- [x] P1 stabilization: stabilized Journal numbering/Arabic digits/CSS (`Journal.tsx`, `journal.ts`, `journal.css`, `ArticleView.tsx`), improved `Reveal.tsx` typing + reduced-motion/no-JS fallbacks (`layout.tsx`, `reveal.css`, `globals.css`), fixed `ProjectGallery.tsx` URL/keyboard handling, `SignatureIntro.tsx` timeout cleanup, `PrefsProvider.tsx` functional updates, and `Nav.tsx` mobile drawer accessibility; added `Footer.tsx`, `app/not-found.tsx`, and `app/error.tsx`.
- [x] P2 quality, SEO, performance, and security: removed rejected timeline Experience code (`Experience.tsx`, `experience.css`, `experienceSection`); temporarily disabled the Hero CV download button (`Hero.tsx`) pending the verified final CV; eliminated the Arabic initial-render text flash (`layout.tsx`, `globals.css`, `PrefsProvider.tsx`); added `metadataBase`, canonical URLs, OpenGraph/Twitter metadata, `app/sitemap.ts`, `app/robots.ts`, `Person`/`Article` JSON-LD, `app/icon.svg`, `app/apple-icon.tsx`, and dark/light `themeColor`; configured `turbopack.root` and HTTP security headers in `next.config.ts`; extracted `SectionHeader.tsx` and removed inactive `.gal-inline` duplicate mounts in `ProjectGallery.tsx`; added focused `node --test` tests (`tests/portfolio.test.mjs`).

## Current Implementation
- Homepage composition (`app/page.tsx`) includes `Person` JSON-LD, SignatureIntro, Nav, Hero, About, FeaturedProjects, ProjectGallery, Skills, temporary `experience` anchor (`NextSections`), Journal, temporary `contact` anchor (`NextSections`), and global `Footer` (`app/layout.tsx`).
- The repository is on `main` (uncommitted working-tree changes awaiting owner review).
- Documentation in `README.md`, `AGENTS.md`, and `docs/` is synchronized with the workspace.
- `npm run typecheck`, `node --test tests/portfolio.test.mjs`, and `npm run build` pass cleanly without the parent-lockfile warning.

## Pending
- Replace temporary Experience, Journal, and Contact placeholders.
- Implement Ask Yara.
- Implement Yara Lab.
- Implement Recruiter Mode.
- Implement the Admin Dashboard and Supabase integration.
- Complete final cross-browser/device testing.
- Complete deployment and custom-domain setup.
- Rebuild an English-only CV with verified ATS-ready content.
- Configure lint tooling and a lint script.
- Configure a test runner and test suite.
- Resolve the Next.js parent-lockfile workspace-root warning. -> configured via `turbopack.root` in `next.config.ts`.

## Known Issues
- `NextSections.tsx` is explicitly temporary.
- The existing README lists the project roadmap but is not a substitute for verified implementation status.
- No ESLint dependency (`eslint`, `eslint-config-next`) or `lint` script is installed yet (awaiting owner approval to install devDependencies).
- No `test` script is wired into `package.json` yet (`tests/portfolio.test.mjs` runs via `node --test` with zero dependencies).
- `/public/files/Yara-Hamed-Jaber-CV.pdf` is gitignored and unverified; the Hero CV button is temporarily disabled (`Hero.tsx`) until the final verified English-only CV is rebuilt and published.
- `public/images/projects/talaq-login-mobile.png` is byte-for-byte identical to `talaq-login-desktop.png`, `booking-interface-selected.png` is identical to `booking-interface-overview.png`, and `talaq-manager.png` is unused; kept intact pending separate visual review.

## Next Steps
1. Approve and implement Experience only after current phase review.
2. Implement Journal next.
3. Implement Contact.
4. Add remaining advanced features in the approved phase sequence.
5. Run build, typecheck, and manual accessibility/responsive checks.

## Phase Status (supersedes earlier Experience/Next Steps notes above)
- P0, P1, & P2: completed (pending ESLint devDependency installation approval) and awaiting owner review.
- Experience & Credentials (05): Implemented `ExperienceCredentials` (`components/ExperienceCredentials.tsx`, `app/credentials.css`, `lib/credentials.ts`, `lib/credentials-source.ts`) replacing the `#experience` placeholder with verified Approved Technologies W.L.L. practical training (`July 2026 – September 2026`) and Code Tech `FrontEnd Web Development` (`120` hours, `July 24, 2025 – September 25, 2025`) certificate + interactive PDF viewer/open/download actions and 2 reserved internal slots. Full interactive Career Constellation remains deferred per `docs/DECISIONS.md` until remaining verified stations/certificates are provided.
- Yara Lab (08): Implemented 3 published interactive workbenches (`components/lab/RtlInspector.tsx`, `components/lab/BrandContrastLab.tsx`, `components/lab/AccessControlLab.tsx`, plus shared pure helpers in `lib/lab-simulators.ts`): RTL/Logical CSS Inspector, Brand & Contrast Lab (WCAG 2.1 ratio + fluid `clamp()` preview), and educational client-side RBAC Access Control Simulator. Upgraded `components/Lab.tsx` to reuse `SectionHeader`, gate pointer glow to mouse (`pointerType === 'mouse'`), add arrow-key rail navigation + `aria-live` filter counts, and harden `isVisible()` in `lib/lab.ts`. Made `.lab-stage` responsive in `app/lab.css`.
- Journal: Archived the 3 bilingual articles to `docs/archive/journal-articles.json` and removed Journal from homepage, Nav, Footer, sitemap, Ask Yara knowledge, and unused routes/components/styles. Configured permanent redirects (`308`) for `/journal` and `/journal/:slug` -> `/#projects` in `next.config.ts` and renumbered sections (`06` Services, `07` Yara Lab, `08`/`09` Contact).
- Final Consistency & CV Pass: Unified shared professional identity (`lib/profile.ts`: `Front-End Developer | React.js | Next.js | TypeScript`, `"Front-end today. Full-stack tomorrow."`, and `Arabic · English` / `العربية · الإنجليزية` without parenthetical proficiency labels) across Hero, About, Metadata, JSON-LD, Recruiter Mode, Ask Yara, and CV. Added genuine project cover images and internal SVG technical diagrams (`components/ArticleDiagram.tsx`) to all 3 Journal articles. Generated a single-page ATS-friendly English CV PDF (`public/files/Yara-Hamed-Jaber-CV.pdf`, editable HTML/Python sources in `docs/cv/`) aligned with verified documents, and enabled CV download links in Hero, Footer, Contact, and Recruiter Mode.
- Ask Yara Backend: Implemented zero-dependency Gemini REST endpoint `app/api/ask/route.ts` connected via `lib/ask.ts` (`ASK_ENDPOINT = '/api/ask'`), shared validation (`lib/ask-validation.ts`), isolated rate limits (`allowAsk` in `lib/rate-limit.ts`), and published-only grounded context (`buildPortfolioKnowledge` in `lib/knowledge.ts`), with clean `503` + `mailto:` fallback when `GEMINI_API_KEY` is unset.
- Remaining: Owner approval for `eslint` + `eslint-config-next` installation and `package.json` scripts (`lint`, `test`); separate visual review of duplicate/unused screenshots; published Journal entries; Experience content; Contact; later phases; final verified CV rebuild.
- Exact next step: Owner reviews P2 changes and confirms ESLint package installation or next phase.


## Pre-Supabase frontend completion (code delivered; NOT verified, NOT approved)
- Delivered: Services (07), Lab (08, local typed data, dev-only labelled drafts), Testimonials (empty; renders nothing), Contact (09, or 10 with testimonials) with Resend email delivery, Footer (with Recruiter link), `/recruiter` (printable, verified data only), Ask Yara interface (backend disconnected), Nav with Services and Lab, next-section chain Skills → Experience placeholder → Journal → Services → Lab → Contact. Section numbers use `padStart`.
- Contact: `lib/contact.ts` (shared validation), `app/api/contact/route.ts` (origin check, size cap, honeypot, 2.5 s minimum fill time, link cap, validation, Resend REST call, plain text only), `lib/rate-limit.ts` (in-memory), `components/Contact.tsx`. "Sent" is shown only when Resend returned an id. With no credentials the server answers 503 and the form opens the visitor's email app, saying so. Env: RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL (optional), CONTACT_RATE_SALT (optional). No package installed.
- Hero location text emptied via `location: ''` in `lib/i18n.ts`; Hero markup cleanup needs `components/Hero.tsx`.
- Not done: typecheck, build, manual checks, Hero markup, Resend domain verification.
- Deferred, unchanged: Supabase, migrations, admin, Career/Credential Constellation, real Journal content, unverified experience and certificates.
- Exact next step: owner applies the files, runs `npm run typecheck` and `npm run build`, sends the first error and `components/Hero.tsx`; then the separate Supabase phase.