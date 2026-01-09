const display = document.getElementById("display");
const buttons = document.querySelector(".buttons");

/* ---------- Mouse Click Support ---------- */
buttons.addEventListener("click", function (event) {
    if (event.target.tagName !== "BUTTON") return;

    const value = event.target.textContent;

    handleInput(value);
});

/* ---------- Keyboard Support ---------- */
document.addEventListener("keydown", function (event) {
    const key = event.key;

    if (
        (key >= "0" && key <= "9") ||
        key === "+" || key === "-" ||
        key === "*" || key === "/" ||
        key === "."
    ) {
        handleInput(key);
    }
    else if (key === "Enter") {
        handleInput("=");
    }
    else if (key === "Backspace") {
        display.value = display.value.slice(0, -1);
    }
    else if (key === "Escape") {
        handleInput("C");
    }
});

/* ---------- Calculator Logic ---------- */
function handleInput(value) {

    if (value === "=") {
        try {
            display.value = eval(display.value);
        } catch {
            display.value = "Error";
        }
    }
    else if (value === "C") {
        display.value = "";
    }
    else {
        display.value += value;
    }
}
