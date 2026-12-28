# Experiment 9: Developing a REST API Using Express and MongoDB

- **Course Outcome:** CO5
- **Knowledge Level:** K6
- **Curriculum Exp. No.:** 9

## Aim

Create a REST API using Express.js and MongoDB (via Mongoose) supporting `POST /students`, `GET /students`, `PUT /students/:id`, and `DELETE /students/:id`, configured with environment variables using `dotenv`.

## Objectives

- Connect an Express application to MongoDB using Mongoose.
- Define a validated `Student` schema (`rollNo`, `name`, `age`, `branch`).
- Build REST endpoints for CRUD operations with appropriate HTTP status codes (`200`, `201`, `400`, `404`).
- Keep configuration in `.env` (excluded from Git) and document variable names in `.env.example`.

## Files

- `server.js` — Express + Mongoose REST API server.
- `.env.example` — Environment variable template (`PORT`, `MONGODB_URI`).
- `package.json` — ES module configuration and dependencies (`express`, `mongoose`, `dotenv`).

## Steps to Run

1. Install dependencies:
   ```bash
   cd Experiment-09-REST-API
   npm install
   ```
2. Copy `.env.example` to `.env` and set `MONGODB_URI` to your local MongoDB or MongoDB Atlas connection string:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://127.0.0.1:27017/studentDB
   ```
3. Start the server:
   ```bash
   node server.js
   ```
4. Test the endpoints using Postman or `curl`:
   - `POST /students` — `{ "rollNo": "CSE201", "name": "Anaya", "age": 20, "branch": "CSE" }`
   - `GET /students`
   - `PUT /students/:id` — `{ "age": 21 }`
   - `DELETE /students/:id`

## Output Screenshot

[`../output/Experiment-09.png`](../output/Experiment-09.png)

## Result

Successfully built and verified a MongoDB-backed REST API using Express, Mongoose, and `dotenv`, confirming persistence and full CRUD (`POST`, `GET`, `PUT`, `DELETE`) with validation and error handling.
