let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
const input = document.getElementById("taskInput");
const priority = document.getElementById("priority").value;
if (input.value.trim() === "") return;
tasks.push({
id: Date.now(),
text: input.value,
priority: priority,
completed: false
});
input.value = "";
saveTasks();
renderTasks();
}

function toggleTask(id) {
tasks = tasks.map(task =>
task.id === id ? { ...task, completed: !task.completed } : task
);
saveTasks();
renderTasks();
}

function deleteTask(id) {
tasks = tasks.filter(task => task.id !== id);
saveTasks();
renderTasks();
}

function clearCompleted() {
tasks = tasks.filter(task => !task.completed);
saveTasks();
renderTasks();
}

function filterTasks(filter) {
currentFilter = filter;
renderTasks();
}

function renderTasks() {
const list = document.getElementById("taskList");
list.innerHTML = "";
let filteredTasks = tasks;
if (currentFilter === "completed") {
filteredTasks = tasks.filter(t => t.completed);
} else if (currentFilter === "pending") {
filteredTasks = tasks.filter(t => !t.completed);
}
filteredTasks.forEach(task => {
const li = document.createElement("li");
li.className = task.completed ? "completed" : "";
li.innerHTML = `
<span onclick="toggleTask(${task.id})">
${task.text} (${task.priority})
</span>
<button onclick="deleteTask(${task.id})">X</button>
`;
list.appendChild(li);
});
document.getElementById("taskCount").innerText =
`Total: ${tasks.length} | Completed: ${tasks.filter(t => t.completed).length}`;
}

renderTasks();
