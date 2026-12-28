# Experiment 4: Building a Basic GraphQL API

- **Course Outcome:** CO3
- **Knowledge Level:** K3
- **Curriculum Exp. No.:** 4

## Aim

Set up a basic GraphQL API using GraphQL with Express integration (`express-graphql`) and execute GraphQL queries to retrieve student records.

## Objectives

- Understand GraphQL schema, types, queries, and resolvers.
- Create a `/graphql` endpoint with GraphiQL enabled using Express.
- Execute GraphQL queries and interpret JSON responses containing only requested fields.

## Files

- `server.js` — Express + GraphQL API server listening on port `4000` at `/graphql`.
- `package.json` — ES module configuration (`"type": "module"`) and dependencies (`express@4`, `graphql`, `express-graphql`).

## Steps to Run

1. Install dependencies:
   ```bash
   cd Experiment-04-GraphQL-API
   npm install
   ```
   *(If npm reports a peer-dependency conflict between `express-graphql` and `graphql@16`, use `npm install --legacy-peer-deps`.)*
2. Start the server:
   ```bash
   node server.js
   ```
3. Open `http://localhost:4000/graphql` in a browser (GraphiQL) and run:
   ```graphql
   query {
     students { id name age branch }
   }
   ```
   and:
   ```graphql
   query {
     student(id: "1") { name branch }
   }
   ```

## Actual Output

All students query:
```json
{
  "data": {
    "students": [
      { "id": "1", "name": "Aarav", "age": 20, "branch": "CSE" },
      { "id": "2", "name": "Diya", "age": 21, "branch": "IT" }
    ]
  }
}
```

Single student query (`student(id: "1") { name branch }`):
```json
{
  "data": {
    "student": { "name": "Aarav", "branch": "CSE" }
  }
}
```

Output screenshot: [`../output/Experiment-04.png`](../output/Experiment-04.png)

## Result

Successfully built and verified a GraphQL API integrated with Express, returning exact requested fields for both list (`students`) and filtered (`student(id)`) queries.
