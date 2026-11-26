
function add(value) {
    document.getElementById("display").value += value;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}

function deleteLast() {
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

function calculate() {
    let display = document.getElementById("display");
    let expression = display.value;

    try {
        if (!/^[0-9+\-*/.]+$/.test(expression)) {
            display.value = "Error";
            return;
        }

        let result = eval(expression);

        if (!isFinite(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    }
    catch {
        display.value = "Error";
    }
}
