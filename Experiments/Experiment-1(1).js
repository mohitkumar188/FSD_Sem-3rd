const EventEmitter = require('events');

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();

myEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}! Welcome to the FSD Workshop.`);
});

myEmitter.on('exit', () => {
  console.log('Goodbye! Exiting now.');
});

console.log('Triggering greet event...');
myEmitter.emit('greet', 'Student');

console.log('Triggering exit event...');
myEmitter.emit('exit');