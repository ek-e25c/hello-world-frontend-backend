async function loadTodos() {
    const loadingEl = document.getElementById('loading');
    const errorEl = document.getElementById('error');
    const todoListEl = document.getElementById('todoList');

    try {
        loadingEl.style.display = 'block';
        errorEl.style.display = 'none';
        todoListEl.innerHTML = '';

        const response = await fetch('/api/todos');

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const todos = await response.json();
        loadingEl.style.display = 'none';

        if (todos.length === 0) {
            todoListEl.innerHTML = '<li class="todo-item">Ingen todos fundet</li>';
            return;
        }

        todos.forEach(todo => {
            const listItem = document.createElement('li');
            listItem.className = 'todo-item';

            listItem.innerHTML = `
                        <div class="todo-id">ID: ${todo.id}</div>
                        <div class="todo-text">${escapeHtml(todo.text)}</div>
                    `;

            todoListEl.appendChild(listItem);
        });

    } catch (error) {
        loadingEl.style.display = 'none';
        errorEl.style.display = 'block';
        errorEl.textContent = `Fejl ved indlæsning af todos: ${error.message}`;
        console.error('Error loading todos:', error);
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Load todos when page loads
document.addEventListener('DOMContentLoaded', loadTodos);