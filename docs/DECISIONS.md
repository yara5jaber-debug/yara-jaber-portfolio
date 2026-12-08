# Yara Jaber Portfolio — Decisions

## Approved Identity
- Name and title are fixed: YARA JABER / يارا جبر; Full-Stack Developer & Computer Systems Engineer.
- Brand statement is fixed: "Building Digital Experiences That Matter."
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
