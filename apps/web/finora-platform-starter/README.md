# Finora platform starter

This is the first additive foundation for the Finora transition. It does **not** replace the existing SmartAccounting desktop project or migrate its database.

## Included
- `backend/api`: minimal Spring Boot 3.5 / Java 21 API skeleton with `GET /api/health`.
- `docs/architecture/decisions.md`: target architecture and security/accounting boundaries.
- `docs/migration/legacy-findings.md`: findings grounded in the uploaded Java source and database inventory supplied during the project.

## Run the API
Requirements: JDK 21 and Maven 3.9+.

```bash
cd backend/api
mvn spring-boot:run
```

Then open `http://localhost:8080/api/health`.

This initial health endpoint is intentionally public and contains no customer data. Do not add business data endpoints until authentication and business authorization are implemented.

## Next engineering milestone
Complete the MariaDB DDL inventory and prove the SQL backup can be restored into a disposable test database. Then write PostgreSQL/Flyway migrations from verified schema details. Do not point this starter at the production/legacy database.
