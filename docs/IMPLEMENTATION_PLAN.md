# Implementation Plan

## Completed Milestones
1. [x] Next.js App Router project setup.
2. [x] Brand tokens, fonts, and light/dark theme.
3. [x] Language and RTL architecture.
4. [x] Session signature introduction.
5. [x] Responsive Hero and About (with location reference removed and title aligned in P0).
6. [x] TALAQ and EduTrack featured showcases.
7. [x] TALAQ/EduTrack case-study routes.
8. [x] Secondary published gallery.
9. [x] Skills explorer.
10. [x] Journal UI, `/journal/[slug]` route, and local data seam (`lib/journal*.ts`, awaiting published articles).
11. [x] Global `Footer`, branded `not-found.tsx` / `error.tsx`, mobile nav focus management, and reduced-motion/no-JS fallbacks (P1).
12. [x] Documentation and TypeScript build-cache hygiene.

## Remaining Implementation Order
Build and approve one phase before starting the next.

1. **Journal content**
   - Replace development placeholder drafts in `lib/journal-data.ts` with owner-approved bilingual articles.
   - Dependency: approved EN/AR article content.
   - Acceptance: published entries render on `/` and `/journal/[slug]` in production builds.

2. **Experience ("YARA — CAREER CONSTELLATION")**
   - Replace the temporary `experience` anchor with the approved interactive constellation concept (see `docs/DECISIONS.md`).
   - Dependency: verified experience entries and certificate assets.
   - Acceptance: factual constellation & credential viewer with responsive RTL/English and reduced-motion support.

3. **Contact**
   - Replace the temporary `contact` anchor.
   - Dependency: approved contact behavior and privacy-safe fields.
   - Acceptance: accessible form or link and clear success/error behavior.

4. **Ask Yara**
   - Dependency: approved scope and data source.
   - Acceptance: verified answers and clear boundaries.

5. **Yara Lab**
   - Dependency: approved experiments and evidence.
   - Acceptance: accurate, accessible project demonstrations.

6. **Recruiter Mode**
   - Dependency: approved recruiter workflow and content.
   - Acceptance: concise recruiter-focused view with no invented achievements.

7. **Admin Dashboard and Supabase**
   - Dependency: approved content model, authentication, roles, and environment configuration.
   - Acceptance: protected content operations, database policies, and no secret exposure.

8. **Quality and Release**
   - Configure lint tooling and a lint script.
   - Configure a test runner and focused test suite.
   - Resolve the parent-lockfile workspace-root warning.
   - Run responsive, RTL, keyboard, reduced-motion, typecheck, lint, test, and build validation.
   - Dependency: owner approval of the final deployment/domain.

## Cross-Phase Acceptance Criteria
- Approved brand and locale behavior remain unchanged.
- No invented project detail or personal information is added.
- Next.js App Router, typed data, and existing component conventions are preserved.
- Application changes are not made before owner phase approval.
- Final English-only CV uses verified experience and skills.
