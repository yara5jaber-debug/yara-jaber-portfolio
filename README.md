# YARA JABER | Personal Portfolio

<p align="center">
  <strong>Full-Stack Developer & Computer Systems Engineer</strong>
</p>

<p align="center">
  Building Digital Experiences That Matter.
</p>

<p align="center">
  A personal portfolio showcasing my technical skills, creative approach, and software development projects.
</p>

---

## About

I'm Yara Jaber, a Full-Stack Developer and Computer Systems Engineer passionate about building complete, responsive, and meaningful digital experiences.

My work combines front-end development, backend integration, API communication, authentication, and database-driven applications.

I enjoy turning ideas into functional digital products through thoughtful design, clean code, and practical engineering.

## Tech Stack

The portfolio is built using:

| Technology | Purpose |
|---|---|
| Next.js | React framework and application routing |
| React | Component-based UI development |
| TypeScript | Type-safe development |
| Tailwind CSS v4 | Utility-first styling |
| Section CSS | Component- and section-specific stylesheets |

## Current Features

- Editorial-inspired personal brand and visual identity.
- Custom animated signature introduction (`SignatureIntro`).
- Responsive Hero section and `Footer` landmark.
- Custom SVG signature typography (`Signature`, `BrandJ`).
- Bilingual content architecture (English and Arabic) with RTL support.
- Light and Dark theme support with pre-paint boot script.
- About section, TALAQ and EduTrack featured showcases, and static case-study routes (`/projects/[slug]`).
- Exhibition-style secondary Project Gallery (`ProjectGallery`).
- Interactive Skills explorer linked to real projects (`Skills`).
- The Journal UI and `/journal/[slug]` article route (`Journal`, `ArticleView`, `JournalCover`, `CodeBlock`), awaiting published bilingual entries.
- Branded bilingual `not-found.tsx` and `error.tsx` views.
- Reduced-motion and no-JS visibility fallbacks.

*Features listed here describe the current portfolio implementation. Remaining sections are being developed in phases.*

## Brand Identity

The portfolio uses a distinctive three-color visual identity:

| Color | Hex | Role |
|---|---|---|
| Soft Beige | `#F3E6D5` | Primary background |
| Berry Wine | `#70152F` | Brand accent |
| Dark Cocoa | `#2D1C18` | Primary typography |

The design direction combines editorial typography, expressive visual details, subtle animations, and an elegant layout.

## Projects

The portfolio showcases two featured projects and a published secondary gallery:

### 1. TALAQ
An Arabic support ticket management platform connecting customers, support agents, and managers.

- Next.js
- React
- TypeScript
- Supabase
- PostgreSQL
- Google Gemini API

[Live Demo](https://talaq.vercel.app) · [GitHub Repository](https://github.com/yara5jaber-debug/talaq)

### 2. EduTrack
A learning management platform featuring course discovery, enrollment, lessons, assignments, and progress tracking.

- Next.js
- TypeScript
- Tailwind CSS
- TanStack Query
- React Hook Form
- Zod
- JSON Server

[Live Demo](https://edutrack-wine.vercel.app) · [GitHub Repository](https://github.com/yara5jaber-debug/edutrack)

## Getting Started

To run the portfolio locally:

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/yara5jaber-debug/yara-jaber-portfolio.git
```

Navigate to the project directory:

```bash
cd yara-jaber-portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```text
http://localhost:3000
```

## Project Structure

```text
yara-jaber-portfolio/
│
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── not-found.tsx
│   ├── error.tsx
│   ├── about.css
│   ├── projects.css
│   ├── shot-nav.css
│   ├── gallery.css
│   ├── skills.css
│   ├── journal.css
│   ├── reveal.css
│   ├── projects/[slug]/page.tsx
│   └── journal/[slug]/page.tsx
│
├── components/
│   ├── About.tsx
│   ├── ArticleView.tsx
│   ├── BrandJ.tsx
│   ├── CaseStudy.tsx
│   ├── CodeBlock.tsx
│   ├── FeaturedProjects.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Journal.tsx
│   ├── JournalCover.tsx
│   ├── MediaFrame.tsx
│   ├── Nav.tsx
│   ├── NextSections.tsx
│   ├── PrefsProvider.tsx
│   ├── ProjectGallery.tsx
│   ├── ProjectLinks.tsx
│   ├── ProjectShowcase.tsx
│   ├── Reveal.tsx
│   ├── Signature.tsx
│   ├── SignatureIntro.tsx
│   ├── Skills.tsx
│   └── TechStrip.tsx
│
├── lib/
│   ├── gallery.ts
│   ├── i18n.ts
│   ├── journal.ts
│   ├── journal-data.ts
│   ├── journal-source.ts
│   ├── projects.ts
│   ├── site.ts
│   └── skills.ts
│
├── docs/
├── public/
│   └── images/
│
├── .gitignore
├── AGENTS.md
├── package.json
├── package-lock.json
├── next.config.ts
└── tsconfig.json
```

## Development Roadmap

The portfolio is being developed in phases:

- [x] Initial Next.js project setup.
- [x] Personal brand and design direction.
- [x] Signature introduction.
- [x] Hero section.
- [x] About section.
- [x] Featured Projects and case studies (`TALAQ`, `EduTrack`).
- [x] Secondary Project Gallery.
- [x] Skills section.
- [ ] Experience ("Career Constellation" — deferred awaiting verified content and assets).
- [ ] The Journal (UI & `/journal/[slug]` route built; awaiting published bilingual articles).
- [ ] Contact section.
- [ ] Ask Yara, Yara Lab, and Recruiter Mode.
- [ ] Admin Dashboard and Supabase integration.
- [ ] Final testing, deployment, and custom domain.

## Localization

The portfolio supports:

- English (LTR).
- Arabic (RTL).

Both languages have dedicated content and layout considerations.

## Themes

Two visual themes are supported:

- Light Mode.
- Dark Mode.

The theme system uses centralized CSS variables to maintain visual consistency.

## Accessibility

The interface considers accessibility through:

- Semantic HTML.
- Descriptive image alternative text.
- Keyboard focus indicators.
- Reduced-motion preferences.
- Responsive typography and layouts.

## Contact

**Yara Jaber**

Full-Stack Developer & Computer Systems Engineer.

- [GitHub](https://github.com/yara5jaber-debug)
- [LinkedIn](https://linkedin.com/in/yara-jaber-07430b377)

---

<p align="center">
  <strong>YARA JABER</strong>
  <br />
  Building Digital Experiences That Matter.
</p>