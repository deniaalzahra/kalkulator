// Ambil elemen display
const display = document.querySelector('.display');

// Variabel untuk menyimpan state kalkulator
let displayValue = '0';
let previousValue = null;
let operator = null;
let waitingForOperand = false;

// Fungsi untuk update display
function updateDisplay() {
    display.textContent = displayValue;
}

// Fungsi untuk input angka
function inputNumber(num) {
    if (waitingForOperand) {
        displayValue = num;
        waitingForOperand = false;
    } else {
        displayValue = displayValue === '0' ? num : displayValue + num;
    }
    updateDisplay();
}

// Fungsi untuk input titik desimal
function inputDecimal() {
    if (waitingForOperand) {
        displayValue = '0.';
        waitingForOperand = false;
    } else if (displayValue.indexOf('.') === -1) {
        displayValue += '.';
    }
    updateDisplay();
}

// Fungsi untuk handle operator
function handleOperator(nextOperator) {
    const inputValue = parseFloat(displayValue);

    if (previousValue === null) {
        previousValue = inputValue;
    } else if (operator) {
        const currentValue = previousValue || 0;
        const result = calculate(currentValue, inputValue, operator);
        displayValue = String(result);
        previousValue = result;
    }

    waitingForOperand = true;
    operator = nextOperator;
    updateDisplay();
}

// Fungsi untuk menghitung
function calculate(firstValue, secondValue, operator) {
    switch (operator) {
        case '+':
            return firstValue + secondValue;
        case '−':
            return firstValue - secondValue;
        case '×':
            return firstValue * secondValue;
        case '÷':
            return firstValue / secondValue;
        default:
            return secondValue;
    }
}

// Fungsi untuk tombol sama dengan
function performCalculation() {
    const inputValue = parseFloat(displayValue);

    if (previousValue !== null && operator) {
        const result = calculate(previousValue, inputValue, operator);
        displayValue = String(result);
        previousValue = null;
        operator = null;
        waitingForOperand = true;
    }
    updateDisplay();
}

// Fungsi untuk clear all
function clearAll() {
    displayValue = '0';
    previousValue = null;
    operator = null;
    waitingForOperand = false;
    updateDisplay();
}

// Fungsi untuk toggle tanda
function toggleSign() {
    displayValue = (parseFloat(displayValue) * -1).toString();
    updateDisplay();
}

// Fungsi untuk persen
function percent() {
    displayValue = (parseFloat(displayValue) / 100).toString();
    updateDisplay();
}

// Tambahkan event listener ke semua tombol
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        const buttonText = button.textContent;

        if (buttonText >= '0' && buttonText <= '9') {
            inputNumber(buttonText);
        } else if (buttonText === '.') {
            inputDecimal();
        } else if (buttonText === 'AC') {
            clearAll();
        } else if (buttonText === '+/-') {
            toggleSign();
        } else if (buttonText === '%') {
            percent();
        } else if (buttonText === '=') {
            performCalculation();
        } else {
            handleOperator(buttonText);
        }
    });
});

// Inisialisasi display
updateDisplay();
