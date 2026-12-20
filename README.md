# Student Clubs and Attendance

## Project Information

- Student: Balnur Oraztay
- Student ID: ID252146
- University: Astana IT University
- Course: Web Technologies 2 (Back End)
- Assignment: Assignment 2 — Express and MVC
- Variant: 20 — Student Clubs and Attendance

## Project Description

This project is a web application for managing student clubs
and calculating student attendance.

It extends Assignment 1 using Express 5, EJS, MVC architecture,
CRUD operations, custom middleware, and JSON file storage.
The original attendance calculation logic is preserved.

## Features

- Create, read, update, and delete student clubs
- Search, filter, and sort clubs
- Server-side input validation
- Unique club name validation
- JSON file storage
- REST API
- Custom middleware
- HTTP error handling
- Request logging
- XSS protection using EJS escaping
- Attendance calculator
- Automated unit tests
- Responsive user interface

## Technologies

- Node.js
- Express 5
- EJS
- JavaScript
- HTML and CSS
- JSON
- Git and GitHub

## Installation and Running

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

Open the application:

http://localhost:3000

Run tests:

```bash
npm test
```

## Project Architecture

The application follows MVC architecture with additional
service and repository layers.

| Layer | Responsibility |
|-------|----------------|
| Routes | HTTP routing |
| Controllers | Request and response handling |
| Services | Business logic |
| Repositories | Data storage |
| Views | EJS page rendering |
| Middleware | Validation, logging, and error handling |

## Main Resource

The main resource is a student club.

Each club contains:

- id (UUID)
- name
- category
- description
- meetingDay
- room
- maxMembers
- createdAt
- updatedAt

The application includes eight initial student clubs.

## Web Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Home page |
| GET | /clubs | List all clubs |
| GET | /clubs/new | Create club form |
| POST | /clubs | Create a club |
| GET | /clubs/:id | Club details |
| GET | /clubs/:id/edit | Edit club form |
| POST | /clubs/:id | Update a club |
| POST | /clubs/:id/delete | Delete a club |
| GET | /calculator | Attendance calculator |
| GET | /about | Project information |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/clubs | Retrieve all clubs |
| GET | /api/clubs/:id | Retrieve a specific club |
| GET | /api/calculate | Calculate attendance |

## Search, Filter, and Sort

The application supports the following query parameters:

- q — search by club name
- category — filter by category
- sort — sort by name or maxMembers
- order — ascending or descending order

Example:

```text
/api/clubs?category=Sports&sort=name&order=asc
```

## Custom Middleware

- logger — logs HTTP requests
- validate — validates user input
- load-item — loads a club by ID
- not-found — handles unknown routes
- error-handler — handles application errors

## Business Rule

Club names must be unique.

Creating or updating a club with an existing name
returns HTTP 409 Conflict.

## HTTP Status Codes

| Status | Description |
|--------|-------------|
| 200 | Successful request |
| 303 | Successful form submission redirect |
| 400 | Validation error |
| 404 | Resource not found |
| 409 | Duplicate club name |
| 500 | Internal server error |

## Attendance Calculator

The original calculation logic from Assignment 1
is preserved in lib/calculator.js.

Formula:

Attendance = (Attended Sessions + Excused Absences)
             / Total Sessions * 100

Eligibility categories:

- Eligible: 75% or higher
- At risk: from 70% to below 75%
- Not eligible: below 70%

API example:

```text
/api/calculate?totalSessions=20&attendedSessions=14&excusedAbsences=2
```

Expected result:

```json
{
  "attendancePercentage": 80,
  "category": "eligible",
  "remainingMisses": 2
}
```

## Data Storage

Student club data is stored in a JSON file.
The repository layer manages data access, while
the service layer handles business logic.

## Security

User input is validated on the server.
EJS escaped expressions are used to prevent
the execution of user-provided HTML and scripts.

## Testing

The original calculator unit tests from Assignment 1
are preserved.

Manual testing checklist:

- CRUD operations
- Search, filter, and sorting
- Input validation
- Duplicate club names
- 404 error handling
- XSS protection
- Attendance calculator
- JSON API endpoints

Run automated tests:

```bash
npm test
```

## Screenshots

### Club List and Filtering

![Club List](screenshots/a2-list-filters.png)

### Validation Error

![Validation Error](screenshots/a2-validation.png)

### Club Details

![Club Details](screenshots/a2-details.png)

### 404 Error

![404 Error](screenshots/a2-404.png)

### XSS Protection

![XSS Protection](screenshots/a2-xss.png)

## Conclusion

This project demonstrates server-side development
using Express, EJS, MVC architecture, CRUD operations,
JSON storage, REST API, and custom middleware.