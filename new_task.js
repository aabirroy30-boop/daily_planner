document.querySelector(".save").addEventListener("click", function () {
    const title = document.querySelector("input").value;
    const description = document.querySelector("textarea").value;

    const selectedDateEl = document.querySelector(".selected");
    const date = selectedDateEl ? selectedDateEl.innerText : "No date";

    if (!title) {
        alert("Task title required!");
        return;
    }

    const task = {
        title,
        description,
        date,
        completed: false
    };

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

    tasks.push(task);   // ✅ FIXED

    localStorage.setItem("tasks", JSON.stringify(tasks));

    window.location.href = "added_task.html";
});
