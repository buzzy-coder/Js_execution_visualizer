// ui.js

import { state } from "./state.js";

export function updateUI() {
  const stackDiv = document.getElementById("callStack");
  const consoleDiv = document.getElementById("console");
  const callbackDiv = document.getElementById("callbackQueue");
  const microtaskDiv = document.getElementById("microtaskQueue");

  stackDiv.innerHTML = "";
  consoleDiv.innerHTML = "";
  callbackDiv.innerHTML = "";
  microtaskDiv.innerHTML = "";

  // Stack
  state.callStack.forEach((item, index) => {
    const el = document.createElement("div");
    el.innerText = item;
    el.classList.add("stack-item");

    if (index === state.callStack.length - 1) {
      el.classList.add("active");
    }

    stackDiv.appendChild(el);
  });

  // Console
  state.console.forEach(item => {
    const el = document.createElement("div");
    el.innerText = item;
    consoleDiv.appendChild(el);
  });

  // Callback Queue
  state.callbackQueue.forEach(item => {
    const el = document.createElement("div");
    el.innerText = item;
    el.classList.add("callback-item");
    callbackDiv.appendChild(el);
  });

  // Microtask Queue
  state.microtaskQueue.forEach(item => {
    const el = document.createElement("div");
    el.innerText = item;
    el.classList.add("microtask-item");
    microtaskDiv.appendChild(el);
  });
}