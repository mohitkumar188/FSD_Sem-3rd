const EventEmitter = require('events');

class DOMSimulator extends EventEmitter {
  constructor() {
    super();
  }
  
  // Simulate addEventListener
  addEventListener(eventName, listener) {
    this.on(eventName, listener);
  }

  // Simulate dispatchEvent
  dispatchEvent(eventName, data) {
    this.emit(eventName, data);
  }
}

const button = new DOMSimulator();

button.addEventListener('click', (eventData) => {
  console.log(`Button clicked! Data: ${JSON.stringify(eventData)}`);
});

button.addEventListener('hover', () => {
  console.log('Button is being hovered over.');
});

console.log('Simulating user interactions...');
button.dispatchEvent('hover');
button.dispatchEvent('click', { x: 150, y: 300 });