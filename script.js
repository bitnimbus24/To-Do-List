let input = document.querySelector("#taskInput");
let tasklist = document.querySelector("#taskList");
let addbtn = document.querySelector("#addBtn");
let counter = document.querySelector("#taskCounter");
let emptyMessage = document.querySelector("#emptyMessage");

// Retrieve saved tasks
let taskarr = JSON.parse(localStorage.getItem("Mytask")) || [];

// Save tasks in LocalStorage
function saveTasks() {
    localStorage.setItem("Mytask", JSON.stringify(taskarr));
}

// Display tasks
function showTasks() {

    tasklist.innerHTML = "";

    taskarr.forEach((task, index) => {

        let li = document.createElement("li");

        // Checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        // Task text
        let taskText = document.createElement("span");
        taskText.innerText = task.text;

        if (task.completed) {
            taskText.style.textDecoration = "line-through";
            taskText.style.opacity = "0.5";
        }

        // Mark completed / incomplete
        checkbox.addEventListener("change", function() {

            taskarr[index].completed = checkbox.checked;

            saveTasks();
            showTasks();

        });

        // Delete button
        let delbtn = document.createElement("button");
        delbtn.innerText = "Delete";

        delbtn.addEventListener("click", function() {

            taskarr.splice(index, 1);

            saveTasks();
            showTasks();

        });

        // Add elements to list item
        li.appendChild(checkbox);
        li.appendChild(taskText);
        li.appendChild(delbtn);

        tasklist.appendChild(li);

    });

    // Update counter
    let remaining = taskarr.filter(task => !task.completed).length;

    counter.innerText = `${remaining} tasks remaining`;

    // Empty message
    emptyMessage.style.display =
        taskarr.length === 0 ? "block" : "none";

}

// Add task
addbtn.addEventListener("click", function() {

    let task = input.value.trim();

    if (task !== "") {

        let newTask = {
            text: task,
            completed: false
        };

        taskarr.push(newTask);

        saveTasks();

        input.value = "";

        showTasks();

    }

});

// Initial rendering
showTasks();
