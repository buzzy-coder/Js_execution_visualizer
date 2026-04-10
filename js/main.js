// main.js

import { state } from "./state.js";
import { parseCode } from "./parser.js";
import { runStep } from "./engine.js";
import { updateUI } from "./ui.js";

let context = {
    steps: [],
    currentStep: 0,
    isInitialized: false,

    initializeExecution() {
        const code = document.getElementById("codeInput").value;

        this.steps = parseCode(code);
        this.currentStep = 0;

        state.callStack = ["global()"];
        state.console = [];
        state.callbackQueue = [];
        state.microtaskQueue = [];

        this.isInitialized = true;
        updateUI();
    }
};

window.runStep = () => runStep(context);

window.runAll = () => {
    context.initializeExecution();

    const speed = document.getElementById("speedControl").value;

    const interval = setInterval(() => {
        if (context.currentStep >= context.steps.length) {
            clearInterval(interval);
            return;
        }
        runStep(context);
    }, speed);
};

window.reset = () => {
    context.steps = [];
    context.currentStep = 0;
    context.isInitialized = false;

    state.callStack = [];
    state.console = [];
    state.callbackQueue = [];
    state.microtaskQueue = [];

    updateUI();
};

window.onload = () => {
    context.initializeExecution();
};

window.loadExample = function () {
    const example = `console.log("A");

    setTimeout(() => console.log("B"), 0);

    Promise.resolve().then(() => console.log("C"));

    console.log("D");`;

    document.getElementById("codeInput").value = example;

    // reset and reinitialize
    context.steps = [];
    context.currentStep = 0;
    context.isInitialized = false;

    state.callStack = [];
    state.console = [];
    state.callbackQueue = [];
    state.microtaskQueue = [];

    updateUI();
};