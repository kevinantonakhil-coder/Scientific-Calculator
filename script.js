let calculatorHistory = [];


/* =========================
   CALCULATOR
========================= */

function calculate(operation) {
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let result;

    switch (operation) {

        case "add":
            result = num1 + num2;
            break;

        case "subtract":
            result = num1 - num2;
            break;

        case "multiply":
            result = num1 * num2;
            break;

        case "divide":
            if (num2 === 0) {
                result = "Cannot divide by zero";
            } else {
                result = num1 / num2;
            }
            break;

        case "modulus":
            if (num2 === 0) {
                result = "Cannot perform modulus by zero";
            } else {
                result = num1 % num2;
            }
            break;

        case "Square root":
            if (num1 < 0) {
                result = "Cannot take square root of negative number";
            } else {
                result = Math.sqrt(num1);
            }
            break;

        case "Power":
            result = Math.pow(num1, num2);
            break;

        case "sin":
            result = Math.sin(num1 * Math.PI / 180);
            break;

        case "cos":
            result = Math.cos(num1 * Math.PI / 180);
            break;

        case "tan":
            result = Math.tan(num1 * Math.PI / 180);
            break;

        case "log":
            if (num1 <= 0) {
                result = "Cannot take logarithm of non-positive number";
            } else {
                result = Math.log10(num1);
            }
            break;

        case "pi":
            result = Math.PI;
            break;

        default:
            result = "Unknown operation";
    }


    /* Add calculation to history */

    calculatorHistory.push({
        operation: operation,
        num1: num1,
        num2: num2,
        result: result
    });


    /* Keep only the last 7 calculations */

    if (calculatorHistory.length > 7) {
        calculatorHistory.shift();
    }


    displayHistory();


    /* Show result */

    document.getElementById("result").innerHTML = "Result: " + result;
}


/* =========================
   HISTORY
========================= */

function displayHistory() {

    let historyBox = document.getElementById("history");

    historyBox.innerHTML = "";

    calculatorHistory.forEach(item => {

        historyBox.innerHTML += `
            <p>
                ${item.num1} ${item.operation} ${item.num2} = ${item.result}
            </p>
        `;

    });
}


function showHistory() {

    let historyBox = document.getElementById("history");

    if (historyBox.style.display === "none") {
        historyBox.style.display = "block";
    } else {
        historyBox.style.display = "none";
    }

}


/* =========================
   CLEAR CALCULATOR
========================= */

function clearCalculator() {

    document.getElementById("num1").value = "";
    document.getElementById("num2").value = "";

    document.getElementById("result").innerHTML = "Result:";
}


/* =========================
   DARK / LIGHT MODE
========================= */

function toggleDarkMode() {

    const body = document.body;

    const isDark = body.classList.contains("dark-mode");

    if (isDark) {

        body.classList.remove("dark-mode");
        body.classList.add("light-mode");

    } else {

        body.classList.remove("light-mode");
        body.classList.add("dark-mode");

    }

}


/* =========================
   SCIENTIFIC MODE
========================= */

let scientificMode = false;


function toggleScientificMode() {

    scientificMode = !scientificMode;

    let scientificButtons =
        document.getElementById("scientific-buttons");

    let normalButtons =
        document.getElementById("normal-buttons");


    if (scientificMode) {

        scientificButtons.style.display = "block";
        normalButtons.style.display = "none";

    } else {

        scientificButtons.style.display = "none";
        normalButtons.style.display = "block";

    }

}


/* =========================
   INITIAL SETUP
========================= */

document.addEventListener("DOMContentLoaded", function () {

    let scientificButtons =
        document.getElementById("scientific-buttons");

    let normalButtons =
        document.getElementById("normal-buttons");


    /* Start in light mode */

    document.body.classList.add("light-mode");


    /* Hide scientific buttons */

    if (scientificButtons) {
        scientificButtons.style.display = "none";
    }

    if (normalButtons) {
        normalButtons.style.display = "block";
    }

});