# Oasis Infobyte SIP — Web Development & Designing (Level 2)

This repository contains my completed projects for the **Oasis Infobyte Student Internship Program (OIBSIP)** under the **Web Development & Designing** track (**Level 2**).

> *"Learning is the only thing the mind never exhausts, never fears, and never regrets."* — Leonardo da Vinci

---

## Table of Contents

- [Repository Structure](#repository-structure)
- [Tech Stack](#tech-stack)
- [Completed Tasks Overview](#completed-tasks-overview)
    - [Task 1 · Calculator](#task-1--calculator)
    - [Task 2 · Tribute Page](#task-2--tribute-page)
    - [Task 3 · To-Do Web App](#task-3--to-do-web-app)
    - [Task 4 · Login Authentication System](#task-4--login-authentication-system)
- [Getting Started Locally](#getting-started-locally)
- [Screenshots & Demo Videos](#screenshots--demo-videos)
- [Author & Submission Links](#author--submission-links)

---

## Repository Structure

```text
OIBSIP/
+-- README.md
+-- WebDev-L2-Calculator/
¦   +-- index.html
¦   +-- style.css
¦   +-- script.js
¦   +-- README.md
¦   +-- screenshots/
+-- WebDev-L2-TributePage/
¦   +-- index.html
¦   +-- style.css
¦   +-- README.md
¦   +-- screenshots/
+-- WebDev-L2-TodoWebApp/
¦   +-- index.html
¦   +-- style.css
¦   +-- script.js
¦   +-- README.md
¦   +-- screenshots/
+-- WebDev-L2-LoginAuth/
        +-- index.html
        +-- register.html
        +-- dashboard.html
        +-- style.css
        +-- auth.js
        +-- README.md
        +-- screenshots/
```
## Tech Stack

- **HTML5:** Semantic structure, accessible landmarks, forms, and ARIA live regions
- **CSS3:** CSS Grid, Flexbox, custom properties, responsive media queries, and typography pairing
- **JavaScript (Vanilla ES6+):** DOM manipulation, `addEventListener()` architecture, `localStorage` persistence, custom expression parsing, and cryptographic hashing (`crypto.subtle` SHA-256 with pure-JS fallback)

---

## Completed Tasks Overview

| Task | Project Title | Folder | Core Technologies | Status |
| :--- | :--- | :--- | :--- | :---: |
| Level 2 · Task 1 | Calculator | [`WebDev-L2-Calculator/`](./WebDev-L2-Calculator/) | HTML5, CSS3 (Grid), Vanilla JS | ? Complete |
| Level 2 · Task 2 | Tribute Page (Ada Lovelace) | [`WebDev-L2-TributePage/`](./WebDev-L2-TributePage/) | HTML5, CSS3, Google Fonts | ? Complete |
| Level 2 · Task 3 | TaskFlow To-Do Web App | [`WebDev-L2-TodoWebApp/`](./WebDev-L2-TodoWebApp/) | HTML5, CSS3, Vanilla JS, `localStorage` | ? Complete |
| Level 2 · Task 4 | Login Authentication System | [`WebDev-L2-LoginAuth/`](./WebDev-L2-LoginAuth/) | HTML5, CSS3, Vanilla JS, SHA-256, `localStorage` | ? Complete |

---

### Task 1 · Calculator

**Folder:** [`WebDev-L2-Calculator/`](./WebDev-L2-Calculator/)

#### Objective
Build a responsive, browser-based arithmetic calculator with a clean button interface and custom expression evaluation logic.

#### Key Features
- **Display Screen:** Dual-line readout showing the previous expression preview and current input/result.
- **Full Keypad (`0–9`, `.`, `+`, `-`, `×`, `÷`, `=`, `C`, `DEL`):** Aligned cleanly using CSS Grid.
- **Custom Evaluator (No `eval()`):** Parses tokens using `parseFloat()` and `switch` statements while respecting operator precedence (`×` and `÷` before `+` and `-`).
- **Operator Chaining:** Supports sequential multi-operator expressions (e.g., `5 + 3 × 2`) and continuing calculations directly from a result.
- **Error & Edge-Case Handling:** Prevents division by zero with a clear error message instead of crashing or displaying `Infinity`.
- **Clean Event Handling & Keyboard Support:** Uses `addEventListener()` exclusively (no inline `onclick` attributes) and supports physical keyboard input (`0-9`, `+`, `-`, `*`, `/`, `.`, `Enter`, `Backspace`, `Escape`).

---

### Task 2 · Tribute Page

**Folder:** [`WebDev-L2-TributePage/`](./WebDev-L2-TributePage/)

#### Objective
Design and build a visually engaging, responsive tribute page honoring Ada Lovelace (1815–1852), pioneer of computer programming.

#### Key Features
- **Hero Header:** Displays subject name, dates, tagline, section navigation links, and a public-domain portrait sourced from Wikimedia Commons.
- **Original Biography:** Four original paragraphs detailing Ada Lovelace’s early education, partnership with Charles Babbage, “Note G” Bernoulli algorithm, and enduring impact on computing.
- **Styled Quote Block:** Highlights her iconic 1843 quote comparing the Analytical Engine to the Jacquard loom.
- **Achievement Timeline:** Semantic ordered list (`<ol>`) rendered as responsive milestone cards spanning 1815 to 1980.
- **Visual Variety & Typography:** Uses distinct background palettes across sections and pairs `Playfair Display` (serif headings & quote) with `Inter` (sans-serif body).
- **Responsive Layout:** Adapts smoothly across desktop, tablet, and mobile viewports.

---

### Task 3 · To-Do Web App

**Folder:** [`WebDev-L2-TodoWebApp/`](./WebDev-L2-TodoWebApp/)

#### Objective
Develop an interactive task manager allowing users to create, edit, complete, and delete tasks separated into Pending and Completed lists.

#### Key Features
- **Add Tasks & Validation:** Input field + **Add Task** button with empty-input validation and immediate addition to **Pending Tasks**.
- **Pending & Completed Lists:** Live `"X pending"` and `"Y completed"` count indicators above each list.
- **Completion Toggle:** **Mark Complete** / **Mark Pending** buttons move tasks seamlessly between lists.
- **Inline Editing:** Edit any task inline with **Save**, **Cancel**, `Enter` (save), and `Escape` (cancel) keyboard shortcuts.
- **Permanent Deletion:** **Delete** button permanently removes tasks from either list.
- **Timestamps (Bonus):** Automatically records and displays `Added`, `Edited`, and `Completed` timestamps on each task.
- **Browser Persistence (Bonus):** Saves tasks automatically in `localStorage` (`oibsip_webdev_l2_todo_tasks_v1`) so data persists across refreshes.
- **Empty State Messaging:** Displays friendly guidance messages whenever either list has zero items.

---

### Task 4 · Login Authentication System

**Folder:** [`WebDev-L2-LoginAuth/`](./WebDev-L2-LoginAuth/)

#### Objective
Implement a client-side authentication workflow with user registration, validation, salted password hashing, protected routing, and logout functionality.

#### Key Features
- **Registration Page (`register.html`):** Username/email and password fields with live password rules (minimum 8 characters, at least 1 number) and case-insensitive duplicate account detection.
- **Login Page (`index.html`):** Validates credentials and displays a generic error message on failure without revealing whether the username or password was incorrect.
- **No Plain-Text Passwords:** Generates a random 16-byte salt per user and hashes passwords with SHA-256 (`window.crypto.subtle` with a pure-JS SHA-256 fallback for `file://` usage).
- **Protected Dashboard (`dashboard.html`):** Checks `localStorage` session state immediately before rendering; unauthenticated access redirects directly to `index.html`.
- **Logout Flow:** **Logout** button clears the active session (`oibsip_auth_session_v1`) while preserving registered user accounts and redirects back to `index.html`.
- **Form Validation & Usability:** Rejects empty submissions and includes show/hide password toggles.

---

## Getting Started Locally

1. **Clone the repository:**
    ```bash
    git clone https://github.com/Jerusalem-Fetene-git/OIBSIP.git
    ```


## Screenshots & Demo Videos

> Replace the placeholders below once you capture screenshots and upload your LinkedIn demo videos.

| Task | Screenshots Folder | Demo Video / LinkedIn Post |
| :--- | :--- | :--- |
| Task 1 · Calculator | [`WebDev-L2-Calculator/screenshots/`](./WebDev-L2-Calculator/screenshots/) | `<Add LinkedIn Post URL>` |
| Task 2 · Tribute Page | [`WebDev-L2-TributePage/screenshots/`](./WebDev-L2-TributePage/screenshots/) | `<Add LinkedIn Post URL>` |
| Task 3 · To-Do Web App | [`WebDev-L2-TodoWebApp/screenshots/`](./WebDev-L2-TodoWebApp/screenshots/) | `<Add LinkedIn Post URL>` |
| Task 4 · Login Auth System | [`WebDev-L2-LoginAuth/screenshots/`](./WebDev-L2-LoginAuth/screenshots/) | `<Add LinkedIn Post URL>` |

---

## Author & Submission Links

- **Intern Name:** `Jerusalem Fetene Mekonnin`
- **Track:** Web Development & Designing (Level 2)
- **GitHub:** `https://github.com/Jerusalem-Fetene-git/OIBSIP`
- **LinkedIn:** `https://www.linkedin.com/in/jerusalem-fetene-mekonnin/`
- **Internship Organization:** [Oasis Infobyte](https://oasisinfobyte.com/) (`#oasisinfobyte`)
```