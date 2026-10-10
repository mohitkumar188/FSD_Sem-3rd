// Get elements from the HTML
const statusText = document.getElementById("statusText");
const logList = document.getElementById("logList");

const btnLogin = document.getElementById("btnLogin");
const btnAssign = document.getElementById("btnAssign");
const btnLogout = document.getElementById("btnLogout");
const btnExit = document.getElementById("btnExit");

// Helper function to update the message and add to the list
function updateActivity(message) {
  // 1. Update the status box text
  statusText.textContent = message;

  // 2. Add an item to the history list
  const listItem = document.createElement("li");
  const time = new Date().toLocaleTimeString();
  listItem.textContent = `[${time}] ${message}`;
  
  // Put new item at the top of the list
  logList.prepend(listItem);
}

// Event 1: Login
btnLogin.addEventListener("click", function () {
  updateActivity("student logged succesfully");
});

// Event 2: Assign
btnAssign.addEventListener("click", function () {
  updateActivity("assignment submitted");
});

// Event 3: LogOut
btnLogout.addEventListener("click", function () {
  updateActivity("student logged");
});

// Event 4: Exit
btnExit.addEventListener("click", function () {
  updateActivity("Exiting application");
});