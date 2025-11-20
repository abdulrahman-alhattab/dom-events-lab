/*-------------------------------- Constants --------------------------------*/
const numPadOne = document.querySelectorAll('.number')
const operatorElement = document.querySelectorAll('.operator')
const equalsElement = document.querySelector('.equals')
const displayElement = document.querySelector('.display')

console.log(equalsElement)
/*-------------------------------- Variables --------------------------------*/
let sum = 0
let num1 = ''
let num2 = ''
let operatorValue = ''
/*------------------------ Cached Element References ------------------------*/
const total = document.createElement('p')
/*----------------------------- Event Listeners -----------------------------*/

// operatorElement.addeventlistener('click', operator)
/*-------------------------------- Functions --------------------------------*/

for (oneNum of numPadOne) {
  oneNum.addEventListener('click', plusNum)
}
//
//
for (oneOp of operatorElement) {
  oneOp.addEventListener('click', operator)
}

//
//
function plusNum(event) {
  // console.log(event.target.textContent)
  if (num1 === '') {
    num1 += event.target.textContent
    displayElement.textContent = num1
    console.log('num1=', num1)
  } else if (num1 !== '' && operatorValue === '' && num2 === '') {
    num1 += event.target.textContent
    displayElement.textContent = num1
  } else if (num1 !== '' && operatorValue !== '') {
    num2 += event.target.textContent
    displayElement.textContent = num2
  }
  console.log('num1:', num1)
  console.log('operatorValue:', operatorValue)
  console.log('num2', num2)

  // sum = number(num1) || number(num2)
}
//
//
function operator(event) {
  console.log(event.target.textContent)
  if (num1 === '') {
    return
  }
  if (event.target.textContent === 'C') {
    total.textContent = ' '
    num1 = ''
    num2 = ''
    operatorValue = ''
    sum = ''
    displayElement.textContent = ''

    console.log('test')
  } else {
    operatorValue = event.target.textContent
    displayElement.textContent = event.target.textContent
  }
  console.log('num1', num1)
  console.log('operatorValue', operatorValue)
}
//
//
function equals(event) {
  console.log(event.target.textContent)
  if (operatorValue === '+') {
    console.log(Number(num1) + Number(num2))
    displayElement.textContent = Number(num1) + Number(num2)
  } else if (operatorValue === '-') {
    console.log(Number(num1) - Number(num2))
    displayElement.textContent = Number(num1) - Number(num2)
  } else if (operatorValue === '/') {
    console.log(Number(num1) / Number(num2))
    displayElement.textContent = Number(num1) / Number(num2)
  } else if (operatorValue === '*') {
    console.log(Number(num1) * Number(num2))
    displayElement.textContent = Number(num1) * Number(num2)
  }

  total.textContent = sum
}

equalsElement.addEventListener('click', equals)
