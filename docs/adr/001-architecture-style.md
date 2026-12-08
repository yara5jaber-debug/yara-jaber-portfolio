# ADR 001: Application Architecture Style

## Status
Accepted for the implemented portfolio.

## Context
The portfolio needs static public pages, localized content, theme preferences, responsive project displays, and two generated case-study routes. Content can be maintained locally without an early CMS.

## Alternatives
1. **Next.js App Router with static/SSR routes**
   - Fits routing, metadata, static generation, and React components.
   - Selected.
2. **Single-page React application**
   - Simpler routing, but weaker route metadata and static site integration.
   - Rejected.
3. **CMS-first architecture**
   - Suitable for future content operations, but premature for current local factual data.
   - Deferred.
4. **Supabase-first architecture**
   - Useful for the planned admin/dashboard phase, but not required for public content.
   - Deferred.

## Decision
Use Next.js App Router, React, strict TypeScript, local typed data modules, static assets, and small reusable components. Keep interactive state in providers/components; use local data rather than API calls.

## Rationale
- Preserves the existing homepage and project routes.
- Supports static project case studies and route metadata.
- Keeps project facts centralized and reviewable.
- Avoids unnecessary backend and package additions.

## Trade-offs
- Local content requires source edits rather than an admin UI.
- Static data cannot support dashboard editing until Supabase is implemented.
- Adding an admin system will require a separate migration phase.

## Consequences
Do not introduce a separate CMS, SPA router, or database into the current public implementation. Any future Supabase integration should be isolated from existing preference/localization code.
