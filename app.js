// Simple Task Tracker - stores tasks in localStorage
const TASKS_KEY = 'task-tracker:tasks';
let tasks = JSON.parse(localStorage.getItem(TASKS_KEY) || '[]');

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const list = document.getElementById('task-list');

function save(){ localStorage.setItem(TASKS_KEY, JSON.stringify(tasks)); }

function addTask(description){ const text = (description||'').trim(); if(!text) return; const task = { id: Date.now().toString(), description: text, completed: false }; tasks.push(task); save(); renderTasks(); }

function toggleTask(id){ // flip completed state and move completed tasks to the end
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  // stable reorder: keep pending in original order, then completed
  const pending = tasks.filter(t => !t.completed);
  const completed = tasks.filter(t => t.completed);
  tasks = pending.concat(completed);
  save(); renderTasks(); }

function deleteTask(id){ tasks = tasks.filter(t => t.id !== id); save(); renderTasks(); }

function renderTasks(){ // remove all existing
  while(list.firstChild) list.removeChild(list.firstChild);

  // show pending first, then completed (tasks already in desired order)
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item';
    if(task.completed) li.classList.add('completed');

    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.checked = task.completed;
    cb.setAttribute('aria-label', 'Toggle task');
    cb.addEventListener('change', () => toggleTask(task.id));

    const span = document.createElement('span');
    span.className = 'task-desc';
    span.textContent = task.description;

    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.title = 'Delete task';
    del.innerText = '🗑';
    del.addEventListener('click', () => deleteTask(task.id));

    li.appendChild(cb);
    li.appendChild(span);
    li.appendChild(del);
    list.appendChild(li);
  });
}

// submit handler
form.addEventListener('submit', (e) => { e.preventDefault(); addTask(input.value); input.value = ''; input.focus(); });

// support keyboard Enter on single input (handled by form submit) - nothing extra needed

// initial render
renderTasks();
