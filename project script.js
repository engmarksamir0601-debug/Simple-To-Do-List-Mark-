let form = document.getElementById("taskForm");

let taskList = document.getElementById("taskList");

let totalTasks = document.getElementById("totalTasks");

let completedTasks = document.getElementById("completedTasks");

let pendingTasks = document.getElementById("pendingTasks");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    let taskInput = document.getElementById("taskInput");

    let priority = document.getElementById("priority").value;

    let taskDate = document.getElementById("taskDate").value;

    let taskTime = document.getElementById("taskTime").value;

    let category = document.getElementById("category").value;

    let taskText = taskInput.value;

    if (taskText === "") {

        alert("Please enter a task");

        return;
    }

    let li = document.createElement("li");

    li.classList.add("task-item");

    li.innerHTML = `
    
        <div class="task-info">

            <input type="checkbox" class="checkTask">

            <div>

                <h3>${taskText}</h3>

                <p>
                    📅 ${taskDate || "No Date"} |
                    ⏰ ${taskTime || "No Time"}
                </p>

                <span class="priority ${priority}">
                    ${priority}
                </span>

                <span class="category">
                    ${category}
                </span>

            </div>

        </div>

        <div class="task-actions">

            <button class="edit-btn">✏️</button>

            <button class="delete-btn">🗑️</button>

        </div>
    `;

    taskList.appendChild(li);

    updateStats();

    taskInput.value = "";

    document.getElementById("taskDate").value = "";

    document.getElementById("taskTime").value = "";

    let deleteButton = li.querySelector(".delete-btn");

    deleteButton.addEventListener("click", function () {

        li.remove();

        updateStats();

    });

    let checkTask = li.querySelector(".checkTask");

    checkTask.addEventListener("change", function () {

        if (checkTask.checked) {

            li.classList.add("completed");

        } else {

            li.classList.remove("completed");

        }

        updateStats();

    });

    let editButton = li.querySelector(".edit-btn");

    editButton.addEventListener("click", function () {

        let newTask = prompt("Edit your task", taskText);

        if (newTask !== null && newTask !== "") {

            li.querySelector("h3").textContent = newTask;

        }

    });

});

function updateStats() {

    let allTasks = document.querySelectorAll(".task-item");

    let completed = document.querySelectorAll(".completed");

    totalTasks.textContent = allTasks.length;

    completedTasks.textContent = completed.length;

    pendingTasks.textContent = allTasks.length - completed.length;

}