# Finora architecture decisions

## Product and repository
- Product name: **Finora**.
- Keep the existing GitHub repository name `SmartAccounting` during the transition.
- Preserve the JavaFX application and the MariaDB database as the legacy baseline until the replacement is validated.

## Target architecture
- `apps/desktop`: existing JavaFX client, progressively migrated to API calls.
- `apps/web`: Next.js client for browser access.
- `backend/api`: Spring Boot REST API; the single authority for accounting rules and authorization.
- `database/migrations`: versioned PostgreSQL migrations (Flyway).
- Supabase: hosted PostgreSQL and Auth. Clients never receive database owner credentials or a service-role key.

## Security boundaries
- Authenticate users through Supabase Auth.
- Backend verifies access tokens and derives the authenticated user identity from the verified token, never from a caller-supplied user ID.
- Every business-scoped API operation checks active membership and permission for the requested business.
- A branch membership must belong to the same business as its business membership.
- Enforce tenant isolation in backend queries. Add PostgreSQL row-level security as defense in depth after policies and connection strategy are designed and tested.
- Never store plaintext passwords. Existing legacy password hashes require an explicit migration/reset strategy; do not copy them into Supabase Auth as if they were Supabase credentials.

## Accounting invariants
- Monetary values use exact decimal/numeric types, never floating-point types.
- Journal entries must contain at least two valid lines, have non-negative amounts, and balance total debits to total credits.
- Posting is transactional and business-scoped. A posted entry is not silently edited or deleted; corrections use auditable reversing/correcting entries.
- Reports always require a business and a defined date range/period.
- Preserve auditability for changes to posted financial records.

## Delivery strategy
1. Complete source/schema inventory and verify backup restoreability.
2. Define and test PostgreSQL schema/migration mapping.
3. Build API authentication and business authorization.
4. Move accounting use cases into backend services and test invariants.
5. Migrate JavaFX to API; build Next.js against the same API.
6. Validate migrated totals and reports against the legacy application before cutover.
