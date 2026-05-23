# JavaScript Destructuring Lab

A hands-on lab covering all forms of JavaScript destructuring: arrays, objects, advanced patterns, and function parameters.

---

## 📁 Project Structure

```
js-destructuring-lab/
├── index.html    ← Interactive demo with runnable examples per step
└── script.js     ← All destructuring examples + test runner
```

---

## 📚 Steps Covered

### Step 2 — Array Destructuring

```js
// Basic
const [first, second, third] = ["red", "green", "blue"];

// Skip elements
const [a, , b, , c] = [10, 20, 30, 40, 50]; // → 10, 30, 50

// Rest operator
const [favorite, ...others] = ["apple", "banana", "mango"];

// Swap variables
let x = 1, y = 2;
[x, y] = [y, x]; // → x=2, y=1
```

### Step 3 — Object Destructuring

```js
// Basic
const { name, age, major } = student;

// Rename variable
const { title: productName, price: cost } = product;

// Default value for missing key
const { host, port, timeout = 5000 } = config;
```

### Step 4 — Advanced Destructuring

```js
// Nested object
const { name, address: { city, zip } } = employee;

// Nested array
const [[r1c1, r1c2], [r2c1]] = matrix;

// Object containing array
const { title, scores: [first, second] } = course;

// Rename + default combined
const { username: uname, role: userRole = "guest" } = user;
```

### Step 5 — Destructuring in Function Parameters

```js
// Object parameter
function display({ name, age }) {
  console.log(`${name} is ${age} years old`);
}

// With defaults
function createProfile({ name, role = "student", active = true }) { ... }

// Array parameter
function getFirstTwo([first, second]) { ... }

// Nested — real-world order processing
function printOrder({ id, item, qty = 1, customer: { name } }) { ... }
```

---

## 🛠️ How to Run

1. Clone the repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/js-destructuring-lab.git
   cd js-destructuring-lab
   ```

2. Open `index.html` in your browser.

3. Click **"Run All Examples"** or the individual **▶ Run** button on each card.

---

## ✅ All 15 Examples

| # | Type | Pattern | Output |
|---|---|---|---|
| A1 | Array | Basic | `"red" "green" "blue"` |
| A2 | Array | Skip elements | `10 30 50` |
| A3 | Array | Rest `...` | `"apple"` + `["banana","mango","kiwi"]` |
| A4 | Array | Swap | `x=2, y=1` |
| O1 | Object | Basic | `"Tiara" 20 "Computer Science"` |
| O2 | Object | Rename | `productName="Laptop"` |
| O3 | Object | Default | `timeout=5000` |
| V1 | Advanced | Nested object | `"Budi" "Jakarta" "10110"` |
| V2 | Advanced | Nested array | `1 2 / 3` |
| V3 | Advanced | Object + array | `"Web Dev" 88 92` |
| V4 | Advanced | Rename + default | `"tiara99" "guest"` |
| F1 | Function | Object param | `"Tiara is 20 years old"` |
| F2 | Function | Defaults | `"Tiara | student | active: true"` |
| F3 | Function | Array param | `"First: Monday, Second: Tuesday"` |
| F4 | Function | Nested + default | `"Order #42: 2x Laptop for Tiara"` |

---

## 👤 Author

**Tiara**  
JavaScript Destructuring Lab — Submission
