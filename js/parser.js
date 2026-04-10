// parser.js

export function parseCode(code) {
  const lines = code.split("\n");
  const parsedSteps = [];

  lines.forEach(line => {
    line = line.trim();

    // Promise (highest priority)
    if (line.includes("Promise")) {
      const match = line.match(/console\.log\("(.+?)"\)/);
      if (match) {
        parsedSteps.push({
          type: "enqueue_microtask",
          value: match[1]
        });
      }
      return;
    }

    // setTimeout
    if (line.includes("setTimeout")) {
      const match = line.match(/console\.log\("(.+?)"\)/);
      if (match) {
        parsedSteps.push({
          type: "enqueue_callback",
          value: match[1]
        });
      }
      return;
    }

    // console.log
    const match = line.match(/console\.log\("(.+?)"\)/);
    if (match) {
      parsedSteps.push({ type: "push", value: "console.log()" });
      parsedSteps.push({ type: "log", value: match[1] });
      parsedSteps.push({ type: "pop" });
    }
  });

  return parsedSteps;
}