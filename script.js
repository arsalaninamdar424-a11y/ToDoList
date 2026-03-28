const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

addTaskBtn.addEventListener("click", () => {
    const taskName = prompt("Enter Task Name:");
    const taskTime = prompt("Enter Time:");

    if (taskName && taskTime) {
        const newTask = document.createElement("div");
        newTask.classList.add("task");

        newTask.innerHTML = `
            <div>
                ${taskName}
                <span>${taskTime}</span>
            </div>
            <div class="checkbox"></div>
        `;

        taskList.appendChild(newTask);
    }
});