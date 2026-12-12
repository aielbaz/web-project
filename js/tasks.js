let taskInput = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");
let taskError = document.getElementById("taskError");
let counter = document.getElementById("counter");
let progressBar = document.getElementById("progressBar");

function updateCounter() {
  let items = taskList.querySelectorAll("li");
  let done = 0;
  for (let i = 0; i < items.length; i++) {
    if (items[i].classList.contains("list-group-item-success")) {
      done++;
    }
  }
  counter.textContent = done + " of " + items.length + " tasks done";
  let percent = items.length === 0 ? 0 : Math.round(done / items.length * 100);
  progressBar.style.width = percent + "%";
}

function toggleDone(event) {
  event.currentTarget.classList.toggle("list-group-item-success");
  event.currentTarget.classList.toggle("text-decoration-line-through");
  updateCounter();
}

function createTask(text) {
  let li = document.createElement("li");
  li.className = "list-group-item list-group-item-action";
  li.setAttribute("role", "button");
  li.textContent = text;
  li.addEventListener("click", toggleDone);
  taskList.appendChild(li);
}

function addTask() {
  let text = taskInput.value.trim();
  if (text === "") {
    taskError.textContent = "Please type a task first.";
    return;
  }
  taskError.textContent = "";
  createTask(text);
  taskInput.value = "";
  taskInput.focus();
  updateCounter();
}

function removeDone() {
  let items = taskList.querySelectorAll("li.list-group-item-success");
  for (let i = 0; i < items.length; i++) {
    taskList.removeChild(items[i]);
  }
  updateCounter();
}

document.getElementById("addBtn").addEventListener("click", addTask);
document.getElementById("removeDoneBtn").addEventListener("click", removeDone);
taskInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

createTask("Review HTML elements");
createTask("Practice Flexbox");
updateCounter();
