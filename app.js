const taskInput = document.getElementById("task");
const priorityInput = document.getElementById("priority");
const deadlineInput = document.getElementById("deadline");
const addTaskButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");
const sortDeadlineBtn = document.getElementById("sort-deadline");
const filterPriority = document.getElementById("filter-priority");
const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");

let tasks = [];

function updateProgress() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.done).length;
    progressText.textContent = `${completed}/${total} tasks completed`;
    progressFill.style.width = total ? `${(completed / total) * 100}%` : "0%";
}

function renderTasks() {
    taskList.innerHTML = "";
    const filterValue = filterPriority.value;

    let filteredTasks = tasks;
    if (filterValue !== "all") {
        filteredTasks = tasks.filter(task => task.priority === filterValue);
    }

    filteredTasks.forEach((task, index) => {
        const taskItem = document.createElement("div");
        taskItem.classList.add("task", task.priority);
        if (task.done) taskItem.classList.add("done");

        // countdown
        const now = new Date();
        const deadline = new Date(task.deadline);
        let countdownText = "";
        if (deadline > now) {
            const diff = deadline - now;
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            countdownText = `${days}d ${hours}h left`;
        } else {
            countdownText = "⚠️ Overdue";
        }

        taskItem.innerHTML = `
            <div>
              <p><strong>${task.name}</strong></p>
              <p>Priority: ${task.priority}</p>
              <p>Deadline: ${task.deadline}</p>
              <p><em>${countdownText}</em></p>
            </div>
            <div>
              <button class="mark-done">${task.done ? "Done" : "Mark Done"}</button>
              <button class="edit-task">Edit</button>
              <button class="delete-task">Delete</button>
            </div>
        `;

        // Event listeners
        taskItem.querySelector(".mark-done").addEventListener("click", () => {
            task.done = true;
            renderTasks();
            updateProgress();
        });

        taskItem.querySelector(".delete-task").addEventListener("click", () => {
            tasks.splice(index, 1);
            renderTasks();
            updateProgress();
        });

        taskItem.querySelector(".edit-task").addEventListener("click", () => {
            taskInput.value = task.name;
            priorityInput.value = task.priority;
            deadlineInput.value = task.deadline;
            tasks.splice(index, 1);
            renderTasks();
            updateProgress();
        });

        taskList.appendChild(taskItem);
    });

    updateProgress();
}

addTaskButton.addEventListener("click", () => {
    const task = taskInput.value.trim();
    const priority = priorityInput.value;
    const deadline = deadlineInput.value;

    if (!task || !deadline) {
        alert("Please enter task name and deadline.");
        return;
    }

    const selectedDate = new Date(deadline);
    const currentDate = new Date();

    if (selectedDate <= currentDate) {
        alert("Please select an upcoming date for the deadline.");
        return;
    }

    tasks.push({ name: task, priority, deadline, done: false });
    renderTasks();

    taskInput.value = "";
    priorityInput.value = "top";
    deadlineInput.value = "";
});

// Sort by deadline
sortDeadlineBtn.addEventListener("click", () => {
    tasks.sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
    renderTasks();
});

// Filter by priority
filterPriority.addEventListener("change", renderTasks);

renderTasks();
