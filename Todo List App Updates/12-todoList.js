const todoList = JSON.parse(localStorage.getItem("todo-list")) || [
    { name: "Read daily text.", dueDate: "2026-04-11" },
    { name: "Brush the teeth & wash the face.", dueDate: "2026-04-11" }
];

renderTodoList();

function renderTodoList() {
    let todoListHTML = "";

    todoList.forEach((todoObj, index) => {
        const { name, dueDate } = todoObj;

        todoListHTML += `
          <div class="todo-item">
            <div class="todo-name">${index + 1}. ${name}</div>
            <div class="todo-date">${dueDate || "No date"}</div>
            <button class="deleteTodoBtn" onclick="deleteTodo(${index})">Delete</button>
          </div>
        `;
    });

    document.querySelector(".js-todo-list-div").innerHTML = todoListHTML;
    localStorage.setItem("todo-list", JSON.stringify(todoList));
}

function addTodo() {
    const nameInput = document.querySelector(".js-name-input");
    const dateInput = document.querySelector(".js-dueDate-input");

    const name = nameInput.value.trim();
    const dueDate = dateInput.value;

    if (!name) {
        alert("Please enter a todo name.");
        return;
    }

    todoList.push({ name, dueDate });
    nameInput.value = "";
    dateInput.value = "";

    renderTodoList();
}

function deleteTodo(index) {
    todoList.splice(index, 1);
    renderTodoList();
}

function detectKey(event) {
    if (event.key === "Enter") {
        addTodo();
    }
}