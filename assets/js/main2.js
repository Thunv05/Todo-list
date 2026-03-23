// I. 
const todoForm = document.getElementById("myform");
const todoInput = document.querySelector("#myform input");
const todoList = document.querySelector(".next-todos");

// II. Hàm sử lý dữ liệu 

const getSavedTodos = () => JSON.parse(localStorage.getItem("next-todos")) || [];
const saveTodos = () => {
    const todos = [];
    document.querySelectorAll(".next-todos li").forEach(item => {
        todos.push({
            text: item.querySelector("span").innerText,
            isCompleted: item.classList.contains("completed") // true : false
        });
    });
    localStorage.setItem("next-todos", JSON.stringify(todos));
};

// III. Hàm hiển thị 
const renderTodosItem = (todo) => {
    const li = document.createElement("li");
    li.className = `todo-item ${todo.isCompleted ? "completed" : ""}`;
    li.innerHTML = `
        <span>${todo.text}</span>
        <i class="fas fa-trash-alt"></i>
    `;

    // Sự kiện 
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
        saveTodos();
    });

    // Chức năng xoá 
    li.querySelector("i").addEventListener("click", (e) => {
        e.stopPropagation();
        li.remove();
        saveTodos();
    });
    todoList.appendChild(li);
};

// IV. Event listenners

todoForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const todoText = todoInput.value.trim();

    if (todoText) {
        renderTodosItem({ text: todoText, isCompleted: false });
        saveTodos();
        todoInput.value = "";
    }
});


// V. Load dữ liệu khi chạy trang 
const initialTodos = getSavedTodos();
initialTodos.forEach(todo => renderTodosItem(todo));

