# Implementation Plan

## Completed Milestones
1. [x] Next.js App Router project setup.
2. [x] Brand tokens, fonts, and light/dark theme.
3. [x] Language and RTL architecture.
4. [x] Session signature introduction.
5. [x] Responsive Hero and About.
6. [x] TALAQ and EduTrack featured showcases.
7. [x] TALAQ/EduTrack case-study routes.
8. [x] Secondary published gallery.
9. [x] Skills explorer.
10. [x] Documentation and TypeScript build-cache hygiene.

## Remaining Implementation Order
Build and approve one phase before starting the next.

1. **About privacy copy**
   - Remove the geographic label from Hero/About.
   - Dependency: verified approved replacement copy.
   - Acceptance: no location data appears in those sections.

2. **Experience**
   - Replace the temporary `experience` anchor.
   - Dependency: verified experience entries.
   - Acceptance: factual timeline and responsive RTL/English presentation.

3. **Journal**
   - Replace the temporary `journal` anchor.
   - Dependency: approved journal content/model.
   - Acceptance: publishable entries, semantic markup, and locale support.

4. **Contact**
   - Replace the temporary `contact` anchor.
   - Dependency: approved contact behavior and privacy-safe fields.
   - Acceptance: accessible form or link and clear success/error behavior.

5. **Ask Yara**
   - Dependency: approved scope and data source.
   - Acceptance: verified answers and clear boundaries.

6. **Yara Lab**
   - Dependency: approved experiments and evidence.
   - Acceptance: accurate, accessible project demonstrations.

7. **Recruiter Mode**
   - Dependency: approved recruiter workflow and content.
   - Acceptance: concise recruiter-focused view with no invented achievements.

8. **Admin Dashboard and Supabase**
   - Dependency: approved content model, authentication, roles, and environment configuration.
   - Acceptance: protected content operations, database policies, and no secret exposure.

9. **Quality and Release**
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
