const todobtn = document.getElementById("addTodoBtn");
const todoinput = document.getElementById("todoInput");
const TodoListUL = document.getElementById("todoList");
const remaining = document.getElementById("remaining-count");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const alltodo = document.getElementById("alltodo");
const activetodo = document.getElementById("activetodo");
const completedtodo = document.getElementById("completedtodo");
const filterBtns = document.querySelectorAll(".filter-btn");

// Function to set active class
const setActiveFilter = (button) => {
    filterBtns.forEach(btn => btn.classList.remove("active"));
    button.classList.add("active");
};

// Attach Filter Logic
alltodo.addEventListener("click", () => {
    setActiveFilter(alltodo);
    populateTodos("all");
});

activetodo.addEventListener("click", () => {
    setActiveFilter(activetodo);
    populateTodos("active");
});

completedtodo.addEventListener("click", () => {
    setActiveFilter(completedtodo);
    populateTodos("completed");
});

let todoText; // This should be populated when user click on Add Button.
let todos = [];

// If we are Storing data into localStorage we will read it.
let todoString = localStorage.getItem("todos");
if (todoString) {
    todos = JSON.parse(todoString);
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
}

const populateTodos = (filter = "all") => {
    let filterTodos = [];

    if (filter === "all") {
        filterTodos = todos;
        
    }
    else if (filter === "active") {
        filterTodos = todos.filter(todo => !todo.isCompleted)

    }
    else if (filter === "completed") {
        filterTodos = todos.filter(todo => todo.isCompleted);
    }

    let string = "";
    for (const todo of filterTodos) {
        string += `<li id="${todo.id}" class="todo-item ${todo.isCompleted ? "completed" : ""}">
                    <input type="checkbox" class="todo-checkbox" ${todo.isCompleted ? "Checked" : ""}>
                    <span class="todo-text">${todo.title}</span>
                    <button class="delete-btn">×</button>
                </li>`
    }
    TodoListUL.innerHTML = string; // ✅ Fix to properly show todos after refresh

    const todoCheckboxes = document.querySelectorAll(".todo-checkbox");
    todoCheckboxes.forEach((element) => {
        element.addEventListener("click", (e) => {
            if (e.target.checked) {
                element.parentNode.classList.add("completed")
                // Grab this todo from todos array and update the todos array to set this todo's isCompleted attribute as true
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: true }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
            }
            else {
                element.parentNode.classList.remove("completed")
                // Grab this todo from todos array and update the todos array to set this todo's isCompleted attribute as false.
                todos = todos.map(todo => {
                    if (todo.id == element.parentNode.id) {
                        return { ...todo, isCompleted: false }
                    }
                    else {
                        return todo
                    }
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
                populateTodos(filter);
            }
        })
    })




    // Handle the delete buttons
    const deleteBtns = document.querySelectorAll(".delete-btn");
    deleteBtns.forEach((element) => {
        element.addEventListener("click", (e) => {
            const confirmation = confirm("Do you want to delete this To-Do")
            if (confirmation) {
                todos = todos.filter((todo) => {
                    return (todo.id) !== (e.target.parentNode.id)
                })
                remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
                localStorage.setItem("todos", JSON.stringify(todos))
                populateTodos(filter); // Stay on same after deletion
            };
        });
    });
};

// ✅ Fix filter buttons
alltodo.addEventListener("click", () => populateTodos("all"));
activetodo.addEventListener("click", () => populateTodos("active"));
completedtodo.addEventListener("click", () => populateTodos("completed"));


// Handle the clear completed button
clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter((todo) => todo.isCompleted == false)
    localStorage.setItem("todos", JSON.stringify(todos))
    populateTodos("all");

})

todobtn.addEventListener('click', () => {
    todoText = todoinput.value
    // Check if the length of todo is greater than 3.
    if (todoText.trim().length < 4) {
        alert("Hey You cannot add todo that small!!")
        return
    }
    todoinput.value = ""
    let todo = {
        id: "todo-" + Date.now(),
        title: todoText,
        isCompleted: false
    }
    todos.push(todo)
    remaining.innerHTML = todos.filter((item) => { return item.isCompleted != true }).length;
    localStorage.setItem("todos", JSON.stringify(todos));
    populateTodos();

});
populateTodos();