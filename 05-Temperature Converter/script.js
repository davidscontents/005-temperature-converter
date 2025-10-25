var userInput = [];

function isInt(n) {
    return Number(n) === n && n % 1 === 0;
}

function cleanInput() {
    if (userInput.length > 0) {
        userInput.pop();
    } else {
        document.querySelector(".cel").value = "";
        document.querySelector(".fah").value = "";
        document.querySelector(".kel").value = "";
    }
}

function inputCollector(input) {
    var collector = "";

    for (let i=0; i<input.length; i++) {
        if (i<1) {
            collector = input[i];
        } else {
            collector = collector + input[i];
        }
    }
    return collector.slice(1, collector.length);
}

function tempConverter(unit, value) {
    var toCel = 0;
    var toFah = 0;
    var toKel = 0;

    switch (unit) {
        case "fromCel":
            toFah = ((parseInt(value) * 9) / 5) + 32;
            toKel = parseInt(value) + 273.15;
            break;
        case "fromFah":
            toCel = ((parseInt(value) - 32) * 5) / 9;
            toKel = (((parseInt(value) - 32) * 5) / 9) + 273.15;
            break;
        case "fromKel":
            toCel = parseInt(value) - 273.15;
            toFah = (((parseInt(value) - 273.15) * 9) / 5) + 32;
            break;
        default:
            console.log("Calculation error!");
    }
    displayResult(toCel, toFah, toKel);
}

function displayResult(toCel, toFah, toKel) {
    if (toCel || toCel === 0) {
        if (document.activeElement !== document.querySelector(".cel")) {
            if (isInt(toCel)) {
                document.querySelector(".cel").value = toCel + " °C";
            } else {
                document.querySelector(".cel").value = toCel.toFixed(2) + " °C";
            }
        }
    } 
    
    if (toFah || toFah === 0) {
        if (document.activeElement !== document.querySelector(".fah")) {
            if (isInt(toFah)) {
                document.querySelector(".fah").value = toFah + " °F";
            } else {
                document.querySelector(".fah").value = toFah.toFixed(2) + " °F";
            }
        }
    } 
    
    if (toKel || toKel === 0) {
        if (document.activeElement !== document.querySelector(".kel")) {
            if (isInt(toKel)) {
                document.querySelector(".kel").value = toKel + "K";
            } else {
                document.querySelector(".kel").value = toKel.toFixed(2) + "K";
            }
        }
    }
}

document.addEventListener("keyup", function (event) {
    var celValue = document.querySelector(".cel").value;
    var fahValue = document.querySelector(".fah").value;
    var kelValue = document.querySelector(".kel").value;
    var resultNumber = "";
    
    if (celValue !== null && celValue !== "") {
        if (event.key === "Backspace") {
            cleanInput();
        } else {
            userInput.push(celValue.trim());
            resultNumber = inputCollector(userInput);
            tempConverter("fromCel", resultNumber);
        }
    } else if (fahValue !== null && fahValue !== "") {
        if (event.key === "Backspace") {
            cleanInput();
        } else {
            userInput.push(fahValue.trim());
            resultNumber = inputCollector(userInput);
            tempConverter("fromFah", resultNumber);
        }
    } else if (kelValue !== null && kelValue !== "") {
        if (event.key === "Backspace") {
            cleanInput;
        } else {
            userInput.push(kelValue.trim());
            resultNumber = inputCollector(userInput);
            tempConverter("fromKel", resultNumber);
        }
    }
});

