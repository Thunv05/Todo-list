//1. Láy phần tử ( Khai báo biến và gán giá trị )
const form = document.getElementById("myform");
// id của the form 
const input = document.querySelector("#myform input");
//gọi  dầu vào từ myform qua thẻ input 
const ul = document.querySelector(".next-todos");
//gọi class của thẻ ul  


// 2. load dữ liệu từ rồi lưu vào localStorage và trả về mẳng rỗng nếu ko có dữ liệ nào 
const next_Todos = JSON.parse(localStorage.getItem("next-todos")) || [];

// 3. Cập nhật dữ liệu vào LocalStorage
const updateTodos = () => {
    const list = document.querySelectorAll("li");
    const next_Todos =[];
    list.forEach(item => {
        next_Todos.push({
            text: item.querySelector("span").innerText,
            Completed: item.classList.contains("completed") // true : false

        }
        )
    });
    localStorage.setItem("next-todos", JSON.stringify(next_Todos));
};
// 4. Tạo danh sách công việc
form.addEventListener("submit", function (e) {
    e.preventDefault(); 
    const text = input.value.trim();
    text !== "" ? addTodo({ text, Completed: false }) : null;
    input.value = ""
});

// 5. Thêm công việc mới vào danh sách
const addTodo = (todo) => {
    const li = document.createElement("li");
    li.setAttribute("class", todo.Completed ? "completed" : "");
    li.innerHTML = `
    <span>${todo.text}</span> 
    <i class="fas fa-trash-alt"></i>`; // hiện thị icon thùng rác 
    li.addEventListener("click", function () {
        this.classList.toggle("completed");
        updateTodos();
    });

    // 4. Chức năng xoá 
    li.querySelector("i").addEventListener("click", function (e) {
        this.parentElement.remove();
        updateTodos();
    });
    ul.appendChild(li);
    updateTodos();
    
}

if (next_Todos) {
    next_Todos.forEach((todo) => addTodo(todo));
}

