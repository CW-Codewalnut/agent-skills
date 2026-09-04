# Arcline Ops — engineering conventions

*(Synthetic fixture. Invented conventions for a fictional product.)*

## Module placement

- HTTP routes live in `src/api/<resource>/route.ts`. One route file per resource; handlers
  stay thin and delegate to a sibling `service.ts`.
- UI feature modules live in `src/features/<feature>/`. A feature owns its components, its
  hooks and its tests.
- Shared primitives live in `src/lib/`. Nothing in `src/lib/` may import from `src/features/`.

## Tests

- Unit tests are colocated: `foo.ts` → `foo.test.ts` in the same directory.
- Integration tests live in `test/integration/` and run against the test database container.
- **Every new API route must be registered in `test/integration/routes.chain.test.ts`.** A
  route with no entry fails CI.
- Factories live in `test/factories/`. Do not hand-build domain records in a test.

## Errors

- Never throw raw strings or plain `Error` across a module boundary. Use `AppError` from
  `src/lib/errors.ts`, which carries an HTTP status and a stable `code`.
- API handlers never format error text for humans. The client maps `code` to copy.

## Money

- **All monetary values are stored and computed as integer paise.** Floats are prohibited in
  any path that touches an amount. Use the helpers in `src/lib/money.ts`.
- Rounding residue on a divided amount goes to the final instalment, never spread.

## Database

- Migrations live in `src/db/migrations/NNNN_short_name.sql`, forward-only, applied in order.
- Every migration file must carry a `-- rollback:` comment describing how to reverse it, even
  when the answer is "restore from backup".
- Schema files under `src/db/schema/` are the current-state reference and are regenerated
  after each migration.

## Commits and review

- Commit prefixes: `feat:`, `fix:`, `chore:`, `db:` for anything under `src/db/`.
- PRs touching `src/db/` or `src/api/disbursements/` require a second reviewer — see
  `CODEOWNERS`.
