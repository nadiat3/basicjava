
function tickUp() {
    let counter = document.getElementById("counter");
    let value = parseInt(counter.innerText);
    counter.innerText = value + 1;
}

function tickDown() {
    let counter = document.getElementById("counter");
    let value = parseInt(counter.innerText);
    counter.innerText = value - 1;
}

function runForLoop() {
    let counterValue = parseInt(document.getElementById("counter").innerText);
    let result = "";

    for (let i = 0; i <= counterValue; i++) {
        result += i + " ";
    }

    document.getElementById("forLoopResult").innerText = result;
}

function showOddNumbers() {
    let counterValue = parseInt(document.getElementById("counter").innerText);
    let result = "";

    for (let i = 1; i <= counterValue; i++) {
        if (i % 2 !== 0) {
            result += i + " ";
        }
    }

    document.getElementById("oddNumberResult").innerText = result;
}

function addMultiplesToArray() {
    let counterValue = parseInt(document.getElementById("counter").innerText);
    let multiples = [];

    for (let i = counterValue; i >= 5; i--) {
        if (i % 5 === 0) {
            multiples.push(i);
        }
    }

    console.log(multiples);
}

function printCarObject() {
    let car = {
        cType: document.getElementById("carType").value,
        cMPG: document.getElementById("carMPG").value,
        cColor: document.getElementById("carColor").value
    };

    console.log(car);
}

function loadCar(carNumber) {
    let car;

    if (carNumber === 1) car = carObject1;
    if (carNumber === 2) car = carObject2;
    if (carNumber === 3) car = carObject3;

    document.getElementById("carType").value = car.cType;
    document.getElementById("carMPG").value = car.cMPG;
    document.getElementById("carColor").value = car.cColor;
}

function changeColor(colorNumber) {
    let paragraph = document.getElementById("styleParagraph");

    if (colorNumber === 1) paragraph.style.color = "red";
    if (colorNumber === 2) paragraph.style.color = "green";
    if (colorNumber === 3) paragraph.style.color = "blue";
}