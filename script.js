const taskinput = document.getElementById("taskinput");
const addBtn = document.getElementById("add");
const taskList = document.getElementById("TaskList");

window.onload = () => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    savedTasks.forEach(task => addTask(task.text, task.completed));
};

addBtn.addEventListener("click", () => {
    if (taskinput.value.trim() !== "") {
        addTask(taskinput.value);
        saveTasks();
        taskinput.value = "";
    }
});

function addTask(taskText, completed = false) {
    const li = document.createElement("li"); // fixed spelling
    li.textContent = taskText;

    if (completed) li.classList.add("completed");

    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        saveTasks();
    });

    const deletebtn = document.createElement("button"); // fixed spelling
    deletebtn.textContent = "❌";
    deletebtn.style.border = "none";   // fixed
    deletebtn.style.background = "transparent";
    deletebtn.style.cursor = "pointer";

    deletebtn.addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
        saveTasks();
    });

    li.appendChild(deletebtn);  // fixed (was l1)
    taskList.appendChild(li);
}

function saveTasks() {
    const tasks = [];
    taskList.querySelectorAll("li").forEach(li => {
        tasks.push({
            text: li.firstChild.textContent,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}
