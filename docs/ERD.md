# Library Mayhem — Entity Relationship Diagram

## Database Overview

The Library Mayhem database contains seven tables:
users, question_sets, questions, choices, game_sessions, players, and game_answers.

## Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ QUESTION_SETS : owns
    USERS ||--o{ GAME_SESSIONS : hosts
    USERS ||--o{ PLAYERS : joins

    QUESTION_SETS ||--o{ QUESTIONS : contains
    QUESTION_SETS ||--o{ GAME_SESSIONS : used_in

    QUESTIONS ||--o{ CHOICES : has
    QUESTIONS ||--o{ GAME_ANSWERS : answered_in

    GAME_SESSIONS ||--o{ PLAYERS : includes

    PLAYERS ||--o{ GAME_ANSWERS : submits
    CHOICES o|--o{ GAME_ANSWERS : selected_in

    USERS {
        int user_id PK
        varchar school_id UK
        varchar full_name
        varchar email UK
        varchar username UK
        varchar password_hash
        varchar role
        datetime created_at
    }

    QUESTION_SETS {
        int question_set_id PK
        int owner_user_id FK
        varchar title
        text description
        datetime created_at
    }

    QUESTIONS {
        int question_id PK
        int question_set_id FK
        text prompt
        text correct_answer
        int points
    }

    CHOICES {
        int choice_id PK
        int question_id FK
        text choice_text
        boolean is_correct
    }

    GAME_SESSIONS {
        int session_id PK
        varchar session_code UK
        int host_user_id FK
        int question_set_id FK
        varchar status
        datetime started_at
        datetime ended_at
        int time_limit_seconds
        int chaos_meter
        datetime created_at
    }

    PLAYERS {
        int player_id PK
        int session_id FK
        int user_id FK
        varchar nickname
        int score
        boolean completed
        datetime joined_at
    }

    GAME_ANSWERS {
        int answer_id PK
        int player_id FK
        int question_id FK
        int choice_id FK
        boolean is_correct
        int response_time_ms
        int stars_earned
        datetime answered_at
    }

## Design Change Notice 01

The updated database includes these changes:

1. Added the users table to store account information and user roles.
2. Added user_id as a foreign key in the players table.
3. Added a UNIQUE constraint on (session_id, user_id) to prevent one account from joining the same game session more than once.
4. Retained the existing question, choice, session, and answer relationships.

## Important Constraints

- school_id, email, username, and session_code must be unique.
- Each player must reference an existing user and game session.
- Each game answer must reference an existing player and question.
- choice_id in game_answers is nullable.
- The unique player constraint is UNIQUE(session_id, user_id).

## Source

Based on the seven Sequelize migration files in db/migrations.
