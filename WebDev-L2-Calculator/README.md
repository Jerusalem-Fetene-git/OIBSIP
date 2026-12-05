# Calculator (OIBSIP Level 2 · Task 1)

A responsive browser-based calculator built with **HTML5, CSS3 (CSS Grid), and Vanilla JavaScript** without using `eval()`.

## Features

- Numeric keypad (`0–9`), decimal point (`.`), and basic arithmetic operators (`+`, `-`, `×`, `÷`).
- **Operator Chaining:** Supports sequential expressions (e.g., `5 + 3 × 2`) with standard order of operations and post-result chaining.
- **Division-by-Zero Protection:** Displays `Error: Cannot divide by 0` instead of crashing or returning `Infinity`.
- **Clear (`C`) & Backspace (`DEL`)** controls plus full keyboard support.
- **No `eval()` & No Inline `onclick`:** Custom expression evaluator using `parseFloat()`, `switch` statements, and `addEventListener()`.

## How to Run

Open `index.html` in any modern web browser.