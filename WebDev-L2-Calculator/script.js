(() => {
    const expressionDisplay = document.getElementById("expression-display");
    const mainDisplay = document.getElementById("main-display");

    const digitButtons = document.querySelectorAll("[data-digit]");
    const operatorButtons = document.querySelectorAll("[data-operator]");
    const decimalButton = document.querySelector('[data-action="decimal"]');
    const equalsButton = document.querySelector('[data-action="equals"]');
    const clearButton = document.querySelector('[data-action="clear"]');
    const backspaceButton = document.querySelector('[data-action="backspace"]');

    const OPERATORS = new Set(["+", "-", "*", "/"]);
    const OPERATOR_SYMBOLS = {
        "+": "+",
        "-": "-",
        "*": "×",
        "/": "÷",
    };

    let tokens = ["0"];
    let historyPreview = "";
    let errorMessage = "";
    let justEvaluated = false;

    function isOperator(token) {
        return OPERATORS.has(token);
    }

    function formatExpression(tokenList) {
        return tokenList
            .map((token) => (isOperator(token) ? OPERATOR_SYMBOLS[token] : token))
            .join(" ");
    }

    function formatNumberResult(value) {
        if (!Number.isFinite(value)) {
            return null;
        }
        const cleaned = Number(value.toPrecision(12));
        return String(cleaned);
    }

    function updateDisplay() {
        if (errorMessage) {
            mainDisplay.textContent = errorMessage;
            mainDisplay.classList.add("is-error");
            expressionDisplay.textContent = historyPreview;
            return;
        }

        mainDisplay.classList.remove("is-error");
        expressionDisplay.textContent = historyPreview;
        mainDisplay.textContent = formatExpression(tokens);
    }

    function handleDigit(digit) {
        if (errorMessage) {
            tokens = [digit];
            historyPreview = "";
            errorMessage = "";
            justEvaluated = false;
            updateDisplay();
            return;
        }

        if (justEvaluated) {
            tokens = [digit];
            historyPreview = "";
            justEvaluated = false;
            updateDisplay();
            return;
        }

        const lastIndex = tokens.length - 1;
        const lastToken = tokens[lastIndex];

        if (isOperator(lastToken)) {
            tokens.push(digit);
        } else if (lastToken === "0") {
            tokens[lastIndex] = digit;
        } else if (lastToken.length < 16) {
            tokens[lastIndex] = lastToken + digit;
        }

        updateDisplay();
    }

    function handleDecimal() {
        if (errorMessage || justEvaluated) {
            tokens = ["0."];
            historyPreview = "";
            errorMessage = "";
            justEvaluated = false;
            updateDisplay();
            return;
        }

        const lastIndex = tokens.length - 1;
        const lastToken = tokens[lastIndex];

        if (isOperator(lastToken)) {
            tokens.push("0.");
        } else if (!lastToken.includes(".")) {
            tokens[lastIndex] = `${lastToken}.`;
        }

        updateDisplay();
    }

    function handleOperator(operator) {
        if (errorMessage) {
            return;
        }

        if (justEvaluated) {
            historyPreview = "";
            justEvaluated = false;
        }

        const lastIndex = tokens.length - 1;
        const lastToken = tokens[lastIndex];

        if (isOperator(lastToken)) {
            tokens[lastIndex] = operator;
        } else {
            if (lastToken.endsWith(".")) {
                tokens[lastIndex] = lastToken.slice(0, -1) || "0";
            }
            tokens.push(operator);
        }

        updateDisplay();
    }

    function handleClear() {
        tokens = ["0"];
        historyPreview = "";
        errorMessage = "";
        justEvaluated = false;
        updateDisplay();
    }

    function handleBackspace() {
        if (errorMessage) {
            handleClear();
            return;
        }

        justEvaluated = false;
        historyPreview = "";

        const lastIndex = tokens.length - 1;
        const lastToken = tokens[lastIndex];

        if (isOperator(lastToken)) {
            tokens.pop();
        } else {
            const shortened = lastToken.slice(0, -1);
            if (shortened === "" || shortened === "-") {
                tokens.pop();
            } else {
                tokens[lastIndex] = shortened;
            }
        }

        if (tokens.length === 0) {
            tokens = ["0"];
        }

        updateDisplay();
    }

    function applyOperation(left, operator, right) {
        switch (operator) {
            case "+":
                return { ok: true, value: left + right };
            case "-":
                return { ok: true, value: left - right };
            case "*":
                return { ok: true, value: left * right };
            case "/":
                if (right === 0) {
                    return { ok: false, error: "Error: Cannot divide by 0" };
                }
                return { ok: true, value: left / right };
            default:
                return { ok: false, error: "Error: Invalid operator" };
        }
    }

    // Evaluates chained expressions with standard precedence (* and / before + and -) without eval()
    function evaluateTokens(rawTokens) {
        const working = [...rawTokens];
        if (isOperator(working[working.length - 1])) {
            working.pop();
        }

        if (working.length === 0) {
            return { ok: true, value: 0 };
        }

        // Pass 1: Multiplication and Division
        const firstPass = [parseFloat(working[0])];
        for (let i = 1; i < working.length; i += 2) {
            const op = working[i];
            const nextNum = parseFloat(working[i + 1]);

            if (Number.isNaN(nextNum)) {
                return { ok: false, error: "Error: Invalid number" };
            }

            if (op === "*" || op === "/") {
                const prevNum = firstPass.pop();
                const result = applyOperation(prevNum, op, nextNum);
                if (!result.ok) {
                    return result;
                }
                firstPass.push(result.value);
            } else {
                firstPass.push(op, nextNum);
            }
        }

        // Pass 2: Addition and Subtraction
        let finalValue = firstPass[0];
        for (let i = 1; i < firstPass.length; i += 2) {
            const op = firstPass[i];
            const nextNum = firstPass[i + 1];
            const result = applyOperation(finalValue, op, nextNum);
            if (!result.ok) {
                return result;
            }
            finalValue = result.value;
        }

        return { ok: true, value: finalValue };
    }

    function handleEquals() {
        if (errorMessage) {
            return;
        }

        const evaluable = [...tokens];
        if (isOperator(evaluable[evaluable.length - 1])) {
            evaluable.pop();
        }

        const expressionLabel = `${formatExpression(evaluable)} =`;
        const result = evaluateTokens(evaluable);

        if (!result.ok) {
            historyPreview = expressionLabel;
            errorMessage = result.error;
            updateDisplay();
            return;
        }

        const formatted = formatNumberResult(result.value);
        if (formatted === null) {
            historyPreview = expressionLabel;
            errorMessage = "Error: Result out of range";
            updateDisplay();
            return;
        }

        historyPreview = expressionLabel;
        tokens = [formatted];
        justEvaluated = true;
        updateDisplay();
    }

    // Attach Event Listeners to All Buttons
    digitButtons.forEach((button) => {
        button.addEventListener("click", () => handleDigit(button.dataset.digit));
    });

    operatorButtons.forEach((button) => {
        button.addEventListener("click", () => handleOperator(button.dataset.operator));
    });

    decimalButton.addEventListener("click", handleDecimal);
    equalsButton.addEventListener("click", handleEquals);
    clearButton.addEventListener("click", handleClear);
    backspaceButton.addEventListener("click", handleBackspace);

    // Keyboard Support
    document.addEventListener("keydown", (event) => {
        const { key } = event;
        if (key >= "0" && key <= "9") {
            handleDigit(key);
        } else if (key === ".") {
            handleDecimal();
        } else if (OPERATORS.has(key)) {
            event.preventDefault();
            handleOperator(key);
        } else if (key === "Enter" || key === "=") {
            event.preventDefault();
            handleEquals();
        } else if (key === "Backspace") {
            event.preventDefault();
            handleBackspace();
        } else if (key === "Escape" || key.toLowerCase() === "c") {
            handleClear();
        }
    });

    updateDisplay();
})();