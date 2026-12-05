# Login Authentication System (OIBSIP Level 2 · Task 4)

A client-side authentication system featuring registration, credential validation, salted SHA-256 password hashing, and a protected dashboard route built with **HTML5, CSS3, and Vanilla JavaScript**.

## Features

- **Registration (`register.html`):** Username/email & password fields with a **Register** button, duplicate account check, and password rules (minimum 8 characters + at least 1 number).
- **Login (`index.html`):** Credential validation with generic error messaging that never reveals which field is incorrect.
- **Protected Dashboard (`dashboard.html`):** Redirects unauthenticated visitors back to `index.html` immediately if accessed without an active session.
- **Logout:** Clears active session storage and redirects to `index.html`.
- **No Plain-Text Passwords:** Uses per-user random cryptographic salts and **SHA-256** hashing (`crypto.subtle` with a pure-JS SHA-256 fallback).

## How to Run

Open `index.html` in any modern web browser.