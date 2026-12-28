# Experiment 10: Version Control and GitHub Submission

- **Course Outcome:** CO5
- **Knowledge Level:** K6
- **Curriculum Exp. No.:** 10

## Aim

Organize and push the MongoDB and Express REST API project to GitHub with a proper `README.md`, `.gitignore`, `.env.example`, and clean modular folder structure without exposing secrets or `node_modules/`.

## Features

- Modular Express + Mongoose structure (`models/`, `routes/`, `server.js`)
- Full CRUD API for student records
- Environment configuration via `dotenv` (`.env` excluded via `.gitignore`)
- Health check endpoint (`GET /health`)

## Technology Stack

- Node.js, Express.js, MongoDB, Mongoose, `dotenv`, Git & GitHub

## Folder Structure

```text
Experiment-10-Git-GitHub/
|-- .env.example
|-- .gitignore
|-- package.json
|-- server.js
|-- models/
|   `-- Student.js
|-- routes/
|   `-- students.js
`-- README.md
```

## Prerequisites & Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and configure `MONGODB_URI`:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
   ```
3. Run the server:
   ```bash
   npm start
   ```

## API Endpoints

| Method | Endpoint | Description |
| ------ | -------- | ----------- |
| `GET` | `/health` | Health check (`{ "status": "ok" }`) |
| `POST` | `/students` | Create a new student record |
| `GET` | `/students` | Retrieve all student records |
| `PUT` | `/students/:id` | Update a student record by `_id` |
| `DELETE` | `/students/:id` | Delete a student record by `_id` |

## Git Verification

- Repository: [nadz08/FSD-Workshop-I-Experiments](https://github.com/nadz08/FSD-Workshop-I-Experiments)
- Verified with `git log --oneline` and `git ls-files` that commit history progresses experiment-by-experiment and that `.env` and `node_modules/` are never tracked.

## Output Screenshot

[`../output/Experiment-10.png`](../output/Experiment-10.png)

## Result

Successfully structured the Express + MongoDB REST API project with modular files, `.env.example`, `.gitignore`, and complete documentation, and verified clean Git tracking and GitHub submission without exposing credentials or dependencies.
