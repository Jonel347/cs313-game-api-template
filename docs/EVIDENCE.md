# Library Mayhem — Week 10 Evidence

## Project Information

- **Project:** Library Mayhem
- **Course:** CS 313 — Software Engineering 1
- **Academic Year:** 2026–2027
- **Developer:** Jonel C. Bondad
- **GitHub Username:** Jonel347
- **Section:** BSCS 3-2
- **Team:** Team 12 (3-2)

## Technology Stack

- Node.js
- Express.js
- PostgreSQL
- Sequelize ORM
- Git and GitHub

## GitHub Submission

- **Repository:** https://github.com/Jonel347/cs313-game-api-template
- **Feature Branch:** feature/backend-setup
- **Pull Request:** https://github.com/Jonel347/cs313-game-api-template/pull/1
- **Pull Request Status:** Open

## Database Testing

The database was tested using the disposable database `library_mayhem_test`.

- All 7 database migrations completed successfully.
- All 7 seeders executed successfully.
- Migration rollback and re-migration were tested.
- Running the seed command again did not duplicate the seed data.
- Database verification found 7 tables containing 42 rows.

### Seed Data Verification

| Table | Rows |
|---|---:|
| users | 6 |
| question_sets | 1 |
| questions | 5 |
| choices | 20 |
| game_sessions | 1 |
| players | 3 |
| game_answers | 6 |
| **Total** | **42** |

## API Testing

The automatic checker verified these endpoints:

- `/health` — HTTP 200; database connection successful.
- `/game-info` — returned the Library Mayhem project information.
- `/results` without an API key — HTTP 401.
- `/results` with a valid API key — passed.
- `/results?since=` — passed.
- Invalid `since` parameter — HTTP 400.

The results endpoint returned one finished game with three completed players.

## Git Workflow Evidence

- Development work was completed on `feature/backend-setup`.
- Changes were committed locally using Git.
- The feature branch was pushed to GitHub.
- Pull Request #1 targets the `develop` branch.
- The Pull Request remains open for review.

## Database Design Evidence

- The updated Entity Relationship Diagram is saved at `docs/ERD.md`.
- The diagram documents all seven database tables.
- Foreign-key relationships and unique constraints are documented.
- Design Change Notice 01 is included.

## Evidence Screenshots to Attach

1. Successful migration execution.
2. Successful seeder execution.
3. Database table and row-count verification.
4. Successful `/health` response.
5. Successful `/game-info` response.
6. Successful `/results` response.
7. GitHub repository and Pull Request.
8. Updated ERD.

