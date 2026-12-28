const EventEmitter = require('events');

// 1. Custom EventEmitter for "greet" and "exit" events
const customEmitter = new EventEmitter();

// Register listener for "greet" event
customEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}!`);
});

// Register listener for "exit" event
customEmitter.on('exit', (code) => {
  console.log(`Exit event received with code ${code}.`);
});

// Emit custom events
customEmitter.emit('greet', 'Student');
customEmitter.emit('exit', 0);

// 2. DOM-like event handling using EventEmitter
const button = new EventEmitter();

button.on('click', () => {
  console.log('Listener 1: button clicked');
});

button.on('click', () => {
  console.log('Listener 2: update interface');
});

button.emit('click');

// 3. Visualizing the Node.js Event Loop
console.log('1. Synchronous start');

process.nextTick(() => {
  console.log('2. process.nextTick callback');
});

setTimeout(() => {
  console.log('3. setTimeout callback');
}, 0);

setImmediate(() => {
  console.log('4. setImmediate callback');
});

console.log('5. Synchronous end');
