
const display = document.getElementById("display");
const historyList = document.getElementById("history-list");

let history = [];

function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function deleteLast() {
    if (display.value === "Error") {
        display.value = "";
        return;
    }
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        const expression = display.value;

        if (!expression || !/^[0-9+\-*/%.() ]+$/.test(expression)) {
            throw new Error("Invalid input");
        }

        const result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid result");
        }

        const finalResult = Number(result.toPrecision(12));

        // Add calculation to history
        history.unshift({
            expression: expression,
            result: finalResult
        });

        display.value = finalResult.toString();

        showHistory();

    } catch {
        display.value = "Error";
    }
}

function showHistory() {
    historyList.innerHTML = "";

    if (history.length === 0) {
        historyList.innerHTML =
            '<p class="empty-history">No calculations yet</p>';
        return;
    }

    history.forEach((item, index) => {
        const div = document.createElement("div");

        div.className = "history-item";

        const expression = document.createElement("div");
        expression.textContent = item.expression;

        const result = document.createElement("p");
        result.textContent = "= " + item.result;

        div.appendChild(expression);
        div.appendChild(result);

        div.addEventListener("click", () => {
            display.value = item.result;
        });

        historyList.appendChild(div);
    });
}

function clearHistory() {
    history = [];
    showHistory();
}

// Keyboard support
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if ("0123456789+-*/.%".includes(key)) {
        appendValue(key);
    }
    else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    }
    else if (key === "Backspace") {
        deleteLast();
    }
    else if (key === "Escape") {
        clearDisplay();
    }
});
