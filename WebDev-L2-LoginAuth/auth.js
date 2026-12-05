(() => {
    const USERS_KEY = "oibsip_auth_users_v1";
    const SESSION_KEY = "oibsip_auth_session_v1";

    function getUsers() {
        try {
            const raw = localStorage.getItem(USERS_KEY);
            const parsed = raw ? JSON.parse(raw) : [];
            return Array.isArray(parsed) ? parsed : [];
        } catch (error) {
            console.error("Error reading users:", error);
            return [];
        }
    }

    function saveUsers(users) {
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
    }

    function getSession() {
        try {
            const raw = localStorage.getItem(SESSION_KEY);
            return raw ? JSON.parse(raw) : null;
        } catch (error) {
            console.error("Error reading session:", error);
            return null;
        }
    }

    function setSession(session) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }

    function clearSession() {
        localStorage.removeItem(SESSION_KEY);
    }

    function generateSalt() {
        const bytes = new Uint8Array(16);
        if (window.crypto && typeof window.crypto.getRandomValues === "function") {
            window.crypto.getRandomValues(bytes);
        } else {
            for (let i = 0; i < bytes.length; i += 1) {
                bytes[i] = Math.floor(Math.random() * 256);
            }
        }
        return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    }

    // Pure-JS SHA-256 fallback for file:// contexts where crypto.subtle is restricted
    function sha256Fallback(message) {
        function rightRotate(value, amount) {
            return (value >>> amount) | (value << (32 - amount));
        }

        const mathPow = Math.pow;
        const maxWord = mathPow(2, 32);
        const words = [];
        const bytes = new TextEncoder().encode(message);
        const bitLength = bytes.length * 8;

        const hash = [];
        const k = [];
        let primeCounter = 0;
        const isComposite = {};

        for (let candidate = 2; primeCounter < 64; candidate += 1) {
            if (!isComposite[candidate]) {
                for (let i = 0; i < 313; i += candidate) {
                    isComposite[i] = candidate;
                }
                hash[primeCounter] = (mathPow(candidate, 0.5) * maxWord) | 0;
                k[primeCounter] = (mathPow(candidate, 1 / 3) * maxWord) | 0;
                primeCounter += 1;
            }
        }

        const padded = Array.from(bytes);
        padded.push(0x80);
        while ((padded.length + 8) % 64 !== 0) {
            padded.push(0);
        }

        const highBits = Math.floor(bitLength / maxWord);
        const lowBits = bitLength >>> 0;
        for (let shift = 24; shift >= 0; shift -= 8) {
            padded.push((highBits >>> shift) & 0xff);
        }
        for (let shift = 24; shift >= 0; shift -= 8) {
            padded.push((lowBits >>> shift) & 0xff);
        }

        for (let i = 0; i < padded.length; i += 4) {
            words.push(
                (padded[i] << 24) |
                    (padded[i + 1] << 16) |
                    (padded[i + 2] << 8) |
                    padded[i + 3]
            );
        }

        for (let j = 0; j < words.length; j += 16) {
            const w = words.slice(j, j + 16);
            const oldHash = hash.slice(0, 8);

            for (let i = 16; i < 64; i += 1) {
                const s0 =
                    rightRotate(w[i - 15], 7) ^
                    rightRotate(w[i - 15], 18) ^
                    (w[i - 15] >>> 3);
                const s1 =
                    rightRotate(w[i - 2], 17) ^
                    rightRotate(w[i - 2], 19) ^
                    (w[i - 2] >>> 10);
                w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
            }

            let [a, b, c, d, e, f, g, h] = hash;

            for (let i = 0; i < 64; i += 1) {
                const S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
                const ch = (e & f) ^ (~e & g);
                const temp1 = (h + S1 + ch + k[i] + w[i]) | 0;
                const S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
                const maj = (a & b) ^ (a & c) ^ (b & c);
                const temp2 = (S0 + maj) | 0;

                h = g;
                g = f;
                f = e;
                e = (d + temp1) | 0;
                d = c;
                c = b;
                b = a;
                a = (temp1 + temp2) | 0;
            }

            const locals = [a, b, c, d, e, f, g, h];
            for (let i = 0; i < 8; i += 1) {
                hash[i] = (oldHash[i] + locals[i]) | 0;
            }
        }

        return hash
            .slice(0, 8)
            .map((val) => (val >>> 0).toString(16).padStart(8, "0"))
            .join("");
    }

    async function hashPassword(password, salt) {
        const input = `${salt}:${password}`;
        if (window.crypto && window.crypto.subtle) {
            const encoded = new TextEncoder().encode(input);
            const buffer = await window.crypto.subtle.digest("SHA-256", encoded);
            return Array.from(new Uint8Array(buffer))
                .map((b) => b.toString(16).padStart(2, "0"))
                .join("");
        }
        return sha256Fallback(input);
    }

    function showAlert(element, message, type) {
        if (!element) return;
        element.textContent = message;
        element.className = `alert ${type === "success" ? "is-success" : "is-error"}`;
    }

    function setupPasswordToggles() {
        document.querySelectorAll(".toggle-password").forEach((btn) => {
            btn.addEventListener("click", () => {
                const target = document.getElementById(btn.dataset.target);
                if (!target) return;
                const isHidden = target.type === "password";
                target.type = isHidden ? "text" : "password";
                btn.textContent = isHidden ? "Hide" : "Show";
            });
        });
    }

    function initRegisterPage() {
        const existingSession = getSession();
        if (existingSession && existingSession.identifier) {
            window.location.replace("dashboard.html");
            return;
        }

        const form = document.getElementById("register-form");
        const identifierInput = document.getElementById("reg-identifier");
        const passwordInput = document.getElementById("reg-password");
        const alertBox = document.getElementById("register-alert");
        const ruleLength = document.getElementById("rule-length");
        const ruleNumber = document.getElementById("rule-number");

        function updateRules(pwd) {
            const hasLength = pwd.length >= 8;
            const hasNumber = /\d/.test(pwd);
            ruleLength.classList.toggle("is-valid", hasLength);
            ruleNumber.classList.toggle("is-valid", hasNumber);
            return hasLength && hasNumber;
        }

        passwordInput.addEventListener("input", () => {
            updateRules(passwordInput.value);
        });

        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            const identifier = identifierInput.value.trim();
            const password = passwordInput.value;

            if (!identifier || !password) {
                showAlert(alertBox, "Please fill in both username/email and password.", "error");
                return;
            }

            if (!updateRules(password)) {
                showAlert(
                    alertBox,
                    "Password must be at least 8 characters long and include at least 1 number.",
                    "error"
                );
                return;
            }

            const users = getUsers();
            const duplicate = users.some(
                (user) => user.identifierNormalized === identifier.toLowerCase()
            );

            if (duplicate) {
                showAlert(
                    alertBox,
                    "An account with this username or email already exists. Please login instead.",
                    "error"
                );
                return;
            }

            const salt = generateSalt();
            const passwordHash = await hashPassword(password, salt);

            users.push({
                identifier,
                identifierNormalized: identifier.toLowerCase(),
                salt,
                passwordHash,
                createdAt: new Date().toISOString(),
            });

            saveUsers(users);
            showAlert(alertBox, "Registration successful! Redirecting to login...", "success");
            form.reset();
            updateRules("");

            setTimeout(() => {
                window.location.href = "index.html?registered=1";
            }, 900);
        });
    }

    function initLoginPage() {
        const existingSession = getSession();
        if (existingSession && existingSession.identifier) {
            window.location.replace("dashboard.html");
            return;
        }

        const form = document.getElementById("login-form");
        const identifierInput = document.getElementById("login-identifier");
        const passwordInput = document.getElementById("login-password");
        const alertBox = document.getElementById("login-alert");

        const params = new URLSearchParams(window.location.search);
        if (params.get("registered") === "1") {
            showAlert(alertBox, "Account created! Please sign in below.", "success");
        }

        form.addEventListener("submit", async (event) => {
            event.preventDefault();
            const identifier = identifierInput.value.trim();
            const password = passwordInput.value;

            if (!identifier || !password) {
                showAlert(alertBox, "Please enter both your username/email and password.", "error");
                return;
            }

            const users = getUsers();
            const matchedUser = users.find(
                (user) => user.identifierNormalized === identifier.toLowerCase()
            );

            // Keep error identical whether username or password failed
            const genericError = "Invalid username/email or password. Please try again.";

            if (!matchedUser) {
                showAlert(alertBox, genericError, "error");
                return;
            }

            const computedHash = await hashPassword(password, matchedUser.salt);
            if (computedHash !== matchedUser.passwordHash) {
                showAlert(alertBox, genericError, "error");
                return;
            }

            setSession({
                identifier: matchedUser.identifier,
                createdAt: matchedUser.createdAt,
                hashPrefix: matchedUser.passwordHash.slice(0, 16),
                loginAt: new Date().toISOString(),
            });

            window.location.href = "dashboard.html";
        });
    }

    function initDashboardPage() {
        const session = getSession();
        if (!session || !session.identifier) {
            window.location.replace("index.html");
            return;
        }

        const userHeading = document.getElementById("user-identifier");
        const detailIdentifier = document.getElementById("detail-identifier");
        const detailLoginTime = document.getElementById("detail-login-time");
        const detailCreatedAt = document.getElementById("detail-created-at");
        const detailHashPrefix = document.getElementById("detail-hash-prefix");
        const logoutBtn = document.getElementById("logout-btn");

        userHeading.textContent = session.identifier;
        detailIdentifier.textContent = session.identifier;
        detailLoginTime.textContent = new Date(session.loginAt).toLocaleString();
        detailCreatedAt.textContent = new Date(session.createdAt).toLocaleString();
        detailHashPrefix.textContent = `${session.hashPrefix}…`;

        logoutBtn.addEventListener("click", () => {
            clearSession();
            window.location.replace("index.html");
        });
    }

    setupPasswordToggles();

    const page = document.body.dataset.page;
    if (page === "register") {
        initRegisterPage();
    } else if (page === "login") {
        initLoginPage();
    } else if (page === "dashboard") {
        initDashboardPage();
    }
})();