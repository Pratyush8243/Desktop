let display = document.getElementById('display');

function append(char) {
    if (display.innerText === "0" && char !== ".") {
        display.innerText = char;
    } else {
        display.innerText += char;
    }
}

function clearDisplay() {
    display.innerText = "0";
}

function deleteLast() {
    let current = display.innerText;
    if (current.length > 1) {
        display.innerText = current.slice(0, -1);
    } else {
        display.innerText = "0";
    }
}

function calculate() {
    try {
        let result = eval(display.innerText.replace("×", "*").replace("÷", "/"));
        display.innerText = result;
    } catch (e) {
        display.innerText = "Error";
    }
}
