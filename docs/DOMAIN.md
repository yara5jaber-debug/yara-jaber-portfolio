# Yara Jaber Portfolio — Domain

## Scope
Public personal portfolio, bilingual content, theme preferences, project showcases, project case studies, a secondary project gallery, and an interactive skills index.

## Routes and Sections
- `/`: Signature intro, navigation, Hero, About, Featured Projects, More Projects gallery, Skills, and temporary Experience/Journal/Contact anchors.
- `/projects/talaq`: TALAQ case study.
- `/projects/edutrack`: EduTrack case study.
- Unknown project slugs fall through `notFound()`.

## Implemented Features
- Session-only signature intro; reduced-motion visitors skip it.
- Responsive desktop/mobile navigation with active-section observation.
- Language switcher (`en`/`ar`) and light/dark theme switcher.
- English LTR and Arabic RTL document attributes.
- Local-storage persistence for language and theme.
- Scroll reveals and screenshot switches with motion-reduction support.
- Featured TALAQ and EduTrack showcases.
- Dedicated bilingual case-study pages.
- Published gallery: Prayer Times, Photography Booking, User Management System.
- Skill categories, selection state, linked projects, and derived related skills.

## Component Architecture
- `app/page.tsx`: composes the homepage.
- `app/layout.tsx`: metadata, fonts, pre-paint preference boot script, and providers.
- `app/projects/[slug]/page.tsx`: static project params, metadata, and case-study route.
- `components/PrefsProvider.tsx`: shared language/theme state.
- `components/Nav.tsx`: desktop/mobile navigation and preference controls.
- `components/Reveal.tsx`: viewport-driven reveal behavior.
- `components/FeaturedProjects.tsx`, `ProjectShowcase.tsx`, `CaseStudy.tsx`: project presentation.
- `components/ProjectGallery.tsx`, `Skills.tsx`: secondary project and skill interaction.

## Data Structures
- `lib/site.ts`: public identity, email, social links, CV, and portrait configuration.
- `lib/i18n.ts`: bilingual UI dictionaries and types.
- `lib/projects.ts`: `Project`, `Media`, and `CaseSection`; featured TALAQ/EduTrack data.
- `lib/gallery.ts`: publishable secondary project records and media readiness.
- `lib/skills.ts`: skill groups, skills, project links, and derived relationships.
- Portfolio names remain Latin-script names in both languages.

## Featured Project Data
### TALAQ
- Arabic RTL support-ticket platform for customers, agents, and managers.
- Supabase Auth, PostgreSQL Row Level Security, manager tools, and Google Gemini summaries.

### EduTrack
- Course discovery, enrollment, lessons, assignments, calendar, profile, progress, and light/dark mode.
- Next.js, TypeScript, Tailwind, TanStack Query, React Hook Form, Zod, and JSON Server.
- Demo authentication is explicitly not production authentication.

## Secondary Gallery
Published: Prayer Times, Photography Booking, and User Management System.
Only gallery items marked `published` and with required data are rendered.

## Localization
- Default: English.
- Arabic: RTL document direction and Arabic font stack.
- Tech names and project names use Latin letters.
- Bilingual strings are colocated in typed dictionaries and project data.

## Technical Constraints
- Preserve Next.js App Router and existing architecture.
- Do not introduce a second language/theme system.
- Preserve public project facts and media readiness.
- Never imply completion or achievements not recorded in the workspace.
- No backend, database, or secret configuration belongs in this portfolio repository.
- `NextSections.tsx` is temporary and must be replaced in later approved phases.
