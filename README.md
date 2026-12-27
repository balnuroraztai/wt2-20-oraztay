# Assignment 3 — PostgreSQL and REST API

## Project Information

- Project: Student Clubs and Attendance
- Variant: 20
- Branch: a3

## Technologies

- Node.js
- Express.js
- EJS
- PostgreSQL
- pg (node-postgres)
- dotenv
- Git

## Database Structure

The application uses PostgreSQL instead of JSON storage.

The database contains three related tables:

- students — stores student information.
- clubs — stores student club information.
- memberships — connects students and clubs.

Database features:

- UUID primary keys
- Foreign keys
- UNIQUE constraints
- NOT NULL constraints
- CHECK constraints
- Database indexes
- Many-to-many relationship

## Installation and Setup

Install dependencies:

```bash
npm install
```

Create the PostgreSQL database:

```bash
createdb student_clubs
```

Create an environment configuration file:

```bash
cp .env.example .env
```

Configure DATABASE_URL in the .env file using your PostgreSQL credentials.

Initialize the database schema and seed data:

```bash
npm run db:setup
```

Start the application:

```bash
npm start
```

Open http://localhost:3000 in a browser.
## Entity Relationship Diagram (ERD)

```mermaid
erDiagram
    STUDENTS ||--o{ MEMBERSHIPS : joins
    CLUBS ||--o{ MEMBERSHIPS : contains

    STUDENTS {
        UUID id PK
        TEXT full_name
        TEXT student_number UK
        TEXT email UK
        TIMESTAMPTZ created_at
    }

    CLUBS {
        UUID id PK
        TEXT name UK
        TEXT category
        TEXT description
        TEXT meeting_day
        TEXT room
        INTEGER max_members
        INTEGER current_members
        TIMESTAMPTZ created_at
        TIMESTAMPTZ updated_at
    }

    MEMBERSHIPS {
        UUID id PK
        UUID student_id FK
        UUID club_id FK
        TEXT role
        TIMESTAMPTZ joined_at
        TIMESTAMPTZ created_at
    }
```

### Database Relationships

- One student can have multiple memberships.
- One club can have multiple memberships.
- Students and clubs have a many-to-many relationship through the memberships table.
- The UNIQUE constraint on (student_id, club_id) prevents duplicate memberships.

### ON DELETE Choices

Both foreign keys in the memberships table use ON DELETE RESTRICT.

- A student cannot be deleted while associated memberships exist.
- A club cannot be deleted while associated memberships exist.
- This prevents accidental data loss and maintains referential integrity.
- Existing memberships must be removed before deleting the associated student or club.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/clubs | Get all clubs |
| GET | /api/clubs/:id | Get a club by ID |
| POST | /api/clubs | Create a club |
| PUT | /api/clubs/:id | Update a club |
| DELETE | /api/clubs/:id | Delete a club |
| POST | /api/clubs/:id/join | Join a club |

## HTTP Status Codes

- 200 OK — successful request.
- 201 Created — resource created.
- 204 No Content — resource deleted.
- 400 Bad Request — invalid input.
- 404 Not Found — resource does not exist.
- 409 Conflict — duplicate record or resource conflict.

## Database Transactions

The membership operation uses a PostgreSQL transaction.

- BEGIN starts the transaction.
- SELECT FOR UPDATE locks the club row.
- INSERT creates a membership.
- UPDATE increases the current member count.
- COMMIT saves the changes.
- ROLLBACK cancels the transaction when an error occurs.

The transaction helps maintain data consistency and prevent concurrent requests from exceeding club capacity.

## Security and Validation

- Parameterized SQL queries
- UUID validation
- Input validation
- Duplicate record prevention
- Foreign key constraints
- Centralized error handling
- Environment variables for database credentials

## Testing

Run automated tests:

```bash
npm test
```

Results:

- Total tests: 6
- Passed: 6
- Failed: 0

Manual API testing was performed using curl and PostgreSQL queries.

The successful membership request returned 201 Created and increased the club member count from 1 to 2.

A duplicate membership request returned 409 Conflict, and the member count remained unchanged.

## Conclusion

Assignment 3 extends the previous application by integrating PostgreSQL, relational database constraints, REST API operations, and database transactions.

## Assignment 3 Screenshots

### PostgreSQL Constraints

#### CHECK Constraint
![CHECK Constraint](screenshots/postgresql_check_constraint.png)

#### NOT NULL Constraint
![NOT NULL Constraint](screenshots/postgresql_not_null_constraint.png)

#### UNIQUE Constraint
![UNIQUE Constraint](screenshots/postgresql_unique_constraint.png)

#### Foreign Key Constraint
![Foreign Key Constraint](screenshots/postgresql_foreign_key_constraint.png)

### REST API Testing

#### GET All Clubs
![GET All](screenshots/api-get-all.png)

#### GET Club by ID
![GET by ID](screenshots/api-get-by-id.png)

#### POST Create Club
![POST Create](screenshots/api-post-create.png)

#### PUT Update Club
![PUT Update](screenshots/api-put.png)

#### DELETE Club
![DELETE Club](screenshots/api-delete.png)

### Error Handling and Validation

#### 400 Bad Request
![400 Error](screenshots/api-400.png)

#### 404 Not Found
![404 Error](screenshots/api-404.png)

#### 409 Conflict
![409 Error](screenshots/api-409.png)

#### Duplicate Club Validation
![Duplicate Validation](screenshots/duplicate_club_validation.png)

### Database Transactions

#### Successful Membership Transaction
![Transaction Success](screenshots/transaction_success.png)

#### Transaction Rollback
![Transaction Rollback](screenshots/transaction_rollback.png)

### Automated Unit Tests

![Unit Tests](screenshots/unit_tests.png)