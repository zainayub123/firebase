const form = document.querySelector("form");
const input = document.querySelector("input");
const taskList = document.querySelector(".task-list");
const progress = document.getElementById("progrees");
const numbers = document.getElementById("numbers");

let tasks = [];

// UPDATE STATS
function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    numbers.innerText = `${completed} / ${total}`;
    const percent = total === 0 ? 0 : (completed / total) * 100;
    progress.style.width = percent + "%";
}

// RENDER TASKS
function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        if (task.completed) li.classList.add("completed");

        // TICK
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.addEventListener("change", () => {
            tasks[index].completed = checkbox.checked;
            renderTasks();
            updateStats();
        });

        // TEXT
        const span = document.createElement("span");
        span.innerText = task.text;

        // DELETE
        const delBtn = document.createElement("button");
        delBtn.innerText = "🗑";
        delBtn.style.background = "transparent";
        delBtn.style.border = "none";
        delBtn.style.cursor = "pointer";

        delBtn.addEventListener("click", () => {
            tasks.splice(index, 1);
            renderTasks();
            updateStats();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(delBtn);
        taskList.appendChild(li);
    });
}

// ADD TASK
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const taskText = input.value.trim();
    if (taskText === "") return;

    tasks.push({ text: taskText, completed: false });
    input.value = "";
    renderTasks();
    updateStats();
});

updateStats();








// Save Cart to Firebase
function saveCart() {
    for (var i = 0; i < cart.length; i++) {
        db.ref("cart/" + cart[i].id).set(cart[i]);
    }
}

// Load Cart
function loadCart() {
    db.ref("cart").on("value", function (snapshot) {
        var data = snapshot.val();
        cart = [];

        for (var key in data) {
            cart.push(data[key]);
        }
        renderCart();
    });
}

// Init
renderProducts();
loadCart();