/*-------------------------------- Constants --------------------------------*/

/*-------------------------------- Variables --------------------------------*/

let currentInput = '';
let operation = '';
let firstOperand = '';

/*------------------------ Cached Element References ------------------------*/

const buttons = document.querySelectorAll('.button');
const display = document.querySelector('.display');

/*----------------------------- Event Listeners -----------------------------*/

buttons.forEach((button) => {
  button.addEventListener('click', (event) => {
    // This log is for testing purposes to verify we're getting the correct value
    const value = event.target.innerText;
    console.log(value);
    // Future logic to capture the button's value would go here...

    if (value >= '0' && value <= '9') {
      currentInput += value;
      toDisplay(value);

      } else if (value === '+' || value === '-' || value === '*' || value === '/') {
      operation = value;
      firstOperand = currentInput;
      currentInput = '';
      toDisplay(` ${value} `);

      } else if (value === '=') {
      calculate();

        } else if (value === 'C') {
      clearDisplay();
      currentInput = '';
      firstOperand = '';
      operation = '';
    }

    
  });
});

/*-------------------------------- Functions --------------------------------*/

function toDisplay(input){
  display.innerText += input;


}


function clearDisplay() {
display.innerText = '';
}



function calculate(){
 const secondOperand = currentInput;

  let result = 0;
  const a = Number(firstOperand);
  const b = Number(secondOperand);

  if (operation === '+') {
    result = a + b;
  } else if (operation === '-') {
    result = a - b;
  } else if (operation === '*') {
    result = a * b;
  } else if (operation === '/') {
    if (b === 0) {
      result ="Error: Division by zero";
    } else {
      result = a / b;
    }
  }

  display.innerText = result;
  currentInput = result;
  firstOperand = '';
  operation = '';

}