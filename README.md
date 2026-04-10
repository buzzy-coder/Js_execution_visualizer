# 🧠 JavaScript Execution Visualizer

An interactive web-based tool that simulates how JavaScript executes code internally, focusing on the **Call Stack**, **Event Loop**, **Microtask Queue**, and **Callback Queue**.

---

## 📸 Demo

![Execution Visualizer](./screenshot.png)

---

## 🚀 Features

- 📌 Step-by-step execution of JavaScript code
- 📊 Visual representation of:
  - Call Stack
  - Microtask Queue (Promises)
  - Callback Queue (setTimeout)
- ⚡ Event Loop simulation with correct priority handling
- 🎮 Run, Step, and Reset controls
- ⏱ Adjustable execution speed
- 🧪 Preloaded example for quick demonstration

---

## 🎯 Example

### Input:

    console.log("A");

    setTimeout(() => console.log("B"), 0);

    Promise.resolve().then(() => console.log("C"));

    console.log("D");

### Execution Flow:

1. console.log("A") → pushed to Call Stack → executed  
2. setTimeout → callback moved to Callback Queue  
3. Promise.then → moved to Microtask Queue  
4. console.log("D") → executed  
5. Event Loop processes:
   - Microtasks first → C
   - Then Callback Queue → B

### Final Output:

    A
    D
    C
    B

---

## 🏗 Architecture

The system is modular and simulates the JavaScript runtime:

    User Code
       ↓
    Parser (parser.js)
       ↓
    Execution Steps
       ↓
    Execution Engine (engine.js)
       ↓
    State Management (state.js)
       ↓
    UI Renderer (ui.js)

---

### 🔧 System Diagram

          +------------------+
          |   User Input     |
          +------------------+
                    ↓
          +------------------+
          |     Parser       |
          +------------------+
                    ↓
          +------------------+
          | Execution Engine |
          +------------------+
            ↓       ↓
   +------------+  +--------------+
   | Call Stack |  | Task Queues  |
   +------------+  +--------------+
            ↓
       Console Output

---

## 🧠 How It Works

Instead of executing real JavaScript, this project:

1. Parses input code using pattern-based detection  
2. Converts it into a sequence of execution steps  
3. Simulates:
   - Synchronous execution using the Call Stack  
   - Asynchronous scheduling using queues  
4. Implements a custom event loop that:
   - Executes all microtasks first (Promises)
   - Then executes macrotasks (setTimeout)

> ⚡ This project simulates JavaScript execution rather than running actual code, allowing full control over task scheduling and visualization.

---

## 🔍 What This Visualizer Demonstrates

- How the call stack manages synchronous execution  
- How asynchronous tasks are scheduled  
- Difference between microtasks and macrotasks  
- How the event loop prioritizes tasks  
- Internal execution flow of JavaScript  

---

## 💡 Motivation

Understanding JavaScript's event loop and asynchronous behavior is often confusing.  
This project was built to visually demonstrate how execution actually happens internally, making it easier to reason about async code.

---

## 🛠 Tech Stack

- HTML  
- CSS  
- JavaScript (Vanilla JS)  
- ES Modules (modular architecture)

---

## 🎯 Key Learning Outcomes

- Deep understanding of JavaScript execution model  
- Event loop and async behavior  
- Microtask vs macrotask prioritization  
- State-driven UI rendering  
- System design and simulation thinking  

---

## 📌 Future Improvements

- Support for async/await  
- AST-based parsing using tools like Acorn or Babel  
- Smooth animations for event loop visualization  
- Breakpoints and debugging features  
- Support for nested async operations  

---

## 🧑‍💻 Author

**Tanisha Mohapatra**