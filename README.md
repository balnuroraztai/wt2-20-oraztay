# Student Clubs and Attendance Calculator

## Project Information

- Student: Balnur Oraztay
- Student ID: ID252146
- University: Astana IT University
- Course: Web Technologies 2 (Back End)
- Assignment: Assignment 1 — Server-Side Fundamentals
- Variant: 20 — Student Clubs and Attendance

## Project Description

This project is a server-side attendance calculator developed
using Node.js without external runtime dependencies.

The application calculates student attendance percentage,
determines eligibility status, and calculates the number
of remaining allowed absences.

It also provides a REST API, input validation, calculation
history, error handling, and request logging.

## Features

- Attendance calculation
- Server-side and client-side input validation
- Eligibility classification
- JSON file storage
- Calculation history
- REST API
- HTTP error handling
- Request logging
- Automated unit tests
- Responsive user interface

## Calculation Logic

Attendance percentage is calculated as:

Attendance = (Attended Sessions + Excused Absences)
             / Total Sessions * 100

Eligibility categories:

- Eligible: 75% or higher
- At risk: from 70% to below 75%
- Not eligible: below 70%

In this implementation, excused absences count toward
effective attendance. Remaining allowed misses represent
additional future sessions that can be missed without
reducing attendance below 70%.

## Technologies

- Node.js
- JavaScript
- HTML
- CSS
- JSON
- Git and GitHub
- Postman

## Installation and Running

Install the project:

```bash
npm install
```

Start the server:

```bash
npm start
```

Open the application:

http://localhost:3000

Development mode:

```bash
npm run dev
```

Run unit tests:

```bash
npm test
```

The default server port is 3000.
It can be changed using the PORT environment variable.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Main calculation form |
| GET | /style.css | CSS stylesheet |
| POST | /calculate | Calculate attendance |
| GET | /api/calculate | Calculate attendance in JSON format |
| GET | /api/history | Retrieve calculation history |
| DELETE | /api/history | Clear calculation history |
| GET | /history | Display recent calculations |
| GET | /about | Display project and student information |

## HTTP Status Codes

| Status | Description |
|--------|-------------|
| 200 | Successful request |
| 204 | History successfully deleted |
| 400 | Validation error |
| 404 | Resource not found |
| 405 | Method not allowed |
| 413 | Request body exceeds 10 KB |
| 500 | Internal server error |

## API Example

GET /api/calculate?totalSessions=20&attendedSessions=14&excusedAbsences=2

Expected calculation result:

```json
{
  "attendancePercentage": 80,
  "category": "eligible",
  "remainingMisses": 2
}
```

## Data Storage

Successful calculations are stored in data/history.json.
Each calculation contains a unique ID, input values,
calculation results, and a creation timestamp.

Asynchronous file operations and a write queue are used
to manage calculation history.

## Testing

The project uses the built-in Node.js test runner.

API endpoints were manually tested using Postman and curl,
including successful requests, validation errors,
history deletion, and HTTP error handling.

## Screenshots

### Main Calculation Form

![Main Form](screenshots/form.png)

### Calculation Result

![Calculation Result](screenshots/result.png)

### Validation Error

![Validation Error](screenshots/validation.png)

### Postman API Test

![Postman API](screenshots/postman.png)

## Conclusion

This project demonstrates the fundamental principles of
server-side development using Node.js, including HTTP
routing, input validation, data processing, asynchronous
file storage, error handling, and API development.