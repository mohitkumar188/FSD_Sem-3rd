console.log('1. Script start (Synchronous)');

setTimeout(() => {
  console.log('5. setTimeout callback (Macrotask - Timers phase)');
}, 0);

setImmediate(() => {
  console.log('6. setImmediate callback (Macrotask - Check phase)');
});

process.nextTick(() => {
  console.log('3. process.nextTick callback (Microtask - executes immediately after current operation)');
});

Promise.resolve().then(() => {
  console.log('4. Promise callback (Microtask - executes after nextTick queue)');
});

console.log('2. Script end (Synchronous)');