# Experiment 7: MongoDB Database and Collection Setup

- **Course Outcome:** CO4
- **Knowledge Level:** K3
- **Curriculum Exp. No.:** 7

## Aim

Access MongoDB locally (or via MongoDB Atlas) and create a database named `studentDB` with a collection named `students`, inserting and inspecting a sample student document.

## Objectives

- Explain database, collection, and document in MongoDB.
- Connect to MongoDB using `mongosh`.
- Create and inspect the `studentDB` database and `students` collection.

## Files

- `setup.js` — `mongosh` script that switches to `studentDB`, creates the `students` collection, inserts a sample student document, and lists databases, collections, and documents.

## Steps to Run

1. Ensure the local MongoDB service (`mongod`) is running on `mongodb://127.0.0.1:27017` (or connect to MongoDB Atlas using your connection string).
2. Run interactively in `mongosh`:
   ```js
   use studentDB
   db.createCollection("students")
   db.students.insertOne({
     rollNo: "CSE001",
     name: "Aarav Sharma",
     age: 20,
     branch: "CSE"
   })
   db.students.find()
   ```
   Or execute the script directly:
   ```bash
   mongosh --file setup.js
   ```

> **Note:** MongoDB creates and displays a database in `show dbs` only after at least one document is inserted into it.

## Output Screenshot

[`../output/Experiment-07.png`](../output/Experiment-07.png)

## Result

Successfully connected to local MongoDB using `mongosh`, created the `studentDB` database and `students` collection, inserted a sample document (`CSE001`), and verified it with `find()`, `listDatabases`, and `getCollectionNames()`.
