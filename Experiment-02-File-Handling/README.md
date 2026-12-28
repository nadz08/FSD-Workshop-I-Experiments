# Experiment 2: File CRUD Operations Using the Node.js fs Module

- **Course Outcome:** CO2
- **Knowledge Level:** K3
- **Curriculum Exp. No.:** 2

## Aim

Perform create, read, update and delete (CRUD) operations on files using the Node.js `fs` module (`fs/promises`).

## Objectives

- Use asynchronous file-system methods (`writeFile`, `readFile`, `appendFile`, `unlink`).
- Create, read, append/update, and delete a text file (`notes.txt`).
- Handle file-system errors using `try`/`catch` with `async`/`await` and promises.

## Files

- `file-crud.js` — Demonstrates asynchronous Create, Read, Update, Read, Delete, and existence verification on `notes.txt`.
- `package.json` — Node.js project configuration (`npm start` runs `node file-crud.js`).

## Steps to Run

```bash
cd Experiment-02-File-Handling
node file-crud.js
```

*(Or run `npm start`.)*

> **Note:** `notes.txt` is created and deleted within the same run. To inspect it manually, temporarily comment out the `await fs.unlink(filePath);` line.

## Actual Output

```text
File created.
Original content:
FSD Workshop-I

Updated content:
FSD Workshop-I
Learning Node.js file system module.

File deleted.

Verification: notes.txt is no longer present after the program completes.
```

Output screenshot: [`../output/Experiment-02.png`](../output/Experiment-02.png)

## Result

Successfully performed asynchronous file CRUD operations (create, read, append/update, and delete) using `fs/promises` with `try`/`catch` error handling and verified that `notes.txt` is removed at the end of execution.
