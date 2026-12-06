# Yara Jaber — Portfolio (Phase 1: Intro + Hero)

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

- `components/SignatureIntro.tsx` — session-once brand reveal (skippable, reduced-motion safe)
- `components/Signature.tsx` — reusable YARA/JABER signature (used by intro and hero)
- `components/Hero.tsx`, `Nav.tsx`, `TechStrip.tsx`, `PrefsProvider.tsx` (theme + EN/AR)
- `lib/i18n.ts` dictionary (same shape can move to next-intl later) · `lib/site.ts` public contact data (no phone)
- `components/NextSections.tsx` is a temporary anchor placeholder: delete it in the next phase.
- To replay the intro: clear `yj-intro` from sessionStorage or open a new tab/session.
