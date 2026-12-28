// Experiment 8: MongoDB CRUD Operations Using mongosh
// Run using: mongosh --file crud.js

use('studentDB');

// Clear previous sample records for a clean rerun
db.students.deleteMany({});

// 1. CREATE: Insert five student documents
print('--- 1. insertMany (5 students) ---');
const insertResult = db.students.insertMany([
  { rollNo: 'CSE101', name: 'Aarav', age: 20, branch: 'CSE' },
  { rollNo: 'CSE102', name: 'Diya', age: 21, branch: 'CSE' },
  { rollNo: 'CSE103', name: 'Kabir', age: 22, branch: 'IT' },
  { rollNo: 'CSE104', name: 'Meera', age: 19, branch: 'ELCE' },
  { rollNo: 'CSE105', name: 'Rohan', age: 23, branch: 'IT' },
]);
print(`Inserted count: ${Object.keys(insertResult.insertedIds).length}`);

// 2. READ: Find students older than 20 ($gt operator)
print('\n--- 2. find({ age: { $gt: 20 } }) ---');
printjson(db.students.find({ age: { $gt: 20 } }, { _id: 0 }).toArray());

// 3. UPDATE: Update Diya's age (CSE102) using $set
print('\n--- 3. updateOne (CSE102 age -> 22) ---');
printjson(
  db.students.updateOne(
    { rollNo: 'CSE102' },
    { $set: { age: 22 } }
  )
);
print('Updated document:');
printjson(db.students.findOne({ rollNo: 'CSE102' }, { _id: 0 }));

// 4. DELETE: Delete one student (CSE104)
print('\n--- 4. deleteOne (CSE104) ---');
printjson(db.students.deleteOne({ rollNo: 'CSE104' }));

// 5. VERIFY: Remaining records
print('\n--- 5. Remaining documents ---');
const remaining = db.students.find({}, { _id: 0 }).toArray();
printjson(remaining);
print(`Final collection count: ${remaining.length}`);
