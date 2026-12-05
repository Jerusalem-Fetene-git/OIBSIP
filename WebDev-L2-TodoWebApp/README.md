# TaskFlow — To-Do Web App (OIBSIP Level 2 · Task 3)

An interactive, responsive To-Do list web application built with **HTML5, CSS3, and Vanilla JavaScript** for the **Oasis Infobyte Student Internship Program (OIBSIP)**.

## Features

- **Add Tasks:** Create new tasks using the input field and **Add Task** button (with empty-input validation).
- **Separate Lists:** Automatically organizes tasks into **Pending Tasks** and **Completed Tasks**.
- **Mark Complete Toggle:** Move tasks between Pending and Completed lists with one click.
- **Inline Editing:** Edit any task directly inline with **Save**, **Cancel**, `Enter` (save), and `Escape` (cancel) support.
- **Permanent Deletion:** Remove tasks permanently from either list.
- **Live Task Counters:** Displays `"X pending"` and `"Y completed"` badges above each list.
- **Timestamps (Bonus):** Records and displays `Added`, `Edited`, and `Completed` timestamps on each task.
- **Persistent Storage (Bonus):** Saves all tasks in `localStorage` so data persists across page reloads.
- **Empty State Messaging:** Displays helpful empty-state prompts when either list has zero tasks.
- **Responsive & Accessible:** Adapts cleanly to desktop and mobile viewports with semantic HTML and ARIA labels.

## Tech Stack

- **HTML5** — Semantic structure
- **CSS3** — CSS Grid, Flexbox, custom properties, responsive layout
- **JavaScript (ES6+)** — DOM manipulation, event listeners, `localStorage` persistence

## Project Structure

```text
WebDev-L2-TodoWebApp/
+-- index.html
+-- style.css
+-- script.js
+-- README.md
+-- screenshots/