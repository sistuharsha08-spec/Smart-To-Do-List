let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
    let list = document.getElementById("taskList");
    let emptyMsg = document.getElementById("emptyMsg");

    list.innerHTML = "";

    if (tasks.length === 0) {
        emptyMsg.style.display = "block";
    } else {
        emptyMsg.style.display = "none";
    }

    tasks.forEach((taskObj, index) => {
        let li = document.createElement("li");

        // Left side (checkbox + text)
        let leftDiv = document.createElement("div");
        leftDiv.className = "task-left";

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = taskObj.completed;

        checkbox.onchange = () => {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
        };

        let span = document.createElement("span");
        span.className = "task-text";
        span.innerText = taskObj.text;

        if (taskObj.completed) {
            span.classList.add("completed");
        }

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);

        // Edit button
        let editBtn = document.createElement("button");
        editBtn.innerText = "Edit";

        editBtn.onclick = () => {
            let newTask = prompt("Edit task:", taskObj.text);
            if (newTask && newTask.trim() !== "") {
                tasks[index].text = newTask;
                saveTasks();
                displayTasks();
            }
        };

        // Delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.innerText = "Delete";
        deleteBtn.className = "delete";

        deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        };

        li.appendChild(leftDiv);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        list.appendChild(li);
    });
}

function addTask() {
    let input = document.getElementById("taskInput");

    if (input.value.trim() === "") return;

    tasks.push({
        text: input.value.trim(),
        completed: false
    });

    input.value = "";
    saveTasks();
    displayTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Enter key support
document.getElementById("taskInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        addTask();
    }
});

displayTasks();