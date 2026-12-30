// 1. Switch to or create the database 'studentDB'
db = db.getSiblingDB('studentDB');

// 2. Explicitly create the collection 'students'
try {
  db.createCollection('students');
} catch (error) {
  if (error.codeName !== 'NamespaceExists') throw error;
  print('Collection students already exists.');
}

// 3. Insert a sample document into 'students'
db.students.insertOne({
  rollNo: 101,
  name: 'Amit Sharma',
  branch: 'CSE',
  semester: 3
});

// 4. Display all collections in studentDB
printjson(db.getCollectionNames());

// 5. Fetch and verify the inserted document
printjson(db.students.find().toArray());