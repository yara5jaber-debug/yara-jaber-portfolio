# Yara Jaber Portfolio — Specification

## Functional Requirements
FR-1: Default to English and LTR; restore a saved language preference before first paint.
FR-2: Toggle between English and Arabic and update `lang`/`dir` on the root element.
FR-3: Toggle light/dark mode and persist the choice locally.
FR-4: Render a once-per-session signature intro unless reduced motion is active or the preference is already satisfied.
FR-5: Provide desktop and mobile navigation to implemented homepage sections.
FR-6: Download the CV from `/files/Yara-Hamed-Jaber-CV.pdf`.
FR-7: Render TALAQ and EduTrack showcases and dedicated case-study routes.
FR-8: Navigate TALAQ screenshots by controls, keyboard arrows, swipe, or clickable behind frames.
FR-9: Switch EduTrack and gallery previews.
FR-10: Render only published secondary gallery projects with complete required fields.
FR-11: Show skill groups, selected skills, linked projects, and related skills.
FR-12: Use real or clearly labelled missing media; never fabricate screenshots.
FR-13: Render published bilingual Journal entries in `#journal` and `/journal/[slug]`, and render drafts only in non-production environments; show an empty state when no published entries exist.
FR-14: Provide a global `<footer>` landmark and branded bilingual 404 (`app/not-found.tsx`) and error (`app/error.tsx`) pages.

## User Stories
- As a recruiter, I can scan Yara's identity, skills, and featured work quickly.
- As a visitor, I can switch between English and Arabic without duplicating page systems.
- As a mobile visitor, I can use navigation and project controls comfortably.
- As a hiring manager, I can open live demos and source repositories for relevant work.
- As an accessibility-conscious visitor, I can use semantic controls and reduced-motion preferences.
- As a future maintainer, I can update identity, project, gallery, skill, and translation data without changing components.

## Accessibility
- Use semantic sections, headings, lists (`<ol>`/`<ul>` with `<li>` children), buttons, links, `<footer>`, and descriptive image alternatives.
- Provide visible `:focus-visible` styling, meaningful control labels, and mobile drawer focus/scroll-lock/Escape management.
- Preserve keyboard operation for navigation and interactive project/gallery controls (`ArrowUp`/`ArrowDown`/`Home`/`End` in ProjectGallery, arrows in TALAQ showcase).
- Mark decorative SVG and signature portions as hidden from assistive technology.
- Keep light/dark text contrast through centralized CSS tokens.
- Honor `prefers-reduced-motion` and ensure content remains accessible when JavaScript is unavailable (`html[data-js="1"]` gating).
- Do not rely on hover alone for active project or skill selection.

## Responsive Behavior
- Mobile: stacked layouts, mobile navigation, inline gallery preview, flexible project frames.
- Tablet: multi-column project details and responsive gallery.
- Desktop: sticky category/stage panels, active navigation, expanded project compositions.
- No horizontal overflow: grid children and long content must remain constrained.

## Acceptance Criteria
AC-1: No application code or package configuration changes are required for bilingual/theme switching.
AC-2: `/projects/talaq`, `/projects/edutrack`, and `/journal/[slug]` render with metadata and localized content.
AC-3: Unknown project or journal paths return the branded bilingual `app/not-found.tsx` view.
AC-4: Missing media is labelled with the expected file path.
AC-5: Experience and Contact contain real content only after later approved implementation phases; Journal shows published articles once approved entries are added.
AC-6: No removed project remains in public navigation or project data.
AC-7: `npm run typecheck` and `npm run build` succeed cleanly.
AC-8: Geographic location is not displayed in Hero or About (removed in P0).

## Explicitly Missing
- Verified Experience content/assets (Career Constellation) and published Journal articles.
- Contact implementation, Ask Yara, Yara Lab, Recruiter Mode, Admin Dashboard, and Supabase integration.
