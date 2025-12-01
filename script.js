function add(firstOperand, secondOperand) {
    return firstOperand + secondOperand;
}

function subtract(firstOperand, secondOperand) {
    return firstOperand - secondOperand;
}

function multiply(firstOperand, secondOperand) {
    return firstOperand * secondOperand;
}

function divide(firstOperand, secondOperand) {
    if (secondOperand === 0) {
        alert('Cannot divide by zero!');
        return secondOperand;
    }
    else {
        return firstOperand / secondOperand;
    }
}

function operate(firstOperand, secondOperand, operator) {
    firstOperand = parseInt(firstOperand);
    secondOperand = parseInt(secondOperand);
    if (operator === '+') {
        return add(firstOperand, secondOperand);
    }
    else if (operator === '-') {
        return subtract(firstOperand, secondOperand);
    }
    else if (operator === '*') {
        return multiply(firstOperand, secondOperand);
    }
    else if (operator === '/') {
        return divide(firstOperand, secondOperand);
    }
}

function processClick(e) {
    if (e.target.localName !== 'button') { return null }

    tgtClass = e.target.className;
    tgtValue = e.target.textContent;

    if (tgtClass === 'number') { processNumberClick(tgtValue) };
    if (tgtClass === 'operator') { processOperatorClick(tgtValue) };
    if (tgtClass === 'equals') { processCalculation(shouldReset = true) };
    if (tgtClass === 'clear') { processClear() };
    processDisplay();
}

function processNumberClick(num) {
    if (isResultDisplayed) {
        processClear();
        isResultDisplayed = false;
    }
    if (!operator) {
        firstOperand = (firstOperand | '') + num;
    }
    else {
        secondOperand = (secondOperand | 0) + num;
    }
}

function processOperatorClick(newOperator) {
    isResultDisplayed = false;
    
    if (!secondOperand) {
        operator = newOperator;
    }
    else {
        processCalculation();
        operator = newOperator;
    };
}

function processDisplay() {
    topDisplay = document.querySelector('#top-row');
    mainDisplay = document.querySelector('#main-row');

    if (!operator) {
        mainDisplay.textContent = `${firstOperand | 0}`;
        topDisplay.textContent = '';
    }
    else {
        topDisplay.textContent = `${firstOperand} ${operator}`;
        mainDisplay.textContent = `${secondOperand | 0}`;
    };
}

function processCalculation(shouldReset = false) {
    if (operator) {
        firstOperand = operate(firstOperand, secondOperand, operator);
    }
    secondOperand = null;
    operator = null;
    if (shouldReset) { isResultDisplayed = true };
}

function processClear() {
    topDisplay = document.querySelector('#top-row');
    mainDisplay = document.querySelector('#main-row');

    topDisplay.textContent = '';
    mainDisplay.textContent = '';

    firstOperand = null, secondOperand = null, operator = null, isResultDisplayed = false;
}

function main() {
    document.querySelector('#calculator')
        .addEventListener('click', processClick);
}

let firstOperand, secondOperand, operator, isResultDisplayed = false;

main();