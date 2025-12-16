const add = () => {
    const input = document.querySelector("input").value;
    const todoList = document.querySelector(".contenair");

    const todo = document.createElement('li');
    todo.classList.add("todo");

    todo.innerHTML = `
        <i class="fa-regular fa-circle check-icon"></i>
        <p class="todo-name">${input}</p>
        <i class="fa-solid fa-pen-to-square modify-icon"></i>
        <i class="fa-solid fa-xmark delete-icon"></i>
    `;

    todo.querySelector(".check-icon").addEventListener("click", () => {
        todo.classList.toggle("completed");
        const icon = todo.querySelector(".check-icon")
        if(todo.classList.contains("completed")){
            icon.setAttribute("class","fa-solid fa-circle-check check-icon")
        }else{
            icon.setAttribute("class", "fa-regular fa-circle check-icon");
        }
    });

    todo.querySelector(".modify-icon").addEventListener("click",()=>{
        let todonewname = prompt()
        todo.querySelector(".todo-name").textContent = todonewname
    })

    todo.querySelector(".delete-icon").addEventListener("click", () => {
        todo.remove();
    });

    todoList.appendChild(todo);
};

const btn = document.querySelector(".btn");
btn.addEventListener("click", (e) => {
    e.preventDefault();
    if(document.querySelector("input").value === ""){
        alert("Veuillez saisir une tâche");
    } else {
        add();
        document.querySelector("input").value = "";
    }
});
