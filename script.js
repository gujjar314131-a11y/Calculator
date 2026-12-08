const display = document.querySelector(".display__value");
const buttons = document.querySelectorAll(".key");

let firstNumber = null;
let operator = null;
let startNewNumber = true;

function resetCalculator() {
    display.textContent = "0";
    firstNumber = null;
    operator = null;
    startNewNumber = true;
}

function calculate(left, operation, right) {
    switch (operation) {
        case "+":
            return left + right;
        case "−":
            return left - right;
        case "×":
            return left * right;
        case "÷":
            return right === 0 ? null : left / right;
        default:
            return right;
    }
}

function showResult(result) {
    display.textContent = String(Number(result.toPrecision(10)));
}

buttons.forEach(function (button) {
    button.addEventListener("click", function () {
        const value = button.textContent.trim();

        if (value === "AC") {
            resetCalculator();
            return;
        }

        if (value === "+/−") {
            if (display.textContent !== "Cannot divide by zero") {
                display.textContent = String(Number(display.textContent) * -1);
            }
            return;
        }

        if (value === "%") {
            if (display.textContent !== "Cannot divide by zero") {
                display.textContent = String(Number(display.textContent) / 100);
            }
            return;
        }

        if (button.classList.contains("key--equals")) {
            if (operator === null || firstNumber === null) {
                return;
            }

            const result = calculate(firstNumber, operator, Number(display.textContent));
            if (result === null) {
                display.textContent = "Cannot divide by zero";
                firstNumber = null;
                operator = null;
                startNewNumber = true;
                return;
            }

            showResult(result);
            firstNumber = null;
            operator = null;
            startNewNumber = true;
            return;
        }

        if (button.classList.contains("key--operator")) {
            if (display.textContent === "Cannot divide by zero") {
                return;
            }

            if (operator !== null && !startNewNumber) {
                const result = calculate(firstNumber, operator, Number(display.textContent));
                if (result === null) {
                    display.textContent = "Cannot divide by zero";
                    firstNumber = null;
                    operator = null;
                    startNewNumber = true;
                    return;
                }

                showResult(result);
                firstNumber = result;
            } else if (operator === null) {
                firstNumber = Number(display.textContent);
            }

            operator = value;
            startNewNumber = true;
            return;
        }

        if (value === ".") {
            if (startNewNumber) {
                display.textContent = "0.";
                startNewNumber = false;
            } else if (!display.textContent.includes(".")) {
                display.textContent += ".";
            }
            return;
        }

        if (/^\d$/.test(value)) {
            if (startNewNumber || display.textContent === "Cannot divide by zero") {
                display.textContent = value;
                startNewNumber = false;
            } else {
                display.textContent += value;
            }
        }
    });
});
