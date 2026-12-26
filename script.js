
let tasks = loadTasks();

const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");

let currentFilter = "all";

function loadTasks() {
  try {
    const data = JSON.parse(localStorage.getItem("tasks") || "[]");
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  list.innerHTML = "";

  const filteredTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.dataset.id = task.id;

    if (task.done) li.classList.add("done");

    const span = document.createElement("span");
    span.textContent = task.text;

    const toggle = document.createElement("button");
    toggle.textContent = task.done ? "Undo" : "Done";
    toggle.dataset.action = "toggle";

    const remove = document.createElement("button");
    remove.textContent = "Delete";
    remove.dataset.action = "delete";

    li.append(span, toggle, remove);
    list.append(li);
  });

  count.textContent =
    tasks.filter(task => !task.done).length + " tasks left";

  document.querySelectorAll("[data-filter]").forEach(button => {
    button.classList.toggle(
      "selected",
      button.dataset.filter === currentFilter
    );
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const text = input.value.trim();

  if (!text) {
    alert("Please enter a task!");
    return;
  }

  tasks.push({
    id: Date.now(),
    text: text,
    done: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
});

list.addEventListener("click", function(event) {
  const action = event.target.dataset.action;
  if (!action) return;

  const id = Number(event.target.closest("li").dataset.id);

  if (action === "toggle") {
    tasks.forEach(task => {
      if (task.id === id) task.done = !task.done;
    });
  }

  if (action === "delete") {
    tasks = tasks.filter(task => task.id !== id);
  }

  saveTasks();
  renderTasks();
});

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", function() {
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

document.getElementById("clear").addEventListener("click", function() {
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  renderTasks();
});

renderTasks();
