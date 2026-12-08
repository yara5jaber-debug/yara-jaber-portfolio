# ADR 002: Frontend UI Architecture

## Status
Accepted for the implemented portfolio.

## Context
The UI has one shared brand system, bilingual and RTL content, two themes, animated sections, several project layouts, and an interactive skills/gallery system.

## Alternatives
1. **Tailwind utilities plus section-specific CSS**
   - Matches the current code, preserves editorial variations, and avoids unnecessary abstraction.
   - Selected.
2. **CSS Modules for every component**
   - Provides stronger local boundaries, but the workspace already uses shared global theme tokens and section CSS.
   - Not selected because it would require unnecessary refactoring.
3. **Reusable design-system/component library**
   - Useful for larger product interfaces, but premature for this portfolio.
   - Not selected.
4. **Duplicate English/Arabic or light/dark implementations**
   - Increases maintenance and drift.
   - Rejected.

## Decision
Retain Tailwind CSS v4 utilities for layout plus section-specific CSS files for the editorial compositions. Retain one `PrefsProvider`, CSS variables, and typed content modules.

## Rationale
- Matches the verified source structure.
- Preserves the approved asymmetrical and locale-specific layouts.
- Keeps UI behavior accessible and centralized without a redesign.
- Avoids replacing working components or introducing a duplicate theme system.

## Trade-offs
- Section CSS can be less isolated than CSS Modules.
- Shared component styling spans several files.
- Future expansion should continue only with maintained patterns or a scoped design-system extraction.

## Consequences
New UI sections should reuse existing tokens, `Reveal`, `Nav`, `MediaFrame`, `ProjectLinks`, and preference conventions unless the owner approves a broader refactor.
