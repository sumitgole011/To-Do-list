"use strict";
// Task text is rendered with textContent only (never HTML-string injection): XSS-safe.
const KEY = "todo-list.tasks.v2", THEME_KEY = "todo-list.theme";
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    // Migrate legacy string-only entries.
    return raw.map((t) => typeof t === "string"
      ? { id: crypto.randomUUID(), text: t, done: false }
      : { id: String(t.id || crypto.randomUUID()), text: String(t.text || ""), done: !!t.done })
      .filter((t) => t.text);
  } catch { return []; }
}
let tasks = load();
const save = () => localStorage.setItem(KEY, JSON.stringify(tasks));
function render() {
  const list = document.querySelector("#task-list");
  list.replaceChildren();
  for (const task of tasks) {
    const li = document.createElement("li");
    if (task.done) li.className = "done";
    const span = document.createElement("span");
    span.textContent = task.text;
    const toggle = document.createElement("button");
    toggle.type = "button"; toggle.textContent = task.done ? "↩" : "✓";
    toggle.setAttribute("aria-label", task.done ? "Mark not done" : "Mark done");
    toggle.addEventListener("click", () => { task.done = !task.done; save(); render(); });
    const del = document.createElement("button");
    del.type = "button"; del.textContent = "🗑";
    del.setAttribute("aria-label", "Delete task");
    del.addEventListener("click", () => { tasks = tasks.filter((t) => t.id !== task.id); save(); render(); });
    li.append(span, toggle, del);
    list.append(li);
  }
}
document.querySelector("#task-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.querySelector("#task-input");
  const text = input.value.trim();
  if (!text) return;
  tasks.push({ id: crypto.randomUUID(), text, done: false });
  input.value = ""; save(); render();
});
function applyTheme(name) {
  document.body.dataset.theme = name;
  localStorage.setItem(THEME_KEY, name);
}
document.querySelectorAll(".themes button").forEach((b) =>
  b.addEventListener("click", () => applyTheme(b.dataset.theme)));
applyTheme(localStorage.getItem(THEME_KEY) || "standard");
function tick() {
  document.querySelector("#datetime").textContent = new Date().toLocaleString();
}
tick(); setInterval(tick, 1000);
render();
