// ============================================================
// JS Destructuring Lab — script.js
// Steps 2–5: Array, Object, Advanced, Function Parameter
// ============================================================


// ─────────────────────────────────────────────────────────────
// STEP 2 — ARRAY DESTRUCTURING
// ─────────────────────────────────────────────────────────────

// Example A1: Basic array destructuring
const colors = ["red", "green", "blue"];
const [first, second, third] = colors;
// → first = "red", second = "green", third = "blue"

// Example A2: Skipping elements with commas
const numbers = [10, 20, 30, 40, 50];
const [a, , b, , c] = numbers;
// → a = 10, b = 30, c = 50  (20 and 40 skipped)

// Example A3: Rest operator collects remaining items
const fruits = ["apple", "banana", "mango", "kiwi"];
const [favorite, ...others] = fruits;
// → favorite = "apple", others = ["banana","mango","kiwi"]

// Example A4: Swap two variables without a temp variable
let x = 1, y = 2;
[x, y] = [y, x];
// → x = 2, y = 1


// ─────────────────────────────────────────────────────────────
// STEP 3 — OBJECT DESTRUCTURING
// ─────────────────────────────────────────────────────────────

// Example O1: Basic object destructuring
const student = {
  name: "Tiara",
  age: 20,
  major: "Computer Science"
};
const { name, age, major } = student;
// → name = "Tiara", age = 20, major = "Computer Science"

// Example O2: Renaming variables (key: newName)
const product = { id: 101, title: "Laptop", price: 15000000 };
const { title: productName, price: cost } = product;
// → productName = "Laptop", cost = 15000000

// Example O3: Default values for missing properties
const config = { host: "localhost", port: 3000 };
const { host, port, timeout = 5000 } = config;
// → host = "localhost", port = 3000, timeout = 5000 (default)


// ─────────────────────────────────────────────────────────────
// STEP 4 — ADVANCED DESTRUCTURING
// ─────────────────────────────────────────────────────────────

// Example V1: Nested object destructuring
const employee = {
  name: "Budi",
  address: {
    city: "Jakarta",
    zip: "10110"
  }
};
const { name: empName, address: { city, zip } } = employee;
// → empName = "Budi", city = "Jakarta", zip = "10110"

// Example V2: Nested array destructuring
const matrix = [[1, 2], [3, 4], [5, 6]];
const [[r1c1, r1c2], [r2c1]] = matrix;
// → r1c1 = 1, r1c2 = 2, r2c1 = 3

// Example V3: Mixed — object containing array
const course = {
  title: "Web Dev",
  scores: [88, 92, 76]
};
const { title: courseTitle, scores: [score1, score2] } = course;
// → courseTitle = "Web Dev", score1 = 88, score2 = 92

// Example V4: Rename + default value combined
const user = { username: "tiara99" };
const { username: uname, role: userRole = "guest" } = user;
// → uname = "tiara99", userRole = "guest" (default, key missing)


// ─────────────────────────────────────────────────────────────
// STEP 5 — DESTRUCTURING IN FUNCTION PARAMETERS
// ─────────────────────────────────────────────────────────────

// Example F1: Destructure object directly in parameter
function display({ name, age }) {
  return `${name} is ${age} years old`;
}

// Example F2: Default values in destructured parameters
function createProfile({ name, role = "student", active = true }) {
  return `${name} | ${role} | active: ${active}`;
}

// Example F3: Destructure array in parameter
function getFirstTwo([first, second]) {
  return `First: ${first}, Second: ${second}`;
}

// Example F4: Real-world — nested destructuring in parameter
function printOrder({ id, item, qty = 1, customer: { name: customerName } }) {
  return `Order #${id}: ${qty}x ${item} for ${customerName}`;
}


// ─────────────────────────────────────────────────────────────
// UI HELPERS — show output for each card
// ─────────────────────────────────────────────────────────────

function show(id, lines) {
  const el = document.getElementById(id);
  el.innerHTML = lines.map(l =>
    `<div class="out-line ${l.cls || "ok"}">${l.text}</div>`
  ).join("");
  el.classList.add("visible");
}

function runA1() {
  const c = ["red", "green", "blue"];
  const [f, s, t] = c;
  show("oA1", [
    { cls: "dim", text: "// const [first, second, third] = colors;" },
    { cls: "ok",  text: `✓ first  → "${f}"` },
    { cls: "ok",  text: `✓ second → "${s}"` },
    { cls: "ok",  text: `✓ third  → "${t}"` }
  ]);
}

function runA2() {
  const nums = [10, 20, 30, 40, 50];
  const [aa, , bb, , cc] = nums;
  show("oA2", [
    { cls: "dim", text: "// const [a, , b, , c] = numbers; (skip 20 and 40)" },
    { cls: "ok",  text: `✓ a → ${aa}` },
    { cls: "ok",  text: `✓ b → ${bb}` },
    { cls: "ok",  text: `✓ c → ${cc}` }
  ]);
}

function runA3() {
  const fr = ["apple", "banana", "mango", "kiwi"];
  const [fav, ...rest] = fr;
  show("oA3", [
    { cls: "dim", text: "// const [favorite, ...others] = fruits;" },
    { cls: "ok",  text: `✓ favorite → "${fav}"` },
    { cls: "ok",  text: `✓ others   → [${rest.map(r => `"${r}"`).join(", ")}]` }
  ]);
}

function runA4() {
  let lx = 1, ly = 2;
  [lx, ly] = [ly, lx];
  show("oA4", [
    { cls: "dim", text: "// let x = 1, y = 2; then [x,y] = [y,x];" },
    { cls: "ok",  text: `✓ x → ${lx}  (was 1)` },
    { cls: "ok",  text: `✓ y → ${ly}  (was 2)` }
  ]);
}

function runO1() {
  const s = { name: "Tiara", age: 20, major: "Computer Science" };
  const { name: n, age: ag, major: maj } = s;
  show("oO1", [
    { cls: "dim", text: "// const { name, age, major } = student;" },
    { cls: "ok",  text: `✓ name  → "${n}"` },
    { cls: "ok",  text: `✓ age   → ${ag}` },
    { cls: "ok",  text: `✓ major → "${maj}"` }
  ]);
}

function runO2() {
  const p = { id: 101, title: "Laptop", price: 15000000 };
  const { title: pn, price: co } = p;
  show("oO2", [
    { cls: "dim", text: "// const { title: productName, price: cost } = product;" },
    { cls: "ok",  text: `✓ productName → "${pn}"` },
    { cls: "ok",  text: `✓ cost        → ${co.toLocaleString()}` }
  ]);
}

function runO3() {
  const cfg = { host: "localhost", port: 3000 };
  const { host: h, port: po, timeout: to = 5000 } = cfg;
  show("oO3", [
    { cls: "dim", text: "// const { host, port, timeout = 5000 } = config;" },
    { cls: "ok",  text: `✓ host    → "${h}"` },
    { cls: "ok",  text: `✓ port    → ${po}` },
    { cls: "ok",  text: `✓ timeout → ${to} (default — key was missing)` }
  ]);
}

function runV1() {
  const emp = { name: "Budi", address: { city: "Jakarta", zip: "10110" } };
  const { name: en, address: { city: ci, zip: zi } } = emp;
  show("oV1", [
    { cls: "dim", text: "// const { name, address: { city, zip } } = employee;" },
    { cls: "ok",  text: `✓ name → "${en}"` },
    { cls: "ok",  text: `✓ city → "${ci}"` },
    { cls: "ok",  text: `✓ zip  → "${zi}"` }
  ]);
}

function runV2() {
  const mat = [[1, 2], [3, 4], [5, 6]];
  const [[m11, m12], [m21]] = mat;
  show("oV2", [
    { cls: "dim", text: "// const [[r1c1, r1c2], [r2c1]] = matrix;" },
    { cls: "ok",  text: `✓ r1c1 → ${m11}` },
    { cls: "ok",  text: `✓ r1c2 → ${m12}` },
    { cls: "ok",  text: `✓ r2c1 → ${m21}` }
  ]);
}

function runV3() {
  const cr = { title: "Web Dev", scores: [88, 92, 76] };
  const { title: ct, scores: [sc1, sc2] } = cr;
  show("oV3", [
    { cls: "dim", text: '// const { title, scores: [first, second] } = course;' },
    { cls: "ok",  text: `✓ title  → "${ct}"` },
    { cls: "ok",  text: `✓ first  → ${sc1}` },
    { cls: "ok",  text: `✓ second → ${sc2}` }
  ]);
}

function runV4() {
  const u = { username: "tiara99" };
  const { username: un, role: ur = "guest" } = u;
  show("oV4", [
    { cls: "dim", text: '// const { username: uname, role: userRole = "guest" } = user;' },
    { cls: "ok",  text: `✓ uname    → "${un}"` },
    { cls: "ok",  text: `✓ userRole → "${ur}"  (default applied)` }
  ]);
}

function runF1() {
  const result = display({ name: "Tiara", age: 20 });
  show("oF1", [
    { cls: "dim", text: '// display({ name: "Tiara", age: 20 })' },
    { cls: "ok",  text: `✓ "${result}"` }
  ]);
}

function runF2() {
  const r1 = createProfile({ name: "Tiara" });
  const r2 = createProfile({ name: "Budi", role: "admin" });
  show("oF2", [
    { cls: "dim", text: '// createProfile({ name: "Tiara" })' },
    { cls: "ok",  text: `✓ "${r1}"` },
    { cls: "dim", text: '// createProfile({ name: "Budi", role: "admin" })' },
    { cls: "ok",  text: `✓ "${r2}"` }
  ]);
}

function runF3() {
  const result = getFirstTwo(["Monday", "Tuesday", "Wednesday"]);
  show("oF3", [
    { cls: "dim", text: '// getFirstTwo(["Monday","Tuesday","Wednesday"])' },
    { cls: "ok",  text: `✓ "${result}"` }
  ]);
}

function runF4() {
  const result = printOrder({
    id: 42, item: "Laptop", qty: 2,
    customer: { name: "Tiara" }
  });
  show("oF4", [
    { cls: "dim", text: "// printOrder({ id:42, item:'Laptop', qty:2, customer:{name:'Tiara'} })" },
    { cls: "ok",  text: `✓ "${result}"` }
  ]);
}

// Run all and populate console panel
function runAll() {
  runA1(); runA2(); runA3(); runA4();
  runO1(); runO2(); runO3();
  runV1(); runV2(); runV3(); runV4();
  runF1(); runF2(); runF3(); runF4();

  const lines = [
    { cls: "c-hi",  text: "// ── Step 2: Array Destructuring ──" },
    { cls: "c-ok",  text: `✓ [first, second, third] = colors  →  "red" "green" "blue"` },
    { cls: "c-ok",  text: `✓ [a,,b,,c] = numbers              →  10  30  50` },
    { cls: "c-ok",  text: `✓ [favorite, ...others] = fruits   →  "apple"  ["banana","mango","kiwi"]` },
    { cls: "c-ok",  text: `✓ [x, y] = [y, x]                  →  x=2  y=1` },
    { cls: "c-dim", text: "" },
    { cls: "c-hi",  text: "// ── Step 3: Object Destructuring ──" },
    { cls: "c-ok",  text: `✓ { name, age, major } = student   →  "Tiara"  20  "Computer Science"` },
    { cls: "c-ok",  text: `✓ { title: productName } = product →  "Laptop"` },
    { cls: "c-ok",  text: `✓ { timeout = 5000 } = config      →  5000 (default)` },
    { cls: "c-dim", text: "" },
    { cls: "c-hi",  text: "// ── Step 4: Advanced Destructuring ──" },
    { cls: "c-ok",  text: `✓ nested object  →  "Budi"  "Jakarta"  "10110"` },
    { cls: "c-ok",  text: `✓ nested array   →  r1c1=1  r1c2=2  r2c1=3` },
    { cls: "c-ok",  text: `✓ object + array →  "Web Dev"  88  92` },
    { cls: "c-ok",  text: `✓ rename+default →  "tiara99"  "guest"` },
    { cls: "c-dim", text: "" },
    { cls: "c-hi",  text: "// ── Step 5: Function Parameter Destructuring ──" },
    { cls: "c-ok",  text: `✓ display(...)         →  "Tiara is 20 years old"` },
    { cls: "c-ok",  text: `✓ createProfile(...)   →  "Tiara | student | active: true"` },
    { cls: "c-ok",  text: `✓ getFirstTwo(...)     →  "First: Monday, Second: Tuesday"` },
    { cls: "c-ok",  text: `✓ printOrder(...)      →  "Order #42: 2x Laptop for Tiara"` },
    { cls: "c-dim", text: "" },
    { cls: "c-log", text: "── 15/15 examples passed ──" }
  ];

  document.getElementById("console-out").innerHTML =
    lines.map(l => `<span class="${l.cls}">${l.text}</span>`).join("\n");
}
