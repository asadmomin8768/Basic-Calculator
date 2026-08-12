const display = document.getElementById("display");

// Add value to display
function appendValue (value) {
    display.value += value;
}

// Clear display
function clearDisplay () {
    display.value = "";
}

// Delete last character 
function deleteLast () {
    display.value = display.value.slice(0,-1);
}

// Change positive to negative and vice versa 
function toggleSign () {
    if (display.value === "") return;

    if (display.value.startsWith("-")) {
        display.value = display.value.substring(1);
    } else {
        display.value = "-" + display.value;
    }
}

// Calculate result
function calculate () {
    if (display.value === "") return;
    try {
        let expression = display.value.replace(/%/g, "/100");
        let result = eval(expression);
        if (!isFinite(result)) {
            display.value = "Error";
        } else {
           display.value = Number(result.toFixed(3));
        }
    } catch {
        display.value = "Error";
    }
}

// Keyboard support
document.addEventListener("keydown",function(event) {
    const key = event.key;
    if (
        (key >= "0" && key <= "9") ||
        key === "+" ||
        key === '-' ||
        key === "*" ||
        key === '/' ||
        key === "." ||
        key === '%' 
    ) {
        appendValue(key);
    }
    else if (key === "Enter") {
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