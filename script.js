const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskDate = document.getElementById("task-date");
const taskList = document.getElementById("task-list");

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(taskInput.value, taskDate.value);
  taskForm.reset();
});

function addTask(text, dateTime) {
  const li = document.createElement("li");

  const taskText = document.createElement("span");
  taskText.textContent = `${text} ${dateTime ? `— ${new Date(dateTime).toLocaleString()}` : ""}`;

  const controls = document.createElement("div");
  controls.classList.add("task-controls");

  const completeBtn = document.createElement("button");
  completeBtn.textContent = "✓";
  completeBtn.onclick = () => {
    taskText.classList.toggle("completed");
  };

  const editBtn = document.createElement("button");
  editBtn.textContent = "✎";
  editBtn.onclick = () => {
    const newText = prompt("Edit task:", text);
    if (newText) {
      taskText.textContent = `${newText} ${dateTime ? `— ${new Date(dateTime).toLocaleString()}` : ""}`;
    }
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.onclick = () => {
    li.remove();
  };

  controls.appendChild(completeBtn);
  controls.appendChild(editBtn);
  controls.appendChild(deleteBtn);

  li.appendChild(taskText);
  li.appendChild(controls);
  taskList.appendChild(li);
}
