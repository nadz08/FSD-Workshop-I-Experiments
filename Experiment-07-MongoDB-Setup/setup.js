// Experiment 7: MongoDB Database and Collection Setup
// Run using: mongosh --file setup.js

use('studentDB');

// Create the students collection if it does not already exist
if (!db.getCollectionNames().includes('students')) {
  printjson(db.createCollection('students'));
} else {
  print('Collection "students" already exists.');
}

// Reset sample doc so reruns stay clean and predictable
db.students.deleteMany({ rollNo: 'CSE001' });

// Insert one sample student document so studentDB is persisted and visible
printjson(
  db.students.insertOne({
    rollNo: 'CSE001',
    name: 'Aarav Sharma',
    age: 20,
    branch: 'CSE',
  })
);

print('\n--- Databases ---');
printjson(db.adminCommand({ listDatabases: 1 }).databases.map((d) => d.name));

print('\n--- Collections in studentDB ---');
printjson(db.getCollectionNames());

print('\n--- Documents in studentDB.students ---');
printjson(db.students.find().toArray());
