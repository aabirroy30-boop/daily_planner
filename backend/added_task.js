
const upcomingContainer = document.querySelector(".upcoming-list");
const completedContainer = document.querySelector(".completed-list");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

tasks.forEach((task, index) => {
    const taskCard = document.createElement("div");
    taskCard.className = "task-card";

    taskCard.innerHTML = `
        <input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleTask(${index})">
        <div class="task-info">
            <h4>${task.title}</h4>
            <p>${task.date}</p>
        </div>
        ${!task.completed ? '<span class="status"></span>' : ""}
    `;

    if (task.completed) {
        completedContainer.appendChild(taskCard);
    } else {
        upcomingContainer.appendChild(taskCard);
    }
});

function toggleTask(index) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("tasks", JSON.stringify(tasks));
    location.reload();
}
