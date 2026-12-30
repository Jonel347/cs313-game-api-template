# Library Mayhem API

Backend API for **Library Mayhem**, a multiplayer library game for the SorSU Bulan Campus library.

CS 313 Software Engineering 1, A.Y. 2026–2027.

- **Developer:** Jonel C. Bondad (Jonel347), BSCS 3-2
- **Group and game concept:** Team 12 (3-2)

This repository contains my individual backend implementation of my group's game concept.

## Tech stack

| Layer | Tool |
|---|---|
| Runtime | Node.js 22 LTS or newer |
| Web framework | Express 5 |
| Database | PostgreSQL 16 or newer |
| ORM and migrations | Sequelize 6 with sequelize-cli |

## Setup

Clone the repository:

```bash
git clone https://github.com/Jonel347/cs313-game-api-template.git
cd cs313-game-api-template
npm install
```

Copy `.env.example` to `.env`, then enter your own PostgreSQL password in `DB_PASSWORD`.

Run the following commands:

```bash
npm run db:create
npm run db:migrate
npm run db:seed
npm run db:check
npm run dev
```

Note: Run `db:create` only when creating the database for the first time.

## Environment variables

| Key | Example | Purpose |
|---|---|---|
| NODE_ENV | development | Which configuration block to use |
| PORT | 3001 | Port the API listens on |
| DB_HOST | 127.0.0.1 | PostgreSQL host |
| DB_PORT | 5432 | PostgreSQL port |
| DB_NAME | library_mayhem | Database name |
| DB_USER | postgres | Database user |
| DB_PASSWORD | (your own) | Database password. Never commit this. |
| HUB_API_KEY | dev-hub-key | Key used by the Library Game Hub to access results |

## Endpoints (Hub Contract v1.2)

Base URL: `http://localhost:3001/api/v1`

| Method | Path | Purpose | Success |
|---|---|---|---|
| GET | /health | Checks API status and database connection | 200 (503 when database is down) |
| GET | /game-info | Returns game information and player limits | 200 |
| GET | /results | Returns finished games, player information, and top players. Requires the `X-Hub-Key` header. Supports optional `?since=` | 200 (401 without the key) |

## What "completed" means in my game

A game session is considered finished when its status is CLOSED and it has an ended_at timestamp. A player is considered completed when the players.completed field is true. The final results include each player's school ID, nickname, score, and completion status.

## Tables

The database contains the following tables in migration order:

1. `users`
2. `question_sets`
3. `questions`
4. `choices`
5. `game_sessions`
6. `players`
7. `game_answers`

## Database scripts

| Command | What it does |
|---|---|
| `npm run db:create` | Creates the database |
| `npm run db:migrate` | Runs migrations that have not run yet |
| `npm run db:migrate:status` | Lists every migration as up or down |
| `npm run db:seed` | Loads the seed data |
| `npm run db:check` | Counts the rows in every table |
| `npm run db:reset` | Rebuilds the database and reloads seed data |
| `npm run check` | Runs the automated project checks |