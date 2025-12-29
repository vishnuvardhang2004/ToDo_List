const API_URL = "http://127.0.0.1:8000/todos";

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

// ---------- Helpers ----------
function createTodoElement(todo) {
  const li = document.createElement("li");
  li.className = "todo-item";
  li.dataset.id = todo.id;

  const span = document.createElement("span");
  span.className = "todo-text";
  span.textContent = todo.text;
  if (todo.done) {
    span.classList.add("done");
  }

  // toggle done on text click
  span.addEventListener("click", () => toggleTodo(todo.id));

  const delBtn = document.createElement("button");
  delBtn.className = "delete-btn";
  delBtn.textContent = "✕";
  delBtn.addEventListener("click", () => deleteTodo(todo.id));

  li.appendChild(span);
  li.appendChild(delBtn);
  return li;
}

function renderTodos(todos) {
  todoList.innerHTML = "";
  todos.forEach((t) => {
    const el = createTodoElement(t);
    todoList.appendChild(el);
  });
}

// ---------- API Calls ----------
async function loadTodos() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    renderTodos(data);
  } catch (err) {
    console.error("Error loading todos:", err);
  }
}

async function addTodo(text) {
  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text }),
    });
    const newTodo = await res.json();

    // append newly created todo to list
    const el = createTodoElement(newTodo);
    todoList.appendChild(el);
  } catch (err) {
    console.error("Error adding todo:", err);
  }
}

async function toggleTodo(id) {
  try {
    const res = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
    });
    const updated = await res.json();

    // update UI
    const li = todoList.querySelector(`li[data-id="${id}"]`);
    if (!li) return;
    const span = li.querySelector(".todo-text");
    span.classList.toggle("done", updated.done);
  } catch (err) {
    console.error("Error toggling todo:", err);
  }
}

async function deleteTodo(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    const li = todoList.querySelector(`li[data-id="${id}"]`);
    if (li) li.remove();
  } catch (err) {
    console.error("Error deleting todo:", err);
  }
}

// ---------- Events ----------
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  addTodo(text);
  todoInput.value = "";
});

// initial load
loadTodos();
