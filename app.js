/*---------------------------- Variables ----------------------------*/

let firstNumber = '';
let secondNumber = '';
let operator = null;

/*-------------------- Cached Element References --------------------*/

const display = document.querySelector('.display');
const buttons = document.querySelectorAll('.button');

/*------------------------ Event Listeners --------------------------*/

buttons.forEach(function (button) {
    button.addEventListener('click', clickButton);
});

/*---------------------------- Functions ---------------------------*/

function clickButton(event) {
    let value = event.target.textContent;

    if (value >= '0' && value <= '9') {
        if (operator === null) {
            firstNumber += value;
            changeValue(firstNumber);
        } else {
            secondNumber += value;
            changeValue(secondNumber);
        }

    } else if (value === '+' || value === '-' || value === '*' || value === '/') {
        if (firstNumber === '') return;
        operator = value;

    } else if (value === '=') {
        if (secondNumber === '' || operator === null) return;
        calculateResult();

    } else if (value === 'C') {
        firstNumber = '';
        secondNumber = '';
        operator = null;
        changeValue(0);
    }
}

function calculateResult() {
    let num1 = Number(firstNumber);
    let num2 = Number(secondNumber);
    let result;

    if (operator === '+') {
        result = num1 + num2;
    } else if (operator === '-') {
        result = num1 - num2;
    } else if (operator === '*') {
        result = num1 * num2;
    } else if (operator === '/') {
        result = num2 !== 0 ? num1 / num2 : 'undefined';
    }

    firstNumber = result + '';
    secondNumber = '';
    operator = null;
    changeValue(firstNumber);
}

function changeValue(val) {
    display.textContent = val;
}