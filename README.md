# YARA JABER | Personal Portfolio

<p align="center">
  <strong>Front-End Developer | React.js | Next.js | TypeScript</strong>
</p>

<p align="center">
  Front-end today. Full-stack tomorrow.
</p>

<p align="center">
  A personal portfolio showcasing my technical skills, creative approach, and software development projects.
</p>

---

## About

I'm Yara Jaber, a front-end developer building responsive web applications with React.js, Next.js, and TypeScript. My next career goal is full-stack development.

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

- Editorial-inspired personal brand and multi-page visual identity (`/`, `/about`, `/projects`, `/skills`, `/experience`, `/services`, `/lab`, `/contact`, `/recruiter`).
- Responsive Hero section and `Footer` landmark.
- Custom SVG signature typography (`Signature`, `BrandJ`).
- Bilingual content architecture (English and Arabic) with RTL support.
- Light and Dark theme support with pre-paint boot script.
- About section, TALAQ and EduTrack featured showcases, and static case-study routes (`/projects/[slug]`).
- Exhibition-style secondary Project Gallery (`ProjectGallery`).
- Interactive Skills explorer linked to real projects (`Skills`).
- Experience & Credentials with interactive PDF previews and open/download actions.
- Services and Yara Lab, with three workbenches for RTL, contrast and fluid typography, and role-based access.
- Contact form with Web3Forms delivery and an email fallback, plus WhatsApp links in Contact, Footer, and Ask Yara.
- Ask Yara, a bilingual Gemini assistant grounded in published portfolio content.
- A printable Recruiter View (`/recruiter`) with dedicated page and social metadata, project summaries, and a downloadable CV.
- Branded bilingual `not-found.tsx` and `error.tsx` views.
- Reduced-motion and no-JS visibility fallbacks.

The Journal articles are archived in `docs/archive/journal-articles.json`. Legacy Journal URLs redirect to the Projects section.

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

Use `.env.example` as a template for environment settings. Contact submits directly from the browser to Web3Forms using the public `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` registered to the destination Gmail address. Set the key before building. The Gemini key for Ask Yara stays server-side.

### Verification

```bash
npm run typecheck
npm run lint
npm test
npm run build
npm run test:e2e
```

For browser tests, set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=playwright-test-key` in the environment before running the production build, and install Chromium with `npx playwright install chromium`. The Contact test intercepts its outgoing request and verifies the payload. The test value is for local and CI builds only.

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
│   ├── reveal.css
│   ├── api/ask/                # Ask Yara endpoint
│   ├── projects/[slug]/page.tsx
│   └── recruiter/page.tsx
│
├── components/
│   ├── About.tsx
│   ├── AskYara.tsx
│   ├── BrandJ.tsx
│   ├── CaseStudy.tsx
│   ├── Contact.tsx
│   ├── ExperienceCredentials.tsx
│   ├── FeaturedProjects.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── Lab.tsx
│   ├── MediaFrame.tsx
│   ├── Nav.tsx
│   ├── PrefsProvider.tsx
│   ├── ProjectGallery.tsx
│   ├── ProjectLinks.tsx
│   ├── ProjectShowcase.tsx
│   ├── Recruiter.tsx
│   ├── Reveal.tsx
│   ├── Signature.tsx
│   ├── SignatureIntro.tsx
│   ├── Services.tsx
│   ├── Skills.tsx
│   └── TechStrip.tsx
│
├── lib/
│   ├── gallery.ts
│   ├── i18n.ts
│   ├── knowledge.ts
│   ├── profile.ts
│   ├── projects.ts
│   ├── site.ts
│   └── skills.ts
│
├── docs/
├── tests/
├── public/
│   ├── images/
│   └── files/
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
- [x] Experience & Credentials, Services, and Contact.
- [x] Ask Yara, Yara Lab, and Recruiter Mode.
- [x] Journal archive and legacy redirects.
- [ ] Full Career Constellation, pending additional verified content and assets.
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

Front-End Developer | React.js | Next.js | TypeScript

- [GitHub](https://github.com/yara5jaber-debug)
- [LinkedIn](https://linkedin.com/in/yara-jaber-07430b377)

---

<p align="center">
  <strong>YARA JABER</strong>
  <br />
  Front-end today. Full-stack tomorrow.
</p>
