const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'data.txt');

// 1. Create (Write)
console.log('1. Creating file...');
fs.writeFileSync(filePath, 'Hello, this is the initial content!\n');
console.log('File created successfully.');

// 2. Read
console.log('\n2. Reading file...');
let content = fs.readFileSync(filePath, 'utf8');
console.log('File Content:', content);

// 3. Update (Append)
console.log('\n3. Updating file...');
fs.appendFileSync(filePath, 'This is appended content.\n');
content = fs.readFileSync(filePath, 'utf8');
console.log('Updated File Content:\n', content);

// 4. Delete
console.log('\n4. Deleting file...');
fs.unlinkSync(filePath);
console.log('File deleted successfully.');

// Verify deletion
if (!fs.existsSync(filePath)) {
  console.log('Verification: File no longer exists.');
}

