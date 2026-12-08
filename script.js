
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");
const taskCount = document.getElementById("taskCount");
const clearBtn = document.getElementById("clearBtn");
const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save tasks in Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = "task-item";
        if (task.completed) li.classList.add("completed");

        li.innerHTML = `
            <input type="checkbox" data-action="toggle"
                ${task.completed ? "checked" : ""}>
            <span class="task-text"></span>
            <button class="edit-btn" data-action="edit">Edit</button>
            <button class="delete-btn" data-action="delete">Delete</button>
        `;

        li.querySelector(".task-text").textContent = task.text;
        li.dataset.id = task.id;

        taskList.appendChild(li);
    });

    emptyMessage.style.display = filteredTasks.length === 0 ? "block" : "none";

    const remaining = tasks.filter(task => !task.completed).length;
    taskCount.textContent = `${remaining} tasks remaining`;
}

// Add task
function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    displayTasks();
}

// Add button event
addBtn.addEventListener("click", addTask);

// Enter key event
taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Event delegation
taskList.addEventListener("click", function(event) {
    const li = event.target.closest(".task-item");
    if (!li) return;

    const id = Number(li.dataset.id);
    const task = tasks.find(item => item.id === id);

    if (event.target.dataset.action === "edit") {
        const newText = prompt("Edit your task:", task.text);

        if (newText !== null && newText.trim() !== "") {
            task.text = newText.trim();
            saveTasks();
            displayTasks();
        }
    }

    if (event.target.dataset.action === "delete") {
        tasks = tasks.filter(item => item.id !== id);
        saveTasks();
        displayTasks();
    }
});

// Complete task
taskList.addEventListener("change", function(event) {
    if (event.target.dataset.action === "toggle") {
        const li = event.target.closest(".task-item");
        const id = Number(li.dataset.id);
        const task = tasks.find(item => item.id === id);

        task.completed = event.target.checked;
        saveTasks();
        displayTasks();
    }
});

// Filter tasks
filterButtons.forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = this.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        displayTasks();
    });
});

// Clear completed tasks
clearBtn.addEventListener("click", function() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
    displayTasks();
});

// Initial display
displayTasks();
