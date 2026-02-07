const STORAGE_KEY = 'todo-app-data';

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentFilter = 'all';

const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('todo-list');
const filterBtns = document.querySelectorAll('.filter-btn');

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  list.innerHTML = '';
  const filtered = todos.filter(todo => {
    if (currentFilter === 'active') return !todo.completed;
    if (currentFilter === 'completed') return todo.completed;
    return true;
  });

  filtered.forEach(todo => {
    const li = document.createElement('li');
    li.className = 'todo-item' + (todo.completed ? ' completed' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.addEventListener('change', () => {
      todo.completed = checkbox.checked;
      save();
      render();
    });

    const content = document.createElement('div');
    content.className = 'todo-content';

    const span = document.createElement('span');
    span.textContent = todo.text;

    const time = document.createElement('time');
    time.className = 'todo-date';
    time.textContent = todo.createdAt ? formatDate(todo.createdAt) : '';

    content.append(span, time);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '×';
    deleteBtn.addEventListener('click', () => {
      todos = todos.filter(t => t !== todo);
      save();
      render();
    });

    li.append(checkbox, content, deleteBtn);
    list.appendChild(li);
  });
}

function formatDate(dateStr) {
  const d = new Date(dateStr);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}/${pad(d.getMonth() + 1)}/${pad(d.getDate())}_${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

function addTodo() {
  const text = input.value.trim();
  if (!text) return;
  todos.push({ text, completed: false, createdAt: new Date().toISOString() });
  input.value = '';
  save();
  render();
  input.focus();
}

addBtn.addEventListener('click', addTodo);
input.addEventListener('keydown', e => {
  if (e.key === 'Enter') addTodo();
});

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    currentFilter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    render();
  });
});

render();
