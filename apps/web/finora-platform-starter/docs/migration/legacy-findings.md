# Legacy source review findings

Reviewed source archive: `finora-source-review.tar.gz`.

## Existing implementation
- Java 21 / JavaFX 21 application, Gradle build, source root `src/`.
- JDBC connection is hardcoded to `jdbc:mysql://localhost:3306/smart_accounting`, user `root`, empty password.
- Existing packages include DAO, model, service, and JavaFX UI layers.
- Journal validation checks required fields, at least two lines, non-negative amounts, one-sided debit/credit per line, and equal debit/credit totals.
- Journal and adjustment saves use JDBC transactions for header and lines.

## Confirmed issues in reviewed source
- `JournalDAO.saveJournalEntry` inserts `JournalEntries` without required `business_id`.
- `AdjustmentDAO.saveAdjustment` inserts `Adjustments` without required `business_id`.
- Journal/adjustment list, post, and delete operations are keyed by record ID and do not accept a business scope.
- General ledger queries filter by account ID and posted status, but do not independently scope by business ID.
- Trial balance aggregation filters posted status but does not accept a business ID or reporting date range.
- `IncomeStatementService.generateAdjustedIncomeStatement` accepts business name and period labels but obtains a trial balance without passing a business or date range.
- `postJournalEntry` changes status without revalidating the entry or verifying business ownership in the same transaction.
- `DatabaseConnection` embeds local root credentials in source.

These are reasons not to expose the existing DAOs directly to multiple customers. They should be replaced by business-scoped backend use cases and covered by tests.

## Known legacy schema facts supplied during the project review
- 13 tables: `Accounts`, `AdjustmentLines`, `Adjustments`, `branches`, `businesses`, `business_types`, `business_users`, `JournalEntries`, `JournalLines`, `permissions`, `role_permissions`, `roles`, `users`.
- Observed row counts: Accounts 21; AdjustmentLines 2; Adjustments 1; branches 1; businesses 1; business_types 1; business_users 0; JournalEntries 4; JournalLines 8; permissions 0; role_permissions 0; roles 5; users 0.
- Money columns observed as `DECIMAL(15,2)`.
- Existing schema has business IDs on accounts, journal entries, and adjustments; membership and role tables already exist.
- Foreign keys were observed for account/business, journal/lines/accounts, adjustments/lines/accounts, business/branches, and user/business/role/branch relationships.

## Not yet verified
- Full DDL including indexes, unique constraints, defaults, storage engines, and `ON DELETE` / `ON UPDATE` rules.
- Whether stored procedures/functions or events exist. The successful export used `--skip-routines` because the local MariaDB system table `mysql.proc` reported a version mismatch.
- Whether the SQL dump can be restored successfully into a clean test database.
- Exact row-level content and consistency of all records.

Do not create production migrations or perform cutover until these are verified.
