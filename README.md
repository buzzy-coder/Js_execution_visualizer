# 🧠 JavaScript Execution Visualizer

An interactive web-based simulator that demonstrates how JavaScript executes code internally, including the **Call Stack**, **Event Loop**, **Microtask Queue (Promises)**, and **Callback Queue (setTimeout)**.

This project focuses on **visualizing execution flow step-by-step**, helping developers understand asynchronous behavior in JavaScript.

---

## 📸 Demo

> Add your screenshot or GIF here

![Execution Visualizer](Screenshot.png)

---

## 🚀 Features

- Step-by-step simulation of JavaScript execution  
- Visual representation of:
  - Call Stack  
  - Microtask Queue (Promises)  
  - Callback Queue (setTimeout)  
- Event Loop simulation with correct priority handling  
- Run, Step, and Reset controls  
- Adjustable execution speed  
- Preloaded example for quick demonstration  

---

## 🎯 Example

### Input

    console.log("A");

    setTimeout(() => console.log("B"), 0);

    Promise.resolve().then(() => console.log("C"));

    console.log("D");

### Execution Flow

1. `console.log("A")` executes immediately (Call Stack)  
2. `setTimeout` schedules callback → Callback Queue  
3. `Promise.then` schedules task → Microtask Queue  
4. `console.log("D")` executes  
5. Event Loop processes:
   - Microtasks first → `C`  
   - Then Callback Queue → `B`  

### Final Output

    A
    D
    C
    B

---

## 🏗 Architecture

The project is structured using modular design:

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

## 🧠 How It Works

This project **simulates JavaScript execution instead of running actual code**.

- The input code is parsed using pattern-based detection  
- It is converted into structured execution steps  
- A custom execution engine processes these steps  
- The event loop ensures:
  - All microtasks execute before macrotasks  
  - Proper ordering of asynchronous operations  

---

## 🔍 What This Visualizer Demonstrates

- Call stack behavior in synchronous execution  
- Scheduling of asynchronous tasks  
- Difference between microtasks and macrotasks  
- Event loop decision-making process  
- Internal execution order of JavaScript  

---

## 💡 Motivation

JavaScript’s event loop and asynchronous behavior are often difficult to understand conceptually.  
This project provides a **visual and interactive way** to observe how execution actually happens internally.

---

## 🛠 Tech Stack

- HTML  
- CSS  
- JavaScript (Vanilla JS)  
- ES Modules  

---

## 🎯 Key Learnings

- Deep understanding of JavaScript execution model  
- Event loop and async behavior  
- Microtask vs macrotask prioritization  
- State-driven UI rendering  
- Designing a simulation engine  

---

## 📌 Future Improvements

- Support for async/await  
- AST-based parsing (Acorn/Babel)  
- Smooth animations for transitions  
- Breakpoints and debugging features  
- Support for nested async operations  

---

## 🧑‍💻 Author

**Tanisha Mohapatra**

---

## 📜 License

This project is licensed under the MIT License.
