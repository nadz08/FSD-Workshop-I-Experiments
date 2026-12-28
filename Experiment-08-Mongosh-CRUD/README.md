# Experiment 8: MongoDB CRUD Operations Using mongosh

- **Course Outcome:** CO4
- **Knowledge Level:** K3
- **Curriculum Exp. No.:** 8

## Aim

Perform insert, find, update, and delete (CRUD) operations on `studentDB.students` using `mongosh`: insert five student records, find students older than 20 (`$gt`), update a student's age using `$set`, and delete one student.

## Objectives

- Insert multiple documents using `insertMany()`.
- Retrieve records using comparison operators (`$gt`).
- Update a document field using `updateOne()` with `$set`.
- Delete a selected document using `deleteOne()`.

## Files

- `crud.js` — `mongosh` script executing all CRUD operations and verifying each step.

## Steps to Run

1. Ensure MongoDB is running locally on `mongodb://127.0.0.1:27017` (or pass your Atlas URI).
2. Execute:
   ```bash
   cd Experiment-08-Mongosh-CRUD
   mongosh --quiet --file crud.js
   ```

## Output Screenshot

[`../output/Experiment-08.png`](../output/Experiment-08.png)

## Result

Successfully inserted 5 student records using `insertMany()`, filtered students with `age > 20` using `$gt` (returning Diya, Kabir, and Rohan), updated `CSE102` (Diya) to `age: 22` using `$set`, deleted `CSE104` (Meera), and verified 4 documents remain in `studentDB.students`.
