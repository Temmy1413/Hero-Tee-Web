let display = "0"
let previousValue = null
let operation = null
let waitingForOperand = false

const displayElement = document.getElementById("display")

function updateDisplay() {
  displayElement.textContent = display
}

function inputNumber(num) {
  if (waitingForOperand) {
    display = num
    waitingForOperand = false
  } else {
    display = display === "0" ? num : display + num
  }
  updateDisplay()
}

function inputDecimal() {
  if (waitingForOperand) {
    display = "0."
    waitingForOperand = false
  } else if (display.indexOf(".") === -1) {
    display = display + "."
  }
  updateDisplay()
}

function clear() {
  display = "0"
  previousValue = null
  operation = null
  waitingForOperand = false
  updateDisplay()
}

function performOperation(nextOperation) {
  const inputValue = Number.parseFloat(display)

  if (previousValue === null) {
    previousValue = inputValue
  } else if (operation) {
    const currentValue = previousValue || 0
    const newValue = calculate(currentValue, inputValue, operation)

    display = String(newValue)
    previousValue = newValue
    updateDisplay()
  }

  waitingForOperand = true
  operation = nextOperation
}

function calculate(firstValue, secondValue, operation) {
  switch (operation) {
    case "+":
      return firstValue + secondValue
    case "-":
      return firstValue - secondValue
    case "×":
      return firstValue * secondValue
    case "÷":
      return firstValue / secondValue
    case "=":
      return secondValue
    default:
      return secondValue
  }
}

function handleEquals() {
  const inputValue = Number.parseFloat(display)

  if (previousValue !== null && operation) {
    const newValue = calculate(previousValue, inputValue, operation)
    display = String(newValue)
    previousValue = null
    operation = null
    waitingForOperand = true
    updateDisplay()
  }
}

// Initialize display
updateDisplay()