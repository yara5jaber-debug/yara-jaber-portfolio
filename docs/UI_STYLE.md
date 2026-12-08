# UI Style System

## Brand Identity
The portfolio uses a premium editorial identity: restrained asymmetry, expressive typography, large numbered headings, masked reveals, and browser-style project frames.

Approved colors:
- Soft Beige: `#F3E6D5`
- Berry Wine: `#70152F`
- Dark Cocoa: `#2D1C18`

Dark theme uses `#1F1311` as background, Beige foreground, and pink accent tones. It is an approved theme treatment, not a new palette system.

## Typography
Imported fonts:
- `Playfair Display` 500/600 and italic: English display and editorial headings.
- `DM Sans` 400/500: English body and interface text.
- `Amiri` 400/700: Arabic display and some interface labels.
- `IBM Plex Sans Arabic` 400/500: Arabic body text.

Root display font and body font switch through `html[lang="ar"]`. Project names and technologies remain Latin/unchanged.

## Design Tokens
Defined in `app/globals.css`:
- `--bg`
- `--fg`
- `--accent`
- `--accent-solid`
- `--on-solid`
- `--muted`
- `--line`
- `--jaber-a`
- `--jaber-b`
- `--glow`
- `--ease: cubic-bezier(.2,.75,.2,1)`
- `--f-display`
- `--f-body`

The 3-column or 12-column desktop compositions use Tailwind's max width `1280px`, horizontal padding `24px` mobile and `40px` desktop.

## Spacing and Scale
Section padding uses `clamp(5rem, 11vw, 9rem)`. Major headings use responsive `clamp()` values. Gap, margin, border, and radius values are section-specific rather than centralized into a component library.

## Layout Patterns
- Hero: two-column on desktop, stacked on mobile.
- About: editorial title, portrait, lead copy, metadata rows.
- Featured Projects: two compositions:
  - TALAQ uses layered frames.
  - EduTrack uses a full-width stage and numbered highlights.
- Gallery: oversized project index with sticky preview on desktop and inline preview on mobile.
- Skills: category rail/list, selectable skills, project links, and related chips.
- Case studies: cover, table of contents, numbered sections, gallery, and next-project link.

## Reusable Components
- `Signature` / `BrandJ`: signature typography and custom J.
- `SignatureIntro`: session-only overlay.
- `Nav`: desktop/mobile navigation and preference controls.
- `PrefsProvider`: language/theme context.
- `Reveal`: viewport reveal wrapper.
- `MediaFrame`: browser-like screenshot frame and missing-media state.
- `ProjectLinks`: shared project actions.
- `ProjectShowcase`: TALAQ/EduTrack homepage compositions.
- `ProjectGallery`: published secondary gallery.
- `Skills`: category and skill explorer.

## Controls
- Solid buttons are filled accent with pill radii.
- Ghost buttons use a foreground border.
- Text links use a one-pixel underline.
- Icon controls are 2.5rem circular buttons.
- Interactive frames use `:hover`, `:active`, `:focus-visible`, and visible pressed states.

## Animation and Interaction
- Signature: masked rise, orbit draw, star pop, intro exit.
- Scroll reveal: fade-up, text rise, image clip, and line draw.
- Project switching: fade/translate frame swap.
- Pointer parallax: subtle 2D portrait, frame, and stage movement.
- Hover: raised controls, accent borders, underline and arrow motion.
- Reduced motion: global animation duration is effectively `0.001ms` and scroll behavior becomes auto.

## Responsive Behavior
- Mobile: stacked sections, mobile menu, inline gallery previews.
- Tablet: two-column project and detail areas where appropriate.
- Desktop: 12-column layouts, sticky galleries/case-study contents/skill groups.
- Grid children use `min-width: 0` to prevent horizontal overflow.

## Light/Dark and RTL
- Light and dark modes share CSS variables.
- Arabic uses `html[lang="ar"]` and `html[dir="rtl"]`.
- RTL mirrors navigation and line/orbit/arrow positioning only where appropriate.
- Arabic sections use their own scale and line-height rather than a full visual mirror.

## Accessibility
- Semantic sections, headings, lists, buttons, links, and `aria-*` states.
- Root `:focus-visible` outline and offset.
- Descriptive Next/Image alternatives.
- Decorative SVGs are hidden from assistive technology.
- Controls have text or aria labels.
- Motion preferences are honored.
