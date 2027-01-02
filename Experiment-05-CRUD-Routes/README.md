# Experiment 5: Implementing GET, POST, PUT and DELETE Routes in Node.js

- **Course Outcome:** CO3
- **Knowledge Level:** K3
- **Curriculum Exp. No.:** 5

## Aim

Create routes that handle `GET`, `POST`, `PUT`, and `DELETE` requests in Node.js using the built-in `http` module with in-memory CRUD storage.

## Objectives

- Identify common HTTP methods (`GET`, `POST`, `PUT`, `DELETE`) and their purposes.
- Read, parse, and validate JSON request bodies.
- Implement in-memory CRUD routing with proper status codes (`200`, `201`, `400`, `404`).

## Files

- `server.js` — Node.js HTTP server implementing CRUD routes on `/students` (port `3000`).
- `package.json` — Node.js project configuration (`npm start` runs `node server.js`).

## Endpoints

| Method | Route | Description | Status Codes |
| ------ | ----- | ----------- | ------------ |
| `GET` | `/students` | Return all student records | `200` |
| `GET` | `/students/:id` | Return a single student by numeric `id` | `200`, `404` |
| `POST` | `/students` | Create a new student (`{ name, age }`) | `201`, `400` |
| `PUT` | `/students/:id` | Update a student by numeric `id` | `200`, `400`, `404` |
| `DELETE` | `/students/:id` | Delete a student by numeric `id` | `200`, `404` |

## Steps to Run

```bash
cd Experiment-05-CRUD-Routes
node server.js
```

Use Postman or `curl` to send requests to `http://localhost:3000/students`. For `POST` and `PUT`, set `Content-Type: application/json`.

> **Note:** Records are stored in memory and reset when the server restarts.

## Result

Successfully implemented and verified `GET`, `POST`, `PUT`, and `DELETE` routes using Node.js's built-in `http` module, including JSON parsing, validation (`400`), and missing resource/route handling (`404`).
