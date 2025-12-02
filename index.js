let todos = []
let editingId = null

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

// render todo function 

function renderTodos() {
        todoList.innerHTML = "";

        todos.forEach(task => {
            const div = document.createElement("div");
            div.className = "Todo";

            div.innerHTML = `
                <p class="${task.completed ? "completed" : ""}" onclick="toggleComplete(${task.id})">
                    ${task.task}
                </p>
                <div>
                    <i class="fa fa-pencil-square-o" id="pencil" onclick="startEdit(${task.id})"></i>
                    <i class="fa fa-trash-o" id="trash" onclick="deleteTodo(${task.id})"></i>
                </div>
            `;

            // Replace with edit form if necessary
            if (editingId === task.id) {
                div.innerHTML = `
                    <form class="TodoForm" onsubmit="saveEdit(event, ${task.id})">
                        <input
                            class="todo-input"
                            id="editInput-${task.id}"
                            value="${task.task}"
                        />
                        <button type="submit" class="todo-btn">Update</button>
                    </form>
                `;
            }

            todoList.appendChild(div);
        });
    }

    // add new todo funcion 

    todoForm.addEventListener("submit", (e)=>{
        e.preventDefault();
        let text = todoInput.value.trim();
        if(text === "")return
        const newTodo = {
            id: Date.now(),
            task: text,
            completed: false
        }
        todos.push(newTodo)
        todoInput.value = ""
        renderTodos()
    })

    // toggle function 

    function toggleComplete(id){
        todos = todos.map(todo =>
            todo.id === id ? {
                ...todo, completed: !todo.completed
            } : todo
        )
        renderTodos()
    }

    // delelte function 

    function deleteTodo(id){
        todos = todos.filter(todo => todo.id !==id)
        renderTodos()
        
    }

    // editing function 

    function startEdit(id){
        editingId = id
        renderTodos()
    }

    // updting function 

    function saveEdit(e, id){
        e.preventDefault();
        const input = document.getElementById(`editInput-${id}`);
        const newValue = input.value.trim()
        todos = todos.map(todo =>
            todo.id === id ? {...todo, task: newValue} : todo
        )
        editingId = null;
        renderTodos()
    }
    renderTodos()