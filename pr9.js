const form = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.add("task-card");

    li.innerHTML = `
      <h3>${task.name}</h3>
      <p>Категорія: ${task.category}</p>
      <button class="delete-btn" onclick="deleteTask(${index})">Видалити</button>
    `;

    taskList.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("taskName").value;
  const category = document.getElementById("taskCategory").value;

  tasks.push({ name, category });

  localStorage.setItem("tasks", JSON.stringify(tasks));

  form.reset();
  renderTasks();
});

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
}

renderTasks();