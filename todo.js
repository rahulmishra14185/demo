let tasks = [];
let taskInput = document.getElementById("taskInput");
let listDiv = document.getElementById("list");

function addTask() {
  let task = taskInput.value.trim();

  if (task === "") {
    alert("⚠️ Please enter a task!");
    return;
  }

  // Handle special commands
  if (task.toLowerCase() === "list") {
    showList();
    taskInput.value = "";/// this line is use to clear the last task from tasks;
    return;
  }

  if (task.toLowerCase() === "quit") {
    quitApp();
    return;
  }

  // Normal task addition
  tasks.push(task);
  taskInput.value = "";
  showList();
  saveToLocalStorage();
}

function showList() {
  listDiv.innerHTML = ""; // clear previous list
  if (tasks.length === 0) {
    listDiv.innerHTML = "<p>No tasks added yet!</p>";
    return;
  }

  let ul = document.createElement("ul");

  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.textContent = task;

    // Delete button for each task
    let delBtn = document.createElement("button");
    delBtn.textContent = "❌";
    delBtn.classList.add("delBtn");
    delBtn.onclick = function () {
      deleteTask(index);
    };

    li.appendChild(delBtn);
    ul.appendChild(li);
  });

  listDiv.appendChild(ul);
}

function deleteTask(index) {
  tasks.splice(index, 1);
  showList();
  saveToLocalStorage();
}

function quitApp() {
  document.querySelector(".container").classList.add("fadeOut");
  setTimeout(() => {
    document.body.innerHTML = `
      <div class="goodbye">
        <h1>🚪 To-Do App Closed</h1>
        <p>See you soon 👋</p>
      </div>
    `;
  }, 700);
}

// Optional: Save tasks to localStorage
function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  let saved = localStorage.getItem("tasks");
  if (saved) {
    tasks = JSON.parse(saved);
    showList();
  }
}

// Load saved tasks on page load
window.onload = loadTasks;