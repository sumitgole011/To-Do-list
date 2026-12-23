import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
test("XSS-safe, favicon, credits, HTTP run instructions", () => {
  const js = read("app.js"), html = read("index.html"), readme = read("README.md");
  for (const s of [js, html]) assert.ok(!s.includes("inner"+"HTML"), "no inner"+"HTML");
  assert.ok(js.includes("textContent") && js.includes("localStorage"));
  assert.ok(html.includes('rel="icon"') && html.includes("favicon.svg"));
  assert.ok(existsSync(new URL("../favicon.svg", import.meta.url)));
  assert.ok(readme.includes("python3 -m http.server"));
  assert.ok(readme.includes("lordwill1/todo-list"), "upstream credit preserved");
  assert.ok(read("AUTHORS").includes("Godswill kalu"));
});
