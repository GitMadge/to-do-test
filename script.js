const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const count = document.getElementById("task-count");
const clearCompletedButton = document.getElementById("clear-completed");

const STORAGE_KEY = "simple-todo-items";

let todos = loadTodos();

renderTodos();

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) {
    return;
  }

  todos.unshift({
    id: crypto.randomUUID(),
    text,
    completed: false
  });

  input.value = "";
  saveAndRender();
});

clearCompletedButton.addEventListener("click", () => {
  todos = todos.filter((todo) => !todo.completed);
  saveAndRender();
});

list.addEventListener("click", (event) => {
  const button = event.target.closest(".delete-button");
  if (!button) {
    return;
  }

  const { id } = button.dataset;
  todos = todos.filter((todo) => todo.id !== id);
  saveAndRender();
});

list.addEventListener("change", (event) => {
  const checkbox = event.target.closest(".todo-check");
  if (!checkbox) {
    return;
  }

  const { id } = checkbox.dataset;
  todos = todos.map((todo) =>
    todo.id === id ? { ...todo, completed: checkbox.checked } : todo
  );

  saveAndRender();
});

function renderTodos() {
  list.innerHTML = "";

  if (todos.length === 0) {
    const emptyState = document.createElement("li");
    emptyState.className = "empty-state";
    emptyState.textContent = "No tasks yet. Add one above to get started.";
    list.appendChild(emptyState);
  } else {
    todos.forEach((todo) => {
      const item = document.createElement("li");
      item.className = `todo-item${todo.completed ? " completed" : ""}`;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "todo-check";
      checkbox.checked = todo.completed;
      checkbox.dataset.id = todo.id;
      checkbox.setAttribute("aria-label", `Mark ${todo.text} as complete`);

      const text = document.createElement("span");
      text.className = "todo-text";
      text.textContent = todo.text;

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "delete-button";
      deleteButton.dataset.id = todo.id;
      deleteButton.setAttribute("aria-label", `Delete ${todo.text}`);
      deleteButton.textContent = "×";

      item.append(checkbox, text, deleteButton);
      list.appendChild(item);
    });
  }

  const remaining = todos.filter((todo) => !todo.completed).length;
  count.textContent = `${remaining} task${remaining === 1 ? "" : "s"} left`;
}

function saveAndRender() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  renderTodos();
}

function loadTodos() {
  try {
    const savedTodos = localStorage.getItem(STORAGE_KEY);
    return savedTodos ? JSON.parse(savedTodos) : [];
  } catch {
    return [];
  }
}
