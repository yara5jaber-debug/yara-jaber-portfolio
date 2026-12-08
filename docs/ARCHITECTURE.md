# Architecture

## Status
The implemented portfolio is a statically rendered Next.js App Router application. Project and UI content are local TypeScript modules. Supabase, an admin dashboard, Ask Yara, Yara Lab, and Recruiter Mode are planned and are not present in the current source.

## Runtime Architecture
```mermaid
flowchart LR
  U[Browser] --> L[layout.tsx]
  L --> P[PrefsProvider]
  P --> N[Next.js App Router]
  N --> H[app/page.tsx]
  N --> C[app/projects/slug/page.tsx]
  H --> CV[Components]
  C --> CV
  CV --> D[lib data modules]
  D --> S[Public assets]
```

## Routing
- `/` is composed by `app/page.tsx`.
- `/projects/talaq` and `/projects/edutrack` are generated from `generateStaticParams()`.
- Unknown slugs call `notFound()`.
- Navigation uses Next/Link plus homepage anchor links.
- Project routes share `Nav` and `CaseStudy`.

## Component Hierarchy
```mermaid
flowchart TD
  Layout[layout.tsx] --> Prefs[PrefsProvider]
  Prefs --> Page[page.tsx]
  Page --> Intro[SignatureIntro]
  Page --> Nav
  Page --> Hero
  Page --> About
  Page --> Featured[FeaturedProjects]
  Featured --> Showcase[ProjectShowcase]
  Featured --> Links[ProjectLinks]
  Page --> Gallery[ProjectGallery]
  Page --> Skills
  Page --> Anchors[NextSections temporary]

  Prefs --> ProjectPage[projects/slug/page.tsx]
  ProjectPage --> Nav
  ProjectPage --> CaseStudy
  CaseStudy --> Frame[MediaFrame]
  CaseStudy --> Links
```

## Data Flow
- `lib/site.ts` supplies public identity, email, social links, CV, and portrait.
- `lib/i18n.ts` supplies English/Arabic UI dictionaries.
- `lib/projects.ts` supplies TALAQ/EduTrack case-study models.
- `lib/gallery.ts` supplies publishable secondary gallery projects.
- `lib/skills.ts` supplies skill groups and project relationships.
- Components receive data through imports and preferences through `PrefsProvider`.
- No server state or portfolio database is implemented.

## Preference and Localization Flow
`layout.tsx` boots `lang`, `dir`, theme, and intro state before paint.

```mermaid
sequenceDiagram
  participant HTML as html element
  participant Boot as boot script
  participant Provider as PrefsProvider
  participant UI as Components

  Boot->>HTML: Restore yj-lang and yj-theme
  Boot->>HTML: Set intro play/skip state
  HTML->>Provider: Initial attributes
  Provider->>UI: lang, theme, and typed dictionary
  UI->>HTML: Toggle updates attributes/localStorage
```

Storage keys:
- `yj-lang`: `en` or `ar`
- `yj-theme`: `light` or `dark`
- `yj-intro`: session marker

## Rendering and Styling
- Server and static rendering use Next.js App Router.
- Interactive preferences and selectors use client components.
- Tailwind utilities are used for layout and spacing.
- Section CSS lives in `app/globals.css`, `about.css`, `projects.css`, `gallery.css`, `skills.css`, `reveal.css`, and `shot-nav.css`.
- Next/Image serves local portrait and project media.

## Planned Supabase/Admin Integration
This is not implemented. A future integration must remain a separate server-backed phase, with content approval and no new duplicate localization/theme system.

```mermaid
flowchart LR
  Pub[Public App] --> Auth[Planned Supabase Auth]
  Auth --> Admin[Planned Admin Dashboard]
  Admin --> CMS[Planned portfolio content]
  CMS --> Pub
```

Current portfolio components must remain independent until the admin phase is approved.

## Technical Boundaries
- No API keys or secrets in source.
- No application database or backend currently exists.
- Secondary gallery publication is controlled by local typed data.
- Missing project media is represented as an explicit labelled empty frame.
