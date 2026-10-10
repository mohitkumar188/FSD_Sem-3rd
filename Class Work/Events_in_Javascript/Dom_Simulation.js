// Dom Simulation
const { EventEmitter } = require("events");
class Button extends EventEmitter {}

const button = new Button();


button.on("click", () => {
  console.log("Button clicked!");
});


button.on("mouseover", () => {
  console.log("Button hovered!");
});


button.emit("click");      // Output: Button clicked!
button.emit("mouseover");  // Output: Button hovered!


