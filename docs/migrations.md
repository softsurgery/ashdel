# Payload CMS Migrations Guide

This project uses Payload CMS's built-in PostgreSQL migrations (`@payloadcms/db-postgres`) configured in [src/payload.config.ts](../src/payload.config.ts):

```ts
db: postgresAdapter({
  pool: {
    connectionString: process.env.DATABASE_URL || '',
  },
  migrationDir: path.resolve(dirname, 'migrations'),
  prodMigrations: migrations,
})
```

---

## How Migrations Are Applied Automatically

1. **Migration files live in** [src/migrations/](../src/migrations/) and are exported in [src/migrations/index.ts](../src/migrations/index.ts).
2. **`prodMigrations: migrations`** imports them directly into `src/payload.config.ts`, so Next.js bundles them into the standalone production build (no extra CLI step is needed in [Dockerfile](../Dockerfile)).
3. **On app startup in production (`NODE_ENV=production`)**, Payload compares `migrations` against the `payload_migrations` table in PostgreSQL:
   - Any migration **not yet recorded** in `payload_migrations` is executed in order (`up`).
   - Already-applied migrations are skipped.
4. **In local development (`NODE_ENV !== 'production'`)**, `prodMigrations` does **not** run automatically on boot — use the CLI commands below when you want to test migrations locally.

---

## What You Should Do Right Now

Because [20261230_193625_initial_fleet_and_states.ts](../src/migrations/20261230_193625_initial_fleet_and_states.ts) is the **first** migration in this repository, it creates **all** tables from scratch.

### Case 1: Fresh / Empty Database
Nothing extra is needed. When the app starts in production (`NODE_ENV=production`), Payload automatically creates the `payload_migrations` table and applies `20261230_193625_initial_fleet_and_states`.

### Case 2: Existing Production Database (Already Has Tables from Auto-Push)
Do **not** deploy `20261230_193625_initial_fleet_and_states` directly against a DB that already has `users`, `media`, `clients`, etc. — PostgreSQL will fail with `relation "..." already exists`.

Pick one of these two approaches:

- **Option A (Recommended — safe incremental migration):**
  1. Take a database backup first:
     ```bash
     docker exec ashdel-postgres pg_dump -U ashdel ashdel > backup-$(date +%Y%m%d).sql
     ```
  2. Reset/replace the initial migration with:
     - A baseline migration representing the tables that already exist in prod (marked as applied in `payload_migrations`), **plus**
     - An incremental migration that adds only `trucks`, `drivers`, and `states`.
  3. Deploy normally — Payload runs only the incremental migration.

- **Option B (If `trucks`, `drivers`, and `states` were already pushed to prod):**
  Mark `20261230_193625_initial_fleet_and_states` as already applied in `payload_migrations` so Payload skips it on startup:
  ```sql
  INSERT INTO payload_migrations (name, batch)
  VALUES ('20261230_193625_initial_fleet_and_states', 1);
  ```

---

## Day-to-Day Migration Workflow

Whenever you add, remove, or change a field or collection:

1. **Edit the collection** in `src/collections/`.
2. **Regenerate TypeScript types & check types:**
   ```bash
   pnpm payload generate:types && npx tsc --noEmit
   ```
3. **Create a new migration:**
   ```bash
   pnpm payload migrate:create <descriptive_name>
   ```
   This creates the `.ts` migration file, schema `.json` snapshot, and updates [src/migrations/index.ts](../src/migrations/index.ts).
4. **Review the generated SQL** inside the new `.ts` file before committing (watch out for accidental drops or column renames).
5. **Test locally (optional):**
   ```bash
   pnpm payload migrate:status   # List pending vs. applied migrations
   pnpm payload migrate          # Apply pending migrations locally
   pnpm payload migrate:down     # Roll back the last migration batch
   ```
6. **Commit the collection changes, `src/payload-types.ts`, and everything in `src/migrations/` together.**
7. **Deploy** — production applies any unapplied migrations automatically when the new container starts.

---

## Guidelines & Safety Rules

- **Never edit or delete a migration** after it has been applied to production. Always create a new migration to fix or adjust schema changes.
- **Keep `src/migrations/index.ts` in sync** — if it doesn't export a migration, `prodMigrations` won't run it.
- **Back up PostgreSQL** before deploying destructive migrations (dropping tables/columns or changing column types).
- **Avoid `CREATE TABLE` without checking existing state** when bootstrapping a pre-existing DB (see Case 2 above).
- **Data migrations / seeds are separate** — keep seed scripts like [src/scripts/seed-states.ts](../src/scripts/seed-states.ts) idempotent and dev-only:
  ```bash
  pnpm run seed:states
  ```
