# Repository Guidelines

## React Hooks Convention

- Always call React hooks through the `React` namespace (e.g., `React.useState`, `React.useEffect`, `React.useRef`, `React.useCallback`, `React.useMemo`).
- Do **not** destructure hooks in imports (`import React from 'react'`, never `import React, { useState, useEffect } from 'react'`).
- Whenever substituting existing hook calls to use `React.*`, remove the unused named hook imports from `'react'`.

## Payload CMS Collections Convention

- Always assign related collections to a clear `admin.group` (e.g., `Fleet`, `Content`, `Submissions`).
- Always organize fields into logical, clearly labeled **unnamed `tabs`** (e.g., `Vehicle Info`, `Operations`, `Compliance`, `Notes`) rather than leaving a flat wall of fields. Unnamed tabs keep the admin UI clean without nesting API/database columns.
- Use `collapsible` sections inside tabs when a tab has multiple distinct sub-groups.
- Use `row` layouts with explicit `admin.width` percentages (e.g., `50%`, `33.33%`) for related short fields inside each section.
- Place high-level workflow/lifecycle fields (such as `status`) in the sidebar via `admin: { position: 'sidebar' }`.
- Prefer `join` fields over duplicate `relationship` fields for reverse relations so assignments stay automatically in sync.
- Default access control to authenticated users (`({ req: { user } }) => Boolean(user)`) unless a collection intentionally needs public read/create access.
- After adding or modifying collections, always run `pnpm payload generate:types` and `npx tsc --noEmit`.

## Payload CMS Migrations Convention
- Production migrations are auto-applied on startup via `prodMigrations: migrations` in `src/payload.config.ts` (exported from `src/migrations/index.ts`).
- After any collection schema change, generate a migration with `pnpm payload migrate:create <descriptive_name>`, review the generated SQL, and commit the `.ts`, `.json`, and updated `src/migrations/index.ts` together.
- Never edit or delete a migration that has already been applied in production; always create a new migration for follow-up changes.
- See `docs/migrations.md` for deployment workflow and pre-existing database handling.
