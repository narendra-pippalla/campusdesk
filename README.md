# CampusDesk — Student Management System

A clean, responsive student management dashboard built with Node.js and Express.js.

## Features
- Dashboard with total students, courses and academic-year statistics
- Add, view, search, edit and delete student records
- Responsive layout for mobile and desktop
- REST API with validation and duplicate roll-number checking

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- API: REST (GET, POST, PUT, DELETE)

## Run locally
1. Install Node.js.
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm start`.
5. Visit `http://localhost:3000`.

## API Routes
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Add student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

## Demo note
This is a lightweight academic demo. Records are stored in server memory and reset when the server restarts. A database such as MongoDB can be added as a future improvement.
