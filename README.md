# Student Management System (React)

A Student Management System built with React + Vite. Includes authentication, CRUD operations, routing, API integration (Fetch + Axios), search/filter/sort, and React performance optimization (React.memo, useMemo, useCallback).

## Setup

```bash
npm install
```

## Run the API (JSON Server)

```bash
npm run server
```

This starts a fake REST API at `http://localhost:3000` using `db.json`.

## Run the app

In a second terminal:

```bash
npm run dev
```

## Login

```
Email: admin@school.com
Password: admin123
```

## Notes

- Reading the student list uses the Fetch API (`src/services/studentService.js`).
- Creating, updating, and deleting students uses Axios (`src/services/api.js`).
- Logged-in user and favorite students are stored in Local Storage.
- Dashboard, Students, and Profile pages are protected routes.
