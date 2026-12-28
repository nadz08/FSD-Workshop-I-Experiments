# Experiment 1: Node.js Event-Driven Programming and Event Loop

- **Course Outcome:** CO1
- **Knowledge Level:** K2
- **Curriculum Exp. No.:** 1

## Aim

Create a custom `EventEmitter` that triggers `"greet"` or `"exit"`, simulate DOM-like event handling in Node.js using the built-in `events` module, and visualize the event loop using `setTimeout()`, `setImmediate()`, and `process.nextTick()`.

## Objectives

- Explain event-driven programming and event emitters.
- Register and invoke custom event listeners.
- Distinguish synchronous code, `process.nextTick`, timers (`setTimeout`), and immediate callbacks (`setImmediate`).

## Files

- `event-demo.js` — Main Node.js program demonstrating custom events, DOM-like click listeners, and event loop ordering.
- `package.json` — Node.js project configuration (`npm start` runs `node event-demo.js`).

## Steps to Run

1. Open a terminal in the `Experiment-01-Event-Loop` folder:
   ```bash
   cd Experiment-01-Event-Loop
   ```
2. Run the program:
   ```bash
   node event-demo.js
   ```
   *(Or use `npm start`.)*
3. Run the program multiple times and observe which ordering is guaranteed and which may vary.

## Actual Output

```text
Hello, Student!
Exit event received with code 0.
Listener 1: button clicked
Listener 2: update interface
1. Synchronous start
5. Synchronous end
2. process.nextTick callback
3. setTimeout callback
4. setImmediate callback
```

Output screenshot: [`../output/Experiment-01.png`](../output/Experiment-01.png)

## Observations & Verification

- The `greet` and `exit` custom events execute synchronously in the order they are emitted, followed by both `click` listeners attached to the simulated `button` emitter.
- `"1. Synchronous start"` and `"5. Synchronous end"` are always printed before any queued asynchronous callbacks.
- `process.nextTick()` callbacks always run immediately after the current synchronous operation completes, before the event loop continues to the timers (`setTimeout`) or check (`setImmediate`) phases.
- When scheduled from the main module, the relative order of `setTimeout(..., 0)` and `setImmediate()` is **not guaranteed** and may vary between runs depending on system timer scheduling.

## Result

Successfully demonstrated event-driven programming using Node.js `EventEmitter` (custom events and DOM-like multi-listener event handling) and visualized the execution order of synchronous code, `process.nextTick()`, `setTimeout(0)`, and `setImmediate()` in the Node.js event loop.
