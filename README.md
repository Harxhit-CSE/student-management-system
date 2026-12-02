# Student Management System

A React + Vite mini project demonstrating registration, login, page routing, contact form and student-record CRUD.

## Requirements
- Node.js 18+ (recommended)
- npm

## Run locally
1. Extract the ZIP.
2. Open a terminal inside `student-management-system`.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (normally `http://localhost:5173`).

## Build
Run `npm run build`. The production output is generated in `dist/`.

## Routes
- `/` Home
- `/register` Registration
- `/login` Login
- `/dashboard` Protected student dashboard
- `/contact` Contact
- `/about` About

## Demo workflow
1. Register with a name, email, roll number, course and password (minimum 6 characters).
2. Login using the same email and password.
3. Add, search and delete student records in the dashboard.
4. Use Logout to end the demo session.

## Storage
The demo stores users, current session, student records and contact messages in browser LocalStorage. Data is local to the browser and is not shared with other users/devices. For production, replace this with a backend API, database, HTTPS, server-side validation, password hashing and secure session management. Never store real user passwords in LocalStorage.
