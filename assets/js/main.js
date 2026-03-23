// Lay phan tu form , input va ul
const form = document.getElementById("todoForm");
const input = document.querySelector("#todoForm input");
const ul = document.querySelector(".todos");
/* Todos = [
{ text: "HTML", completed: true }
 {text: "CSS", completed: false}
 {text: "JavaScript", completed: false}
] */
// su kien 
const todos = JSON.parse(localStorage.getItem("todos")) || []; // mang rong 
// function addTodo(todo) {
//     }

// update 
const updateTodos = () => {
    const list = document.querySelectorAll("li");
    const todos = [];
    list.forEach(item => {
        todos.push({
            text: item.querySelector("span").innerText,
            completed: item.classList.contains("completed") //  true : false

        })
        localStorage.setItem("todos", JSON.stringify(todos));

    })
}

const addTodo = todo => {
    const li = document.createElement("li");
    li.setAttribute("class", todo.completed ? "completed" : "");
    li.innerHTML = `
    <span>${todo.text}</span>
    <i class="fas fa-trash"></i>`
    li.addEventListener("click", function () { // chu y phan Dom
        this.classList.toggle("completed");
        updateTodos();

    })

    // Xoa 
    li.querySelector("i").addEventListener("click", function (e) { // this la i , e.target la i
        // e.target.parentElement.remove(); 
        console.log(this) // i 
        console.log(this.parentElement) // li 
        this.parentElement.remove();
        updateTodos();
    });

    ul.appendChild(li);
    updateTodos();

}

if (todos) {
    todos.forEach((todo) => addTodo(todo)); // duyet qua mang 
}

// Them 
form.addEventListener("submit", function (e) {
    e.preventDefault();
    const text = input.value.trim();
    text !== "" ? addTodo({ text, completed: false }) : undefined;
    input.value = ""
})

