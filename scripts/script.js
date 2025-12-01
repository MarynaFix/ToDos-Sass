const now = new Date();
let currentFilter = "all";
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const dayOfWeek = days[now.getDay()];
const day = now.getDate();
const month = months[now.getMonth()];

document.querySelector("#date .day-big").textContent = dayOfWeek;
document.querySelector("#date .date-small").textContent = `${day} ${month}`;

const openSheet = document.querySelector(".editContainer");
const bottomSheet = document.querySelector(".openSheet");
const closeSheet = document.querySelector("#closeSheet");
const dragHandle = document.querySelector(".dragHandle");

dragHandle.addEventListener("click", () => {
  bottomSheet.classList.remove("open");
  openSheet.classList.remove("hidden");
});
openSheet.addEventListener("click", () => {
  bottomSheet.classList.add("open");
  openSheet.classList.add("hidden");
});

bottomSheet.addEventListener("click", (e) => {
  if (e.target === bottomSheet) {
    bottomSheet.classList.remove("open");
    openSheet.classList.remove("hidden");
  }
});
closeSheet.addEventListener("click", (e) => {
  if (e.target === closeSheet) {
    bottomSheet.classList.remove("open");
    openSheet.classList.remove("hidden");
  }
});

// task(entity) {
// id: String | Number, // Math.random() | Date.now()
// title: String,
// date: String | Number,
// completed: Boolean // false
// }
// const tasks = [
//  {
//   id: 1,
//   title: "Learn React",
//   data: "10:30 12.12.2025",
//   completed: false,
//  },
// ];
const descrImput = document.getElementById("description");
const dateImput = document.getElementById("taskDate");
const saveBtn = document.querySelector(".add");
function getTasks() {
  const tasks = localStorage.getItem("tasks");
  return tasks ? JSON.parse(tasks) : [];
}
function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

saveBtn.addEventListener("click", () => {
  const title = descrImput.value;
  const date = dateImput.value;

  const tasks = getTasks();
  const newTask = {
    id: generateID(),
    title: title,
    date: date,
    completed: false,
  };
  console.log("DATE VALUE:", dateImput.value);
  tasks.push(newTask);
  saveTasks(tasks);
  descrImput.value = "";
  dateImput.value = "";
  bottomSheet.classList.remove("open");
  openSheet.classList.remove("hidden");
  renderTasks();
});
function generateID() {
  return Date.now().toString(36);
}
function formatDate(dateStr) {
  if (!dateStr) return "";

  const date = new Date(dateStr);

  if (isNaN(date)) return "";

  const day = date.getDate();
  const month = date.toLocaleString("en", { month: "long" });
  const time = date.toLocaleTimeString("en", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return `${day} ${month} ${time}`;
}
const todoList = document.querySelector(".todo-list");

function renderTasks() {
  const tasks = getTasks();
  todoList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.classList.add("todo-item");
    if (task.completed) li.classList.add("completed");

    const dateText = formatDate(task.date);
    li.innerHTML = `
      <label class="todo-checkbox">
        <input type="checkbox" ${task.completed ? "checked" : ""} data-id="${
      task.id
    }">
        <span class="custom-checkbox"></span>
      </label>
      <div class="todo-content">
        <p class="deadline">${dateText}</p>
        <p class="textNote">${task.title}</p>
      </div>
    `;

    const checkbox = li.querySelector('input[type="checkbox"]');
    checkbox.addEventListener("change", (event) => {
      task.completed = event.target.checked;
      li.classList.toggle("completed");
      saveTasks(tasks);
      applyFilter();
    });

    todoList.appendChild(li);
  });

  applyFilter();
}

function applyFilter() {
  const items = document.querySelectorAll(".todo-list .todo-item");
  items.forEach((li) => {
    if (currentFilter === "all") li.style.display = "";
    else if (currentFilter === "active")
      li.style.display = li.classList.contains("completed") ? "none" : "";
    else if (currentFilter === "completed")
      li.style.display = li.classList.contains("completed") ? "" : "none";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const allBtn = document.querySelector(".allBtn");
  const aktiveBtn = document.querySelector(".aktiveBtn");
  const compBtn = document.querySelector(".compBtn");

  allBtn.addEventListener("click", () => {
    currentFilter = "all";
    allBtn.classList.add("active");
    aktiveBtn.classList.remove("active");
    compBtn.classList.remove("active");
    applyFilter();
  });

  aktiveBtn.addEventListener("click", () => {
    currentFilter = "active";
    aktiveBtn.classList.add("active");
    allBtn.classList.remove("active");
    compBtn.classList.remove("active");
    applyFilter();
  });

  compBtn.addEventListener("click", () => {
    currentFilter = "completed";
    compBtn.classList.add("active");
    aktiveBtn.classList.remove("active");
    allBtn.classList.remove("active");
    applyFilter();
  });

  renderTasks();
});
