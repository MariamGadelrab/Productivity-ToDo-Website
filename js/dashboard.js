let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const user = JSON.parse(localStorage.getItem("taskflowUser"));
if (user) {
  document.getElementById("greeting").innerText = `Hello, ${user.name} 👋`;
}

function saveToLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function openModal() {
  document.getElementById("taskModal").style.display = "flex";
  document.getElementById("modalTitle").innerText = "Add New Task";
  document.getElementById("taskId").value = "";
  document.getElementById("taskTitle").value = "";
  document.getElementById("taskDescription").value = "";
  document.getElementById("taskPriority").value = "Low";
  document.getElementById("taskDate").value = "";
}

function closeModal() {
  document.getElementById("taskModal").style.display = "none";
}

function saveTask() {
  const id = document.getElementById("taskId").value;
  const title = document.getElementById("taskTitle").value.trim();
  const description = document.getElementById("taskDescription").value.trim();
  const priority = document.getElementById("taskPriority").value;
  const date = document.getElementById("taskDate").value;

  if (!title) {
    alert("Please enter task title.");
    return;
  }

  if (id) {
    tasks = tasks.map(task =>
      task.id == id
        ? { ...task, title, description, priority, date }
        : task
    );
  } else {
    tasks.push({
      id: Date.now(),
      title,
      description,
      priority,
      date,
      status: "todo"
    });
  }

  saveToLocalStorage();
  closeModal();
  renderTasks();
}

function renderTasks() {
  const searchValue = document.getElementById("searchInput")?.value.toLowerCase() || "";

  ["todo", "progress", "completed"].forEach(status => {
    document.getElementById(status).innerHTML = "";
  });

  tasks
    .filter(task => task.title.toLowerCase().includes(searchValue))
    .forEach(task => {
      const card = document.createElement("div");
      card.className = "task-card";
      card.draggable = true;
      card.ondragstart = event => drag(event, task.id);

      card.innerHTML = `
        <h3>${task.title}</h3>
        <p>${task.description || "No description"}</p>
        <span class="priority">${task.priority}</span>
        <p><strong>Due:</strong> ${task.date || "No date"}</p>
        <div class="task-actions">
          <button class="edit-btn" onclick="editTask(${task.id})">Edit</button>
          <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        </div>
      `;

      document.getElementById(task.status).appendChild(card);
    });

  updateStats();
}

function editTask(id) {
  const task = tasks.find(task => task.id === id);

  document.getElementById("taskModal").style.display = "flex";
  document.getElementById("modalTitle").innerText = "Edit Task";
  document.getElementById("taskId").value = task.id;
  document.getElementById("taskTitle").value = task.title;
  document.getElementById("taskDescription").value = task.description;
  document.getElementById("taskPriority").value = task.priority;
  document.getElementById("taskDate").value = task.date;
}

function deleteTask(id) {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks = tasks.filter(task => task.id !== id);
    saveToLocalStorage();
    renderTasks();
  }
}

function allowDrop(event) {
  event.preventDefault();
}

function drag(event, id) {
  event.dataTransfer.setData("taskId", id);
}

function drop(event, status) {
  event.preventDefault();
  const id = Number(event.dataTransfer.getData("taskId"));

  tasks = tasks.map(task =>
    task.id === id ? { ...task, status } : task
  );

  saveToLocalStorage();
  renderTasks();
}

function updateStats() {
  const total = tasks.length;
  const completed = tasks.filter(task => task.status === "completed").length;
  const pending = tasks.filter(task => task.status !== "completed").length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  document.getElementById("totalTasks").innerText = total;
  document.getElementById("completedTasks").innerText = completed;
  document.getElementById("pendingTasks").innerText = pending;
  document.getElementById("progressPercent").innerText = `${progress}%`;
}

function applyTheme() {
  const theme = localStorage.getItem("theme");
  if (theme === "dark") {
    document.body.classList.add("dark");
  }
}

applyTheme();
renderTasks();