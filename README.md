# ✅ To-Do List — Just do it.

Add, complete and delete tasks; pick a theme; everything persists in your
browser's local storage. No backend, no build step, no dependencies.

## Run locally

Serve the folder over HTTP (do not open it as a local `file://` page —
local-storage behaviour differs there and it won't match the deployed site):

```bash
git clone https://github.com/sumitgole011/To-Do-list.git
cd To-Do-list
python3 -m http.server 8000
# open http://localhost:8000
```

Any static host works too, e.g. GitHub Pages (Settings → Pages → deploy from
branch `main`, folder `/ (root)`), then visit
`https://sumitgole011.github.io/To-Do-list/`.

## Features

- Add / complete / delete tasks, restored (with completion state) on reload
- Standard / light / darker themes, remembered across visits
- Live date & time, responsive layout
- Task text rendered via `textContent` only (no HTML-string injection) — XSS-safe
- Legacy string-only saved tasks are migrated automatically

## Tests

```bash
node --test tests/*.test.mjs
```

## Credits

- Original project: [lordwill1/todo-list](https://github.com/lordwill1/todo-list),
  previously vendored here as a nested `todo-list-master/todo-list-master/`
  copy; original contributors are preserved in [`AUTHORS`](AUTHORS).
- This repository now contains a clean-room, dependency-free rewrite
  maintained by **Sumit Gole** ([@sumitgole011](https://github.com/sumitgole011)).
