// engine.js

import { state, steps, currentStep } from "./state.js";
import { updateUI } from "./ui.js";

export function runStep(context) {
  if (!context.isInitialized) {
    context.initializeExecution();
  }

  if (context.currentStep >= context.steps.length) return;

  const step = context.steps[context.currentStep];

  document.getElementById("currentStepLabel").innerText =
    "Executing: " + step.type;

  switch (step.type) {
    case "push":
      state.callStack.push(step.value);
      break;

    case "pop":
      state.callStack.pop();
      break;

    case "log":
      state.console.push(step.value);
      break;

    case "enqueue_callback":
      state.callbackQueue.push(step.value);
      break;

    case "enqueue_microtask":
      state.microtaskQueue.push(step.value);
      break;
  }

  context.currentStep++;
  eventLoopTick(context);
  updateUI();
}

export function eventLoopTick(context) {
  if (context.currentStep >= context.steps.length) {

    // Microtasks first
    while (state.microtaskQueue.length > 0) {
      const task = state.microtaskQueue.shift();

      state.callStack.push("microtask()");
      state.console.push(task);
      state.callStack.pop();
    }

    // Then callback
    if (state.callbackQueue.length > 0) {
      const task = state.callbackQueue.shift();

      state.callStack.push("callback()");
      state.console.push(task);
      state.callStack.pop();
    }
  }
}