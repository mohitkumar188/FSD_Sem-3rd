const fs = require('fs');


fs.writeFileSync('sample.txt', 'Hello, this is experiment 2 in FSD workshop', 'utf8');
console.log('create file run successfully');

const data=fs.readFileSync('example.txt', 'utf8');
console.log('file content is:', data);

// fs.unlinkSync('error.txt');
// console.log('error.txt file has been deleted');


// if (fs.existsSync('.txt')) {
//     console.log('files exists');
// }
// else {
//     console.log('file not found, need to create this file');
// }