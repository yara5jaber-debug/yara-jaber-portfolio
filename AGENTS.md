<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

---

# YARA JABER — PROJECT GUIDELINES

## 0. Agent Workflow

- Read `docs/PROGRESS.md` first whenever work resumes.
- Read `docs/BRIEF.md`, `docs/DOMAIN.md`, `docs/SPEC.md`, `docs/ARCHITECTURE.md`, `docs/UI_STYLE.md`, `docs/IMPLEMENTATION_PLAN.md`, `docs/DECISIONS.md`, and relevant ADRs only when relevant to the task.
- Preserve approved designs, localization, themes, project facts, and existing architecture.
- Never invent personal information, project details, achievements, or requirements.
- Update `docs/PROGRESS.md` after every completed milestone.
- Record important implementation or design decisions in `docs/DECISIONS.md`.
- Keep responses and source changes concise; minimize token usage and repetitive explanations.
- Never commit or push changes without explicit owner approval.

## 1. Project Identity

Personal portfolio for:

- English name: YARA JABER
- Arabic name: يارا جبر
- Professional title: Full-Stack Developer & Computer Systems Engineer
- Brand statement: Building Digital Experiences That Matter.

Never change the approved English or Arabic name spellings.

Do not include geographical references in the Hero or About sections.

## 2. Technology Stack

Existing project architecture:

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4 utilities and section-specific CSS files

Use existing dependencies and architecture. Avoid unnecessary packages, upgrades, or configuration changes.

## 3. Visual Identity

Approved brand colors:

- Soft Beige: #F3E6D5
- Berry Wine: #70152F
- Dark Cocoa: #2D1C18

Design direction:

- Premium editorial aesthetic.
- Distinctive typography.
- Asymmetrical compositions.
- Refined animations.
- Strong visual hierarchy.
- Responsive layouts.

Avoid generic templates and unnecessary decorative elements.

## 4. Localization and Themes

The portfolio supports:

- English as the default language.
- Arabic with complete RTL support.
- Light Mode.
- Dark Mode.

Preserve the existing localization and theme architecture.

Do not create duplicate language or theme systems.

Keep project names TALAQ and EduTrack in Latin letters in both languages.

## 5. Development Workflow

The owner manually maintains the project using VS Code.

Therefore:

- Inspect existing source files before proposing changes.
- Do not assume file paths or project structure.
- Do not edit the owner's local workspace.
- Do not create ZIP files.
- Provide complete, copy-ready source code.
- Specify the exact path of every new or modified file.
- Include all required imports.
- Never omit code using placeholders such as "...".
- Explain how new files should be created and integrated.
- Request missing source files instead of guessing their contents.

Do not reinstall dependencies or modify package.json unless explicitly necessary and approved.

## 6. Code Quality and Safety

- Preserve existing approved components.
- Avoid breaking unrelated sections.
- Use reusable, maintainable components.
- Follow TypeScript conventions.
- Use semantic HTML and accessible controls.
- Support mobile, tablet, and desktop.
- Respect prefers-reduced-motion.
- Never invent personal information, qualifications, achievements, or project features.
- Never expose API keys, passwords, or environment secrets.
- Do not commit sensitive information to GitHub.

## 7. Project Information

Primary projects:

1. TALAQ — Arabic support ticket management platform.
2. EduTrack — Learning management platform.

Keep project descriptions, technologies, screenshots, and achievements factually accurate.

## 8. Current Project Status

- GitHub repository: https://github.com/yara5jaber-debug/yara-jaber-portfolio
- Default branch: main
- Repository visibility: Public.
- Signature Intro: implemented.
- Hero: implemented with approved Full-Stack Developer & Computer Systems Engineer title and no geographic location.
- About: implemented with approved Full-Stack Developer & Computer Systems Engineer identity and no geographic location.
- Featured Projects: TALAQ and EduTrack showcases and `/projects/[slug]` case-study routes implemented.
- Secondary Project Gallery & Skills: implemented (`ProjectGallery`, `Skills`).
- Experience: deferred (timeline concept rejected; Career Constellation concept awaiting verified content and assets; `#experience` currently uses temporary `NextSections` anchor).
- The Journal: UI, `/journal/[slug]` route, and local data seam implemented (`lib/journal.ts`, `lib/journal-data.ts`, `lib/journal-source.ts`); awaiting owner-approved published bilingual articles.
- Footer, `not-found.tsx`, `error.tsx`: implemented.
- Contact, Ask Yara, Yara Lab, Recruiter Mode, Admin Dashboard, and Supabase: pending future approved phases (`#contact` currently uses temporary `NextSections` anchor).

Never assume sandbox changes have been transferred into the local workspace.

## 9. Implementation Phases

Build and review one phase at a time:

1. Hero and personal brand.
2. About.
3. Featured Projects: TALAQ and EduTrack.
4. Secondary Project Gallery.
5. Skills.
6. Experience.
7. The Journal.
8. Contact.
9. Ask Yara, Yara Lab, and Recruiter Mode.
10. Admin Dashboard and Supabase.
11. Final testing, deployment, and custom domain.

Do not start a new phase before the owner approves the previous one.

## 10. Final CV Reminder

At the end of the portfolio project, remind the owner to rebuild her English-only CV.

The CV must:

- Reflect Full-Stack Developer & Computer Systems Engineer positioning.
- Be ATS-friendly.
- Use verified experience and skills only.
- Highlight relevant projects and technical contributions.
- Avoid invented achievements or qualifications.
- Include a transparent ATS-readiness review.

Never promise a guaranteed ATS score of 100/100.

## 11. Working Principle

Understand the existing project before changing it.

Preserve approved work.

Deliver accurate, complete code.

Explain implementation clearly.

Prioritize quality, consistency, and maintainability over unnecessary complexity.