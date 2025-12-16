let todos = [];
let currentFilter = 'all';
let nextId = 1;

// Add Todo
function addTodo() {
    const input = document.getElementById('todoInput');
    const text = input.value.trim();

    if (text === '') {
        alert('Please enter a Valid Task');
        return;
    }
    const newTodo = {
        id: nextId++,
        text: text,
        completed: false
    };

    todos.push(newTodo);
    input.value = '';
    renderTodos();
}

// Toggle Completion
function toggleTodo(id) {
    const todo = todos.find(todo => todo.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        renderTodos();
    }
}

// Delete Todo
function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    renderTodos();
}

// Filter Todos
function filterTodos(filter) {
    currentFilter = filter;

    const filterBtns = dnocumet.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    renderTodos();
}

//Edit ToDo
function editTodo(id){
    const todo = todos.find(t => t.id === id);
    const nextText = prompt("Edit Task : " , todo.text);
    if(nextText !== null && nextText.trim() !== ""){
        todo.text = nextText.trim();
        renderTodos;
    }
}

// Edit Button 
const editBtn = document.createElement('button');
editBtn.textContent = "Edit";
editBtn.onclick = () => editTodo(todo.id);
li.appendChild(editBtn);


// Get Filtered Todos
function getFilteredTodos() {
    switch (currentFilter) {
        case 'active':
            return todos.filter(t => !t.completed);
        case 'completed':
            return todos.filter(t => t.completed);
        default:
            return todos;
    }
}

// Render to UI
function renderTodos() {
    const todoList = document.getElementById('todoList');
    const filteredTodos = getFilteredTodos();

    todoList.innerHTML = '';

    if (filteredTodos.length === 0) {
        todoList.innerHTML = '<div class="empty-state">No tasks to show</div>';
    } else {
        filteredTodos.forEach(todo => {
            const li = document.createElement('li');
            li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

            const checkbox = document.createElement('input');
            checkbox.type = 'checkbox';
            checkbox.checked = todo.completed;
            checkbox.onchange = () => toggleTodo(todo.id);

            const span = document.createElement('span');
            span.className = 'todo-text';
            span.textContent = todo.text;

            const deleteBtn = document.createElement('button');
            deleteBtn.className = 'delete-btn';
            deleteBtn.textContent = 'Delete';
            deleteBtn.onclick = () => deleteTodo(todo.id);

            li.appendChild(checkbox);
            li.appendChild(span);
            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    }

    updateStats();
}

// Stats
function updateStats() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const active = total - completed;

    const statsDiv = document.getElementById('stats');
    statsDiv.textContent = `Total: ${total} | Active: ${active} | Completed: ${completed}`;
}

// Initial render
renderTodos();
