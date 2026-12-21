// TaskFlow - prosta lista zadań zapisywana w localStorage przeglądarki.

const STORAGE_KEY = "taskflow.tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("task-counter");
const clearDoneButton = document.getElementById("clear-done");

let tasks = loadTasks();

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return JSON.parse(saved);
  } catch (error) {
    console.warn("Nie udało się odczytać zadań:", error);
  }
  // Przykładowe dane na start
  return [
    { id: 1, title: "Przygotować agendę spotkania", done: false },
    { id: 2, title: "Odpisać na maila od klienta", done: true },
    { id: 3, title: "Zrobić przegląd tygodnia", done: false },
  ];
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.warn("Nie udało się zapisać zadań:", error);
  }
}

function addTask(title) {
  tasks.push({ id: Date.now(), title, done: false });
  saveTasks();
  render();
}

function toggleTask(id) {
  tasks = tasks.map((task) =>
    task.id === id ? { ...task, done: !task.done } : task
  );
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  saveTasks();
  render();
}

function clearDone() {
  tasks = tasks.filter((task) => !task.done);
  saveTasks();
  render();
}

function updateCounter() {
  // TODO: licznik powinien pokazywać tylko NIEzrobione zadania
  const remaining = tasks.length;
  counter.textContent = `Pozostało: ${remaining} zadań`;
}

function render() {
  list.innerHTML = "";

  if (tasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Brak zadań. Dodaj pierwsze!";
    list.appendChild(empty);
  }

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = task.done ? "task task--done" : "task";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const title = document.createElement("span");
    title.className = "task__title";
    title.textContent = task.title;

    const deleteButton = document.createElement("button");
    deleteButton.className = "task__delete";
    deleteButton.type = "button";
    deleteButton.setAttribute("aria-label", "Usuń zadanie");
    deleteButton.textContent = "×";
    deleteButton.addEventListener("click", () => deleteTask(task.id));

    item.append(checkbox, title, deleteButton);
    list.appendChild(item);
  });

  updateCounter();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  addTask(title);
  input.value = "";
  input.focus();
});

clearDoneButton.addEventListener("click", clearDone);

render();
