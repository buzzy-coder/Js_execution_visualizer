// state.js

export const state = {
  callStack: [],
  console: [],
  callbackQueue: [],
  microtaskQueue: []
};

export let steps = [];
export let currentStep = 0;
export let isInitialized = false;